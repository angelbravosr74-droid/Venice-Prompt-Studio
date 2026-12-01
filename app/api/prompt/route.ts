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
  Auto: `Choose exactly one coherent visual medium and aesthetic that best fits the user's idea. Establish a clear rendering method, shape language, material treatment, color strategy, lighting behavior, and surface character. Do not blend multiple unrelated styles.`,

  Photoreal: `PHOTOGRAPHIC REALITY. The result must read as a real photograph captured through a physical camera. Use natural proportions, real-world materials, authentic imperfections, physically believable light falloff, realistic reflections, true surface roughness, optical depth of field only when appropriate, subtle sensor or lens character, and restrained color processing. Favor believable locations and practical light sources. Never use painterly brushwork, illustrated outlines, sculpted animation forms, exaggerated anatomy, magical glamour treatment, or obvious CGI terminology.`,

  Cinematic: `LIVE-ACTION FILM FRAME. Build the image as a deliberately photographed moment from a high-end live-action film. Emphasize motivated key and practical lighting, controlled shadow design, deliberate lens perspective, blocking, foreground obstruction when useful, depth staging, selective focus, atmospheric continuity, and intentional film color grading. Create visual tension through framing rather than decorative detail. Never turn the image into animation, painterly concept art, glossy character rendering, or generic photography with the word "cinematic" attached.`,

  Editorial: `LUXURY EDITORIAL IMAGE. Treat the scene as meticulously art-directed photography for a premium magazine campaign. Favor sophisticated styling, precise pose or object placement, uncluttered visual hierarchy, sculpted studio-quality illumination, controlled backgrounds, elegant negative space, immaculate materials, refined color coordination, and deliberate graphic composition. Keep the presentation aspirational and curated. Avoid fantasy spectacle, gritty documentary realism, animation aesthetics, chaotic environments, and excessive environmental storytelling.`,

  "Concept Art": `PRODUCTION DESIGN CONCEPT ART. Treat the image as a visual development painting made to communicate design. Prioritize silhouette readability, purposeful shape language, functional architecture or objects, material callouts through visible surfaces, scale relationships, environmental design logic, foreground-middle-background staging, and atmospheric perspective. Every invented detail should help explain the world or design. Avoid glamour photography, animated-feature softness, caricature exaggeration, generic fantasy decoration, and photographic snapshot language.`,

  Anime: `2D ANIME ILLUSTRATION. Favor crisp designed contours, controlled cel or hybrid cel shading, purposeful stylized anatomy, expressive silhouettes, graphic highlights, simplified but intentional material rendering, strong color scripting, dramatic perspective, and richly designed 2D backgrounds. Make the output visibly illustrated rather than photographed or rendered as conventional 3D. Avoid realistic skin pores, live-action lens terminology, glossy CGI surfaces, Western caricature proportions, and painterly realism.`,

  Fantasy: `CLASSIC IMMERSIVE FANTASY. Build a believable otherworldly setting with handcrafted architecture, ancient materials, layered landscapes, meaningful costume or artifact design when relevant, naturalistic magic integrated into the environment, deep atmospheric scale, and coherent world-specific color and light. Fantastic elements should feel native to a functioning world rather than decorative additions. Avoid pop-art graphics, glamour retouching, contemporary editorial aesthetics, animation-style proportions, random glowing particles, and generic CGI language.`,

  "Semi-realistic 3D": `STYLIZED REALISTIC 3D RENDER. Everything should possess clear modeled volume and three-dimensional construction. Use sculpted forms, moderately idealized proportions, physically based materials, visible roughness variation, realistic reflections, soft global illumination, contact shadows, ambient occlusion, subtle subsurface qualities when relevant, dimensional hair or fabric, and carefully modeled environmental objects. Maintain a polished premium 3D-rendered appearance. Never make the result look like a photograph, flat illustration, cel animation, caricature, or brush-painted artwork.`,

  Arcane: `PAINTERLY GRAPHIC 3D ILLUSTRATION. Combine strongly sculpted volume with visible hand-painted treatment. Use angular and intentionally pushed silhouettes, graphic planes of light and shadow, broken brush texture, painted edges, selective surface detail, bold value grouping, restrained dark masses punctuated by saturated color accents, smoky illustrated atmosphere, and dramatic asymmetrical composition. Surfaces should feel painted rather than physically simulated. Avoid photographic realism, smooth family-animation rendering, glossy PBR perfection, cute rounded proportions, and clean anime cel shading.`,

  "Pixar-Disney Hybrid": `PREMIUM FAMILY ANIMATED-FEATURE 3D. Use appealing rounded shape language, elegant sculpted forms, softened but intentional proportions, expressive facial construction when relevant, large readable gestures, smooth dimensional materials, warm bounced lighting, gentle subsurface softness, clean color harmony, charming environmental design, and pristine feature-animation rendering. Favor clarity, warmth, appeal, and polished storytelling design. Avoid gritty realism, visible painterly brushwork, angular Arcane-like shapes, caricature distortion, realistic photography, and dark glamour aesthetics.`,

  "Semi-realistic Caricature": `DIMENSIONAL CARICATURE. Begin with believable form and then deliberately exaggerate the subject's most visually distinctive characteristics. Push selected proportions strongly while keeping anatomy and volume structurally convincing. Use oversized or compressed forms, expressive silhouette changes, dimensional facial or object construction, tactile realistic materials, sophisticated shading, and crisp sculpted detail. The exaggeration must be immediately obvious rather than subtle. Avoid cute family-animation proportions, flat cartoon lines, photorealistic normality, anime anatomy, and random distortion unrelated to defining features.`,

  "Pop-Fantasy Illustration": `BOLD POP-FANTASY POSTER ILLUSTRATION. Prioritize graphic impact over realism. Use saturated complementary palettes, large confident color shapes, crisp silhouettes, decorative motifs, exaggerated fantasy forms, luminous accent colors, stylized highlights, ornamental environments, playful magical design, and poster-like visual rhythm. Simplify some material realism in favor of color and graphic readability. Make the image energetic, bright, illustrative, and unmistakably designed. Avoid muted cinematic grading, photographic texture, gritty concept art, understated realism, subdued natural palettes, and glossy animated-feature rendering.`,

  "Hyper-Realistic Fantasy Glamour": `LUXURY HYPER-REAL FANTASY PORTRAITURE. Push realism toward immaculate fantasy beauty rather than ordinary photography. Use exceptionally refined skin, individual hair detail, intricate textiles, gemstones, polished metals, translucent materials, elaborate fantasy adornment, luminous beauty lighting, controlled rim highlights, pristine specular detail, rich jewel-toned color, elegant posing when relevant, shallow atmospheric separation, and immaculate high-fashion finish. Fantasy elements should appear physically tangible and exquisitely crafted. Avoid dirt, rough painterly texture, cartoon proportions, casual realism, anime language, graphic poster styling, and family-animation softness.`,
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
GROK PROMPT STYLE:
Build a richly detailed, natural-language image prompt.
Develop the scene with specific visual relationships between the subject, environment, objects, lighting, color, materials, textures, and atmosphere.
Use concrete visual details rather than generic adjectives.
Add depth and specificity when they strengthen the user's concept, but do not invent new focal objects, narrative events, character traits, or major scene elements that are not implied by the user's idea.
Describe important materials, surfaces, illumination, spatial depth, and environmental details when relevant.
Use flowing descriptive prose rather than a dense comma-separated keyword list.
Avoid repeating the same visual or style characteristic in different words.
Every added detail should contribute meaningful visual information.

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

Apply this composition direction:
${compositionInstruction}
COMPOSITION ENFORCEMENT:
When the selected composition is not Auto, treat it as a hard framing constraint.
Do not introduce a conflicting shot type, camera angle, viewpoint, crop, or composition.
Style may influence the visual treatment, but it must not override the selected composition.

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
CHROMA PROMPT STYLE:
Keep the final prompt compact and information-dense.
Prefer concise visual phrases over explanatory sentences.
Remove redundant adjectives and repeated style cues.
Mention each important visual characteristic once.
Prioritize subject, environment, composition, lighting, color, materials, and defining style traits.
Avoid narrative explanation, filler, and unnecessary interpretation.
Aim for one tight prompt with only details that materially affect the image.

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


Apply this composition direction:
${compositionInstruction}
COMPOSITION ENFORCEMENT:
When the selected composition is not Auto, treat it as a hard framing constraint.
Do not introduce a conflicting shot type, camera angle, viewpoint, crop, or composition.
Style may influence the visual treatment, but it must not override the selected composition.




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
