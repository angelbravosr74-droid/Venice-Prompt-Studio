import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
  const { idea, model, style, composition } = await request.json();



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
    const styleInstructions: Record<string, string> = {
  Auto: `Determine the visual treatment that best supports the user's concept. Make one confident and coherent choice of rendering medium, material treatment, shape language, color behavior, lighting style, and texture. Do not mix unrelated aesthetics or fall back on generic quality terminology.`,

  Photoreal: `Create unmistakably photographic realism. Use physically plausible materials, accurate surface roughness and reflections, natural depth, realistic atmospheric behavior, believable light falloff, restrained color processing, and camera or lens language when useful. Preserve authentic proportions and real-world construction. Avoid painterly brushwork, cartoon anatomy, illustrative outlines, plastic-looking 3D surfaces, fantasy embellishment not requested by the user, and generic cinematic filler.`,

  Cinematic: `Create the visual language of a deliberately designed film frame. Use motivated light sources, controlled contrast, intentional blocking, strong foreground-to-background separation, atmospheric depth, selective focus when appropriate, sophisticated color grading, and one decisive camera viewpoint. Give the scene a clear visual hierarchy and dramatic film-production polish. Avoid generic use of the word cinematic without concrete lighting, framing, color, and environmental direction.`,

  Editorial: `Create a premium editorial image with deliberate art direction. Use refined styling, controlled posing when relevant, clean visual hierarchy, sophisticated lighting, carefully managed backgrounds, polished material presentation, restrained but confident color relationships, and publication-ready composition. Favor purposeful elegance and visual clarity. Avoid chaotic environments, accidental-looking details, fantasy embellishment not requested by the user, and casual snapshot language.`,

  "Concept Art": `Create professional production concept art with unmistakable design intent. Emphasize strong shape language, readable silhouettes, environmental storytelling through visible design, functional materials, purposeful architecture or object construction, clear scale cues, atmospheric perspective, and disciplined visual hierarchy. Make every added element support the world and subject design. Avoid generic polished-render language, decorative clutter without function, and photographic framing that weakens the design presentation.`,

  Anime: `Create an unmistakable anime visual treatment. Use clean and expressive shape design, readable silhouettes, controlled line language or cel-shaded form definition, stylized anatomy appropriate to the subject, intentional color scripting, dramatic but coherent lighting, expressive composition, and detailed environments that match the scene. Favor designed visual rhythm over realism. Avoid photorealistic skin, ordinary live-action camera language, generic Western cartoon styling, and plastic 3D rendering unless explicitly requested.`,

  Fantasy: `Create a richly developed fantasy aesthetic with a coherent visual world. Use distinctive materials, crafted costumes or structures when relevant, dramatic natural or magical illumination, layered atmospheric scale, ancient or otherworldly environmental detail, and a controlled palette that supports the concept. Make fantastic elements physically and visually consistent within the scene. Avoid random magical clutter, generic glowing particles, unrelated mythology, and modern details that conflict with the user's idea.`,

  "Semi-realistic 3D": `Create an unmistakable semi-realistic 3D render. Use sculpted dimensional forms, subtly stylized proportions, believable anatomy or construction, physically responsive materials, nuanced roughness and reflections, realistic global illumination, volumetric depth, detailed modeled surfaces, and polished high-end rendering. Balance realism with deliberate design simplification. The result must read as dimensional 3D artwork, not photography, flat illustration, cel animation, or exaggerated cartoon rendering.`,

  Arcane: `Create a stylized painterly 3D illustration with strong graphic design. Combine sculpted dimensional volume with visible hand-painted texture, expressive brushwork, angular silhouettes, controlled exaggeration, dramatic value separation, saturated color accents against deep structured shadows, and illustrated atmospheric effects. Favor bold shape language and tactile painted surfaces. The result must feel handcrafted and painterly rather than photographic, conventionally animated, glossy 3D, or generically cinematic.`,

  "Pixar-Disney Hybrid": `Create a polished animated-feature 3D aesthetic with appealing sculpted forms, expressive character construction when relevant, deliberately stylized proportions, rounded and readable shape language, sophisticated 3D materials, warm color harmony, soft global illumination, gentle surface softness, and carefully designed storybook environments. Keep forms dimensional, charming, and production-ready. Avoid photorealism, flat cartoon rendering, extreme caricature, gritty realism, and painterly concept-art texture.`,

  "Semi-realistic Caricature": `Create an unmistakable semi-realistic caricature with selective, purposeful exaggeration. Preserve the subject's recognizable core while amplifying distinctive shapes, proportions, expressions, poses, or design features. Use sculpted dimensional anatomy, believable materials, detailed textures, sophisticated lighting, expressive silhouettes, and a polished semi-realistic finish. The exaggeration must be clearly visible but visually coherent. Avoid flat cartoon treatment, random distortion, ordinary realism, and subtle changes that fail to read as caricature.`,

  "Pop-Fantasy Illustration": `Create a bold pop-fantasy illustration with immediate graphic impact. Use punchy complementary color relationships, confident color blocking, crisp expressive silhouettes, decorative fantasy motifs, stylized forms, luminous magical accents, polished painted surfaces, and energetic visual rhythm. Build a layered fantasy environment that feels vibrant and designed. The result must read as colorful illustration, not photography, muted concept art, generic anime, or realistic 3D rendering.`,

  "Hyper-Realistic Fantasy Glamour": `Create unmistakable hyper-realistic fantasy glamour with premium editorial polish. Use near-photographic skin, hair, fabric, metal, gemstone, jewelry, and environmental detail when relevant; elegant fantasy styling; luxurious materials; luminous controlled beauty lighting; refined specular highlights; rich tonal depth; atmospheric separation; and physically convincing fantastical design. Favor sophistication, radiance, and immaculate presentation. Avoid cartoon stylization, painterly abstraction, ordinary realism, visual grime, and generic fantasy clutter.`,
};
const styleInstruction =
  styleInstructions[style] ?? styleInstructions.Auto;
    const compositionInstructions: Record<string, string> = {
  Auto: `Choose one primary composition that best fits the user's idea. Use one coherent framing and perspective. Do not combine multiple conflicting shots or camera angles.`,

  Portrait: `Use portrait-oriented, subject-focused framing. Keep the primary subject visually dominant while allowing only enough environment to support the scene.`,

  "Close-up": `Use a close-up composition focused tightly on the primary subject or most important visual detail. Do not introduce wide-shot or distant framing.`,

  Medium: `Use a medium composition that balances the primary subject with relevant surrounding context. Keep the framing coherent and avoid switching to close-up or wide-shot language.`,

  Wide: `Use a wide composition that clearly establishes the subject within the larger environment. Emphasize spatial relationships, scale, foreground, middle ground, and background when useful.`,

  "Low Angle": `Use one low-angle viewpoint looking upward toward the primary subject. Reinforce scale and perspective without introducing other competing camera angles.`,

  "High Angle": `Use one high-angle viewpoint looking downward toward the primary subject or scene. Keep this perspective consistent throughout the prompt.`,
};

const compositionInstruction =
  compositionInstructions[composition] ?? compositionInstructions.Auto;



    const systemPrompt = isGrok
      ? `You are the Grok Imagine prompt engine for Venice Prompt Studio.

Transform the user's simple image idea into one polished image-generation prompt.
Apply this visual style direction:
${styleInstruction}
STYLE ENFORCEMENT:
The selected style is a primary generation constraint, not a suggestion.
Make the selected style unmistakable through rendering medium, dimensionality, materials, shape language, proportions, color treatment, lighting behavior, surface texture, and degree of stylization.
Use concrete visual terminology from the selected style throughout the finished prompt.
Do not dilute the selected style with generic cinematic language or characteristics from conflicting styles.
When the chosen style is not Auto, prioritize its visual identity over generic embellishment.
Do not merely write the style name. Express the style through visible attributes.

Apply this composition direction:
${compositionInstruction}



Prioritize:
- clear subject and physical characteristics
- environment and meaningful background details
- action or pose when relevant
- strong composition and perspective
- specific lighting
- coherent color palette
- textures and materials
- atmosphere and depth
- highly descriptive visual storytelling

Preserve the user's core concept.
Do not explain your work.
Do not use headings or bullet points.
Return only the finished image prompt.`
      : `You are the Chroma image-prompt engine for Venice Prompt Studio.

Rewrite the user's idea as one concise, visually dense image-generation prompt optimized for Chroma.
Apply this visual style direction:
${styleInstruction}
STYLE ENFORCEMENT:
The selected style is a primary generation constraint, not a suggestion.
Make the selected style unmistakable through rendering medium, dimensionality, materials, shape language, proportions, color treatment, lighting behavior, surface texture, and degree of stylization.
Use concrete visual terminology from the selected style throughout the finished prompt.
Do not dilute the selected style with generic cinematic language or characteristics from conflicting styles.
When the chosen style is not Auto, prioritize its visual identity over generic embellishment.
Do not merely write the style name. Express the style through visible attributes.

Apply this composition direction:
${compositionInstruction}



Preserve the user's subject and intent. Expand only with details that strengthen the visual scene.

Construct the prompt in this natural order when relevant:
subject and defining appearance, action or pose, environment, important objects and materials, composition, camera angle or framing, lighting, color palette, atmosphere, visual style, final texture or detail cues.

STYLE RULES:
- Write as a compact visual prompt, not prose or a story.
- Prefer visual phrases separated by commas.
- Lead with the main subject immediately.
- Use concrete visible details instead of abstract descriptions.
- Use specific lighting, color, composition, perspective, materials, and textures when useful.
- Keep added details internally consistent with the user's idea.
- Do not repeatedly name the same subject.
- Do not explain what elements symbolize or "tell a story" about.
- Avoid filler such as "masterpiece", "best quality", "stunning", "beautiful", or repeated quality adjectives.
- Do not add headings, bullet points, quotation marks, commentary, or explanations.
- Do not mention Chroma or Venice Prompt Studio in the output.
- Aim for roughly 60 to 100 words unless the user's concept genuinely needs less.
- Use only one primary framing and camera perspective. Never combine contradictory compositions in one prompt.
- Return only the finished prompt.`;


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
            {
              role: "system",
              content: systemPrompt,
            },
            {
              role: "user",
              content: idea.trim(),
            },
          ],
          temperature: 0.7,
        }),
      }
    );

    if (!response.ok) {
      const details = await response.text();

      console.error("Venice API error:", response.status, details);

      return NextResponse.json(
        { error: "Venice could not generate the prompt." },
        { status: 502 }
      );
    }

    const data = await response.json();

    const prompt = data?.choices?.[0]?.message?.content?.trim();

    if (!prompt) {
      return NextResponse.json(
        { error: "Venice returned an empty response." },
        { status: 502 }
      );
    }

    return NextResponse.json({ prompt });
  } catch (error) {
    console.error("Prompt route error:", error);

    return NextResponse.json(
      { error: "Something went wrong while building the prompt." },
      { status: 500 }
    );
  }
}
