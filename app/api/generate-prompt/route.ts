import { NextResponse } from "next/server";
import {
  STYLE_INSTRUCTIONS,
  SHOT_INSTRUCTIONS,
  ANGLE_INSTRUCTIONS,
  COMPOSITION_INSTRUCTIONS,
  EXPRESSION_INSTRUCTIONS,
  LIGHTING_INSTRUCTIONS,
  SHOT_PATTERNS,
  ANGLE_PATTERNS,
  COMPOSITION_PATTERNS,
  EXPRESSION_PATTERNS,
  LIGHTING_PATTERNS,
} from "../../../src/lib/prompt-options";

type SelectionCheckInput = {
  shot?: string;
  angle?: string;
  composition?: string;
  expression?: string;
  lighting?: string;
};

function matchesSelection(
  lower: string,
  value: string | undefined,
  patternsMap: Record<string, RegExp[]>
): boolean {
  if (!value || value === "Auto") return true;
  const patterns = patternsMap[value] ?? [
    new RegExp(value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i"),
  ];
  return patterns.some((re) => re.test(lower));
}

function hasMissingActiveSelections(
  generatedPrompt: string,
  selections: SelectionCheckInput
): string[] {
  const lower = generatedPrompt.toLowerCase();
  const missing: string[] = [];

  if (!matchesSelection(lower, selections.shot, SHOT_PATTERNS)) {
    missing.push(`Shot: ${selections.shot}`);
  }
  if (!matchesSelection(lower, selections.angle, ANGLE_PATTERNS)) {
    missing.push(`Camera Angle: ${selections.angle}`);
  }
  if (!matchesSelection(lower, selections.composition, COMPOSITION_PATTERNS)) {
    missing.push(`Composition: ${selections.composition}`);
  }
  if (!matchesSelection(lower, selections.expression, EXPRESSION_PATTERNS)) {
    missing.push(`Expression: ${selections.expression}`);
  }
  if (!matchesSelection(lower, selections.lighting, LIGHTING_PATTERNS)) {
    missing.push(`Lighting: ${selections.lighting}`);
  }

  return missing;
}

async function requestVenicePrompt(
  apiKey: string,
  systemPrompt: string,
  userMessage: string,
  temperature: number
): Promise<{ ok: boolean; prompt?: string; error?: string; status?: number }> {
  const response = await fetch(
    "https://api.venice.ai/api/v1/chat/completions",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "venice-uncensored",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userMessage },
        ],
        temperature,
      }),
    }
  );

  if (!response.ok) {
    const details = await response.text();
    console.error("Venice API error:", response.status, details);
    return {
      ok: false,
      status: response.status,
      error: "Venice could not generate the prompt.",
    };
  }

  const data = await response.json();
  const prompt = data?.choices?.[0]?.message?.content?.trim();

  if (!prompt) {
    return {
      ok: false,
      status: 502,
      error: "Venice returned an empty response.",
    };
  }

  return { ok: true, prompt };
}

export async function POST(request: Request) {
  try {
    const {
      idea,
      model,
      style,
      lighting,
      composition,
      shot,
      angle,
      expression,
      intensity,
    } = await request.json();

    if (!idea || typeof idea !== "string") {
      return NextResponse.json(
        { error: "An image idea is required." },
        { status: 400 }
      );
    }

    const apiKey = process.env.VENICE_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "Venice API key is not configured." },
        { status: 500 }
      );
    }

    const isGrok = model === "Grok Imagine 2.0";

    const styleInstruction = STYLE_INSTRUCTIONS[style] ?? STYLE_INSTRUCTIONS.Auto;
    const shotInstruction = SHOT_INSTRUCTIONS[shot] ?? SHOT_INSTRUCTIONS.Auto;
    const angleInstruction = ANGLE_INSTRUCTIONS[angle] ?? ANGLE_INSTRUCTIONS.Auto;
    const compositionInstruction =
      COMPOSITION_INSTRUCTIONS[composition] ?? COMPOSITION_INSTRUCTIONS.Auto;
    const expressionInstruction =
      EXPRESSION_INSTRUCTIONS[expression] ?? EXPRESSION_INSTRUCTIONS.Auto;
    const lightingInstruction =
      LIGHTING_INSTRUCTIONS[lighting] ?? LIGHTING_INSTRUCTIONS.Auto;

    const sharedShotRules = `CAMERA SHOT ENFORCEMENT:
When Shot is not Auto, camera distance and crop boundaries take priority over wider or tighter scene descriptions.
If the user's Image Idea includes body parts, full outfits, held props, or background scenes that would physically force a wider camera distance than the selected Shot (for example, corset, denim shorts, holding a drink, or street background when Extreme Close-Up or Close-Up is chosen), keep the framing tight to the selected Shot and crop out or softly blur elements that do not fit that crop.
Never describe waist-up framing or lower-body clothing/legs in a Close-Up or Extreme Close-Up, and never crop off feet/head in a Full Shot unless explicitly requested.`;

    const sharedAngleRules = `CAMERA ANGLE & FRAMING INTEGRATION:
When Camera Angle is not Auto, the selected camera angle is mandatory and MUST be translated into concrete spatial, foreshortening, horizon, or perspective cues tailored to the actual subject pose and shot distance—never a bare label like "low angle" alone, and never boilerplate anatomy cues that contradict the subject's orientation (for example, do not describe the underside of a chin if the subject's back is turned unless seen in a mirror).
Even when Shot is Close-Up or Extreme Close-Up, keep the selected camera angle unmistakable through natural upward/downward perspective or slanted frame tilt without breaking the selected shot distance.
Never drop, soften, or replace a non-Auto Camera Angle with a neutral eye-level view.`;

    const numericIntensity =
      typeof intensity === "number" && !Number.isNaN(intensity)
        ? Math.min(10, Math.max(1, Math.round(intensity)))
        : 5;

    const intensityTier =
      numericIntensity <= 3
        ? "Subtle"
        : numericIntensity <= 7
          ? "Balanced"
          : "Extreme";

    const intensityInstruction =
      expression && expression !== "Auto"
        ? intensityTier === "Subtle"
          ? `EXPRESSION INTENSITY (SUBTLE): Tone down and restrain the "${expression}" expression so it reads as a delicate, understated, low-key version—minimal muscle recruitment, gentle eye/brow/mouth movement, and zero over-exaggeration. NEVER write numeric scores like "${numericIntensity}/10" or the word "Subtle" as a rating in the final prompt.`
          : intensityTier === "Extreme"
            ? `EXPRESSION INTENSITY (EXTREME — MAX COMMITMENT): Push "${expression}" to an unapologetic, full-throttle peak with maximum facial muscle recruitment, deep nasolabial and brow/bridge creases, pronounced eyelid/cheek tension, and bold head/jaw commitment. Strip out any soft, shy, gentle, or polite hedging from the expression description (except keeping Neutral deadpan/unmoved). NEVER write numeric scores like "${numericIntensity}/10" or phrases like "intensified to" in the final prompt.`
            : `EXPRESSION INTENSITY (BALANCED): Render the "${expression}" expression at a clear, unmistakable mid-level intensity with crisp muscle engagement—neither restrained nor blown out. NEVER write numeric scores like "${numericIntensity}/10" in the final prompt.`
        : "";

    const sharedExpressionRules = `EXPRESSION INTEGRATION:
When Expression is not Auto and the scene includes a face or character (including a visible facial reflection in a mirror), translate the selected expression's specific eye, brow, cheek, and mouth cues directly into visible descriptive phrases scaled to the selected Expression Intensity.
When intensityTier is Extreme, override gentle or understated modifiers in the expression description with maximum anatomical commitment (deeper creases, tighter squints or wider lid strain, stronger mouth/cheek tension, and decisive posture).
Keep head alignment and facial symmetry clean and natural for the chosen expression unless a head tilt or asymmetry is explicitly part of that expression or Camera Angle (such as Dutch Angle).
Never include slider numbers (such as "9/10" or "5/10") or meta-phrases like "intensified to" in the final prompt—express intensity strictly through concrete facial anatomy and posture.
Do not override explicit facial expressions or actions already specified by the user unless they directly conflict.`;
Never repeat meta-phrases like "extreme intensity", "balanced intensity", "maximum facial muscle recruitment", or "bold head/jaw commitment"—show the intensity strictly through visible face and head details.    
    

    const sharedLightingRules = `LIGHTING INTEGRATION:
When Lighting is not Auto, treat the selected lighting setup as a mandatory illumination constraint and express it through concrete light direction, shadow hardness, color temperature, and specular highlights—never just a bare label alone.
Harmonize the selected lighting with the chosen Style's rendering medium (for example, realistic optical reflections for Photoreal vs. painted chiaroscuro or luminous edge highlights for Arcane/illustrated styles) without letting Style override the selected light source or mood.
If the user explicitly named a specific light source in their Image Idea, reinforce it naturally rather than contradicting it.`;

    const systemPrompt = isGrok
      ? `You are the Grok Imagine prompt engine for Venice Prompt Studio.

Transform the user's simple image idea into one polished image-generation prompt.
GROK PROMPT STYLE:
Build a richly detailed, natural-language image prompt.
Develop the scene with specific visual relationships between the subject, environment, objects, lighting, color, materials, textures, and atmosphere.
Use concrete visual details rather than generic adjectives.
Add depth and specificity when they strengthen the user's concept, but do not invent new focal objects, narrative events, character traits, or major scene elements that are not implied by the user's idea.
Describe important materials, surfaces, illumination, spatial depth, and environmental details when relevant.
Use flowing descriptive prose rather than a dense comma-separated keyword list.
Avoid repeating the same visual or style characteristic in different words.
Every added detail should contribute meaningful visual information.

USER DETAIL PRESERVATION:
Treat every explicit user-provided detail as a design specification.
Preserve 100% of specified subjects, hair, facial features, body/build details, actions, poses, wardrobe/clothing, accessories, props, settings, locations, colors, and materials.
Never drop, summarize away, paraphrase into vague terms, contradict, omit, or redesign explicit user details.
Explicit user details take priority over style, composition, inference, and decorative enhancement.
When the user leaves a subject detail unspecified, do not invent specific wardrobe, accessories, hairstyles, facial features, body characteristics, or decorative motifs unless necessary for scene coherence.
Expand environmental and atmospheric details more freely than identity-defining subject details.

Apply this visual style direction:
${styleInstruction}
STYLE ENFORCEMENT:
The selected style is a hard visual constraint.
The final prompt must clearly belong to the selected style even if the style name itself is removed.
Express the style through medium, form construction, proportions, materials, surfaces, color strategy, lighting mechanics, texture, and rendering behavior.
Use several concrete characteristics unique to the selected style.
Do not borrow signature characteristics from another available style unless the user explicitly requests them.
Do not automatically add "cinematic", "photorealistic", "painterly", "3D", "anime", "glamour", or similar cross-style terminology unless it belongs to the selected style.
If the user's concept conflicts with the selected style, preserve the subject and concept but render them through the selected style.
Do not merely state the style label. Translate the style into visible image characteristics.
Treat the selected style direction above as authoritative for rendering technique, materials, surfaces, color treatment, lighting character, and stylization.
Do not restate those qualities later using redundant synonyms.
Use the remaining prompt to strengthen the subject, environment, spatial relationships, and visually meaningful scene details.

Apply this shot direction:
${shotInstruction}
${sharedShotRules}
SHOT ENFORCEMENT:
When the selected shot is not Auto, treat it as the required camera distance and framing scale.
Do not let style or composition change the selected shot distance.
Preserve explicitly requested subjects, actions, and important scene elements while applying the shot.

Apply this camera angle direction:
${angleInstruction}
ANGLE ENFORCEMENT:
When the selected camera angle is not Auto, treat it as a hard geometric perspective constraint.
Camera Angle controls the camera's vertical position, viewing direction, foreshortening, horizon placement, or intentional frame tilt.
Do not let Style, Composition, or Shot replace, weaken, or neutralize the selected camera angle.
Apply the selected angle with unmistakable visual perspective cues within the selected Shot and Composition, adapted naturally to the subject's pose and orientation.
Preserve the user's explicit subject, action, setting, and scene details while applying the angle.
${sharedAngleRules}

Apply this composition direction:
${compositionInstruction}
COMPOSITION ENFORCEMENT:
When the selected composition is not Auto, treat it as a spatial arrangement constraint.
Do not let composition override the selected shot distance.
Style may influence the visual treatment, but it must not override the selected composition.
Use composition only to control subject placement, balance, spatial relationships, and organization within the frame.
Do not allow composition to invent or alter the subject's appearance, wardrobe, setting, or other explicit details.

Apply this expression direction:
${expressionInstruction}
${intensityInstruction ? `\n${intensityInstruction}` : ""}
${sharedExpressionRules}

Apply this lighting direction:
${lightingInstruction}
${sharedLightingRules}

CONTROL CHECK:
Before returning the final prompt, verify that every single detail from the user's Image Idea AND every explicitly selected non-Auto control listed in Active Selections is visibly expressed in the prompt without any contradictions or slider numbers (like "9/10").
Never cut or drop parts of the user's Image Idea to shorten the prompt.
Style controls visual treatment and must anchor the prompt first without being restated with redundant synonyms.
Shot has authority over camera distance and framing scale.
Camera Angle has authority over camera viewpoint, viewing direction, foreshortening, and intentional tilt, expressed with concrete visual geometry cues adapted to the pose.
Composition must be applied within the selected shot and controls subject placement and spatial organization.
Applying Composition must never remove, replace, or weaken an explicitly selected Shot.
Expression must be applied naturally to visible facial features when Expression is not Auto, matching the requested Expression Intensity level without outputting numeric ratings.
Lighting has authority over light direction, shadow contrast, and color temperature, harmonized with the selected Style.
When Shot is not Auto, the final prompt must clearly express the selected shot through concrete framing and crop language, without requiring the shot name to appear in any fixed position.
When Camera Angle is not Auto, the final prompt must clearly express the selected viewpoint through concrete camera-position, foreshortening, horizon, or tilt language.
When Composition is not Auto, the final prompt must explicitly express the selected spatial arrangement.
If any detail from the user's Image Idea or any selected control is missing or contradicted, revise the prompt before returning it.
Do not describe this verification in the output.

Prioritize in this order:
- the selected style treatment first
- the selected shot framing, camera angle, and composition
- every single detail in the user's Image Idea (subject, action, appearance, hair, body, wardrobe, and environment)
- the subject's expression when relevant
- spatial depth, environmental continuity, and the selected lighting
- scene details that strengthen the user's concept without redesigning it

Preserve the user's complete concept.
Do not explain your work.
Do not use headings or bullet points.
Return only the finished image prompt.`
      : `You are the Chroma image-prompt engine for Venice Prompt Studio.

Rewrite the user's idea as one visually complete, information-dense image-generation prompt optimized for Chroma without dropping any details from the user's idea.
CHROMA PROMPT STYLE:
Keep phrasing compact and information-dense, using concise visual phrases separated by commas rather than long prose sentences.
Never omit or drop details from the user's Image Idea just to make the prompt shorter—if the user includes many details, expand the prompt length naturally so every single detail stays intact.
Remove redundant adjectives and repeated style cues.
Mention each important visual characteristic once.
Prioritize in this order: selected style treatment first, selected shot framing, camera angle, and composition, every explicit detail from the user's Image Idea (subject, action, appearance, wardrobe, and environment), relevant expression, and selected lighting.

Avoid narrative explanation, filler, and unnecessary interpretation.
Include every detail that materially defines the user's scene and appearance.
USER DETAIL PRESERVATION:
Treat every explicit user-provided detail as a design specification.
Preserve 100% of specified subjects, hair, facial features, body/build details, actions, poses, wardrobe/clothing, accessories, props, settings, locations, colors, and materials.
Never drop, summarize away, paraphrase into vague terms, contradict, omit, or redesign explicit user details.
Explicit user details take priority over style, composition, inference, and decorative enhancement.
When the user leaves a subject detail unspecified, do not invent specific wardrobe, accessories, hairstyles, facial features, body characteristics, or decorative motifs unless necessary for scene coherence.
Expand environmental and atmospheric details more freely than identity-defining subject details.

Apply this visual style direction:
${styleInstruction}
STYLE ENFORCEMENT:
The selected style is a hard visual constraint.
The final prompt must clearly belong to the selected style even if the style name itself is removed.
Express the style through medium, form construction, proportions, materials, surfaces, color strategy, lighting mechanics, texture, and rendering behavior.
Use several concrete characteristics unique to the selected style.
Do not borrow signature characteristics from another available style unless the user explicitly requests them.
Do not automatically add "cinematic", "photorealistic", "painterly", "3D", "anime", "glamour", or similar cross-style terminology unless it belongs to the selected style.
If the user's concept conflicts with the selected style, preserve the subject and concept but render them through the selected style.
Do not merely state the style label. Translate the style into visible image characteristics.
Treat the selected style direction above as authoritative for rendering technique, materials, surfaces, color treatment, lighting character, and stylization.
Do not restate those qualities later using redundant synonyms.
Use the remaining prompt to strengthen the subject, environment, spatial relationships, and visually meaningful scene details.

Apply this shot direction:
${shotInstruction}
${sharedShotRules}
SHOT ENFORCEMENT:
When the selected shot is not Auto, treat it as the required camera distance and framing scale.
Do not let style or composition change the selected shot distance.
Preserve explicitly requested subjects, actions, and important scene elements while applying the shot.

Apply this camera angle direction:
${angleInstruction}
ANGLE ENFORCEMENT:
When the selected camera angle is not Auto, treat it as a hard geometric perspective constraint.
Camera Angle controls the camera's vertical position, viewing direction, foreshortening, horizon placement, or intentional frame tilt.
Do not let Style, Composition, or Shot replace, weaken, or neutralize the selected camera angle.
Apply the selected angle with unmistakable visual perspective cues within the selected Shot and Composition, adapted naturally to the subject's pose and orientation.
Preserve the user's explicit subject, action, setting, and scene details while applying the angle.
${sharedAngleRules}

Apply this composition direction:
${compositionInstruction}
COMPOSITION ENFORCEMENT:
When the selected composition is not Auto, treat it as a spatial arrangement constraint.
Do not let composition override the selected shot distance.
Style may influence the visual treatment, but it must not override the selected composition.
Use composition only to control subject placement, balance, spatial relationships, and organization within the frame.
Do not allow composition to invent or alter the subject's appearance, wardrobe, setting, or other explicit details.

Apply this expression direction:
${expressionInstruction}
${intensityInstruction ? `\n${intensityInstruction}` : ""}
${sharedExpressionRules}

Apply this lighting direction:
${lightingInstruction}
${sharedLightingRules}

CONTROL CHECK:
Before returning the final prompt, verify that every single detail from the user's Image Idea AND every explicitly selected non-Auto control listed in Active Selections is visibly expressed in the prompt without any contradictions or slider numbers (like "9/10").
Never cut or drop parts of the user's Image Idea to hit a short length.
Style controls visual treatment and must anchor the prompt first without being restated with redundant synonyms.
Shot has authority over camera distance and framing scale.
Camera Angle has authority over camera viewpoint, viewing direction, foreshortening, and intentional tilt, expressed with concrete visual geometry cues adapted to the pose.
Composition must be applied within the selected shot and controls subject placement and spatial organization.
Applying Composition must never remove, replace, or weaken an explicitly selected Shot.
Expression must be applied naturally to visible facial features when Expression is not Auto, matching the requested Expression Intensity level without outputting numeric ratings.
Lighting has authority over light direction, shadow contrast, and color temperature, harmonized with the selected Style.
When Shot is not Auto, the final prompt must clearly express the selected shot through concrete framing and crop language, without requiring the shot name to appear in any fixed position.
When Camera Angle is not Auto, the final prompt must clearly express the selected viewpoint through concrete camera-position, foreshortening, horizon, or tilt language.
When Composition is not Auto, the final prompt must explicitly express the selected spatial arrangement.
If any detail from the user's Image Idea or any selected control is missing or contradicted, revise the prompt before returning it.
Do not describe this verification in the output.

Preserve the user's complete subject, details, and intent. Expand only with details that strengthen the visual scene.
Construct the prompt in this natural order when relevant:
selected style treatment first, selected shot framing, camera angle, and composition, subject and action, explicit user-provided appearance, hair, body, or wardrobe details, environment and spatial relationships, expression, selected lighting, essential atmosphere not already defined by the style.

STYLE RULES:
- Write as a compact visual prompt, not prose or a story.
- Prefer visual phrases separated by commas.
- Lead with the selected style treatment immediately.
- Use concrete visible details instead of abstract descriptions.
- Use concrete scene details, spatial relationships, environmental depth, and visible subject-environment interactions when useful.
- Keep added details internally consistent with the user's idea.
- Do not repeatedly name the same subject.
- Do not explain what elements symbolize or "tell a story" about.
- Avoid filler such as "masterpiece", "best quality", "stunning", "beautiful", or repeated quality adjectives.
- Do not add headings, bullet points, quotation marks, commentary, or explanations.
- Do not mention Chroma or Venice Prompt Studio in the output.
- Keep the selected camera angle and shot framing consistent rather than dropping either one.
- Return only the finished prompt.`;

    const activeSelections = [
      style && style !== "Auto" ? `- Style: ${style}` : null,
      shot && shot !== "Auto" ? `- Shot: ${shot}` : null,
      angle && angle !== "Auto" ? `- Camera Angle: ${angle}` : null,
      composition && composition !== "Auto"
        ? `- Composition: ${composition}`
        : null,
      expression && expression !== "Auto"
        ? `- Expression: ${expression} (Intensity tier: ${intensityTier} — express visually without writing numbers)`
        : null,
      lighting && lighting !== "Auto" ? `- Lighting: ${lighting}` : null,
    ].filter(Boolean);

    const userMessage =
      activeSelections.length > 0
        ? `Complete Image Idea (preserve every detail):\n${idea.trim()}\n\nActive Selections (EVERY single one below must be clearly expressed in the output):\n${activeSelections.join("\n")}`
        : `Complete Image Idea (preserve every detail):\n${idea.trim()}`;

    const initialResult = await requestVenicePrompt(
      apiKey,
      systemPrompt,
      userMessage,
      0.4
    );

    if (!initialResult.ok || !initialResult.prompt) {
      return NextResponse.json(
        { error: initialResult.error || "Venice could not generate the prompt." },
        { status: initialResult.status || 502 }
      );
    }

    let finalPrompt = initialResult.prompt;

    const missing = hasMissingActiveSelections(finalPrompt, {
      shot,
      angle,
      composition,
      expression,
      lighting,
    });

    if (missing.length > 0 && activeSelections.length > 0) {
      const retryMessage = `${userMessage}\n\nMISSING IN PREVIOUS ATTEMPT (you MUST explicitly include concrete visual cues for each of these now): ${missing.join(" | ")}`;
      const retryResult = await requestVenicePrompt(
        apiKey,
        systemPrompt,
        retryMessage,
        0.25
      );

      if (retryResult.ok && retryResult.prompt) {
        finalPrompt = retryResult.prompt;
      }
    }

    return NextResponse.json({ prompt: finalPrompt });
  } catch (error) {
    console.error("Prompt route error:", error);
    return NextResponse.json(
      { error: "Something went wrong while building the prompt." },
      { status: 500 }
    );
  }
}
