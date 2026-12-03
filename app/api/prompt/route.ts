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

  "Semi-realistic 3D": "Premium stylized semi-realistic 3D CGI with beautifully sculpted forms, " +
"refined geometry, expressive artistic exaggeration, and convincing dimensional depth. " +
"Physically based materials, intricate surface detail, polished reflections, " +
"and sophisticated dimensional shading. Rich color depth, smooth tonal transitions, " +
"and high-end CGI rendering create a distinctive balance of realism and artistic stylization.",
      
  Arcane:
  "Premium-inspired cinematic artwork blending sculptural 3D forms with " +
  "sophisticated hand-painted illustration. Expressive angular geometry, confident digital brushwork, " +
  "nuanced color variation, and selective painterly detail create a distinctive handcrafted aesthetic. " +
  "Bold directional lighting, dramatic chiaroscuro, luminous rim highlights, " +
  "and nuanced warm-cool color transitions enhance dimensional depth. " +
  "Rich atmospheric shadows and cinematic color grading create a visually striking animated-series aesthetic. " +
  "Express painterly character through color, shading, brushwork, and edge treatment rather than physical surface texture. " +
  "Preserve natural, continuous skin and material surfaces without cracks, fracture lines, crazing, mosaic patterns, etched lines, or ceramic-like artifacts. " +
  "Preserve dimensional form beneath the painterly finish without glossy CGI smoothness.",


  "Pixar-Disney Hybrid":
  "Premium stylized 3D animated feature-film artwork with expressive character design, " +
  "beautifully sculpted geometry, appealing proportions, and clear, readable silhouettes. " +
  "Favor gracefully simplified forms with selective detail rather than realistic complexity. " +
  "Use smooth physically based materials, soft subsurface scattering, controlled specular highlights, " +
  "and gentle surface variation to create tactile dimensional forms without waxy or plastic-looking surfaces. " +
  "Vibrant harmonious colors, cinematic global illumination, soft directional lighting, " +
  "subtle bounce light, and atmospheric depth create a luminous theatrical animation aesthetic. " +
  "Preserve expressive facial forms, clean shape language, and intentional stylization throughout. " +
  "Maintain a distinctly stylized animated feature-film appearance rather than photorealism.",

      
  "Semi-realistic Caricature": "Premium semi-realistic painterly caricature with bold artistic exaggeration, " +
"expressive proportions, and distinctive sculptural forms. " +
"Rich dimensional shading, refined digital brushwork, nuanced tonal transitions, " +
"and subtle surface textures create sophisticated painterly depth. " +
"Dramatic directional lighting, natural material variation, and carefully controlled " +
"highlights enhance dimensionality. Preserve recognizable subject identity while " +
"emphasizing expressive stylization and premium editorial illustration quality.",

  "Pop-Fantasy Illustration":
  "Premium pop-fantasy digital illustration with richly painted forms, " +
  "stylized contours, and intentionally illustrative rendering. " +
  "Vibrant jewel-tone colors, luminous highlights, soft atmospheric glow, " +
  "and dreamy magical ambience create a bold, contemporary fantasy aesthetic. " +
  "Use artist-shaped color transitions, painterly edge treatment, selective simplification, " +
  "and visible digital brush character rather than uniformly photographic detail. " +
  "Expressive artistic stylization, intricate decorative details, sophisticated color harmony, " +
  "and beautifully blended shading create dimensional depth while preserving a clearly illustrated appearance. " +
  "Avoid photographic skin rendering, lens-like realism, and excessive photorealistic microdetail.",

  
      "Hyper-Realistic Fantasy Glamour": "Premium hyper-detailed fantasy glamour illustration blending sophisticated " +
"digital painting with dimensional CGI-inspired rendering. " +
"Luxurious painterly textures, rich jewel-tone colors, and luminous lighting " +
"create a sophisticated artistic aesthetic. " +
"Dramatic chiaroscuro, radiant highlights, vibrant color contrasts, and " +
"atmospheric glow enhance visual depth. " +
"Exceptional material definition, intricate brushwork, and polished " +
"fantasy-editorial rendering deliver collectible-quality artwork. " +
"Apply artistic richness to lighting, atmosphere, and rendering only. " +
"Treat selected wardrobe descriptions as exact design specifications. " +
"Preserve garment shape, coverage, fabric, colors, and construction. " +
"Keep plain fabrics completely plain, without invented embroidery, " +
"gold trim, metallic accents, patterns, ornaments, or embellishments.",
    };

const styleInstruction =
  styleInstructions[style] ?? styleInstructions.Auto;
    const compositionInstructions: Record<string, string> = {
  Auto: `Choose the single composition strategy that best fits the user's idea and apply it through concrete spatial relationships in the final prompt. Make at least one clear compositional decision involving subject placement, environmental framing, depth, balance, or directional geometry. Express the resulting visual arrangement rather than naming the composition technique. Prefer existing scene elements and do not invent unnecessary objects solely to create the composition. Preserve all explicit user details.`,


  Centered: `Place the primary subject or focal element deliberately near the center of the frame. Describe how existing surrounding scene elements support, frame, or balance that central placement. Express the actual spatial arrangement in the final prompt rather than merely saying "centered composition".`,

  "Rule of Thirds": `Place the primary subject or focal element along a specific left or right third of the frame, choosing the side that best fits the scene. Describe how existing environmental elements occupy or balance the remaining visual space. State the actual placement in the final prompt rather than merely saying "rule-of-thirds composition".`,

  Symmetrical: `Create a clear central visual axis through the primary subject or focal element. Arrange existing architecture, environmental features, or other scene elements with deliberate visual balance on both sides of that axis. In the final prompt, explicitly state what forms the symmetry and what is balanced on either side of the primary subject. Prefer elements already provided or naturally inherent to the setting. Do not invent unnecessary objects just to create symmetry, and do not merely say "symmetrical composition".`,


  "Layered Depth": `Build clear spatial depth by assigning existing scene elements to distinct foreground, midground, and background layers. State which visible elements occupy each layer in the final prompt. Keep the primary subject clearly readable and do not invent unnecessary objects merely to fill a layer.`,

  "Leading Lines": `Use existing lines, edges, perspective, architecture, landscape features, or environmental geometry to create a clear visual path toward the primary subject or focal element. In the final prompt, explicitly identify which existing scene element forms the leading line and state that it visually directs or converges toward the primary subject. Prefer scene elements already provided or naturally inherent to the setting. Do not invent unnecessary objects just to create leading lines, and do not merely use the phrase "leading lines".`,


  Dynamic: `Create an energetic spatial arrangement using purposeful asymmetry, diagonals, directional movement, varied visual weight, or spatial tension appropriate to the existing scene. Describe the actual placement and directional relationship of the subject and environment rather than merely saying "dynamic composition". Preserve the user's explicit action and scene details.`,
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

USER DETAIL PRESERVATION:
Treat every explicit user-provided detail as a design specification.
Preserve specified subject, action, appearance, wardrobe, setting, objects, colors, materials, quantities, and relationships.
Do not replace, contradict, omit, or redesign explicit user details.
Explicit user details take priority over style, composition, inference, and decorative enhancement.

SUBJECT PROTECTION:
When the user leaves a subject detail unspecified, do not invent identity-defining or design-defining attributes such as clothing style, clothing color, accessories, hairstyle, facial features, body characteristics, age, or distinctive equipment.
Do not add, remove, or change subjects or change the user's stated action.
Style may affect rendering, texture, lighting, material treatment, and overall visual character without redesigning the subject.

CREATIVE ENHANCEMENT:
Enhance the image primarily through lighting, atmosphere, texture, depth, color treatment, material rendering, and spatial relationships.
Environmental additions should be restrained, visually supportive, and natural to the stated setting.
Do not add new focal objects, narrative events, signage, props, or decorative objects merely to make the prompt more detailed.
When additional detail is not necessary to strengthen the user's concept, leave it unspecified.


COMPOSITION:
When a composition is selected, translate it into concrete spatial relationships in the final prompt.
Describe where the primary subject or focal element sits within the frame and how the surrounding scene supports that placement.
Do not merely name the composition technique.
Do not stop at phrases such as "rule-of-thirds composition", "centered composition", "leading lines", "symmetrical composition", or similar labels.
Express the visual arrangement itself using natural, image-generative language.
Preserve the user's explicit subject, action, setting, and scene details while applying the composition.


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


Apply this composition direction:
${compositionInstruction}
COMPOSITION ENFORCEMENT:
When the selected composition is not Auto, treat it as a hard framing constraint.
Do not introduce a conflicting shot type, camera angle, viewpoint, crop, or composition.
Style may influence the visual treatment, but it must not override the selected composition.
Use composition only to control orientation, framing, camera distance, viewpoint, subject placement, and spatial emphasis.
Do not allow composition to invent or alter the subject's appearance, wardrobe, setting, or other design details.


Prioritize:
- the user's explicitly requested subject and details
- the subject's action or pose when relevant
- the subject's relationship to the environment
- meaningful foreground, middle-ground, and background details
- spatial depth and environmental continuity
- the selected composition and perspective
- scene details that strengthen the user's concept without redesigning it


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
Prioritize the user's explicit subject and details, relevant action, environment, spatial relationships, selected composition, and scene details that strengthen the user's concept without redesigning it.

Avoid narrative explanation, filler, and unnecessary interpretation.
Aim for one tight prompt with only details that materially affect the image.
USER DETAIL PRESERVATION:
Treat every explicit user-provided detail as a design specification.
Preserve specified subject, action, appearance, wardrobe, setting, objects, colors, materials, quantities, and relationships.
Do not replace, contradict, omit, or redesign explicit user details.
Explicit user details take priority over style, composition, inference, and decorative enhancement.

SUBJECT PROTECTION:
When the user leaves a subject detail unspecified, do not invent identity-defining or design-defining attributes such as clothing style, clothing color, accessories, hairstyle, facial features, body characteristics, age, or distinctive equipment.
Do not add, remove, or change subjects or change the user's stated action.
Style may affect rendering, texture, lighting, material treatment, and overall visual character without redesigning the subject.

STYLE BOUNDARY:
Style controls how existing subjects and scene elements are rendered, not what unspecified subjects are designed to look like.
Rendering instructions about materials, surfaces, color, reflections, detail, or texture must not assign new physical attributes to the subject.
If the user names a subject without specifying its appearance, wardrobe, color, material, accessories, or equipment, leave those attributes unspecified.
Apply stylistic material and surface qualities only where doing so does not define or redesign an unspecified subject attribute.


CREATIVE ENHANCEMENT:
Enhance the image primarily through lighting, atmosphere, texture, depth, color treatment, material rendering, and spatial relationships.
Environmental additions should be restrained, visually supportive, and natural to the stated setting.
Do not add new focal objects, narrative events, signage, props, or decorative objects merely to make the prompt more detailed.
When additional detail is not necessary to strengthen the user's concept, leave it unspecified.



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



Apply this composition direction:
${compositionInstruction}
COMPOSITION ENFORCEMENT:
When the selected composition is not Auto, treat it as a hard framing constraint.
Do not introduce a conflicting shot type, camera angle, viewpoint, crop, or composition.
Style may influence the visual treatment, but it must not override the selected composition.
Use composition only to control orientation, framing, camera distance, viewpoint, subject placement, and spatial emphasis.
Do not allow composition to invent or alter the subject's appearance, wardrobe, setting, or other design details.





Preserve the user's subject, intent, and stated scene content. Add specificity primarily by describing how existing user-provided elements look, interact with light, occupy space, and relate visually to one another. Do not create new subject attributes, props, objects, signage, narrative elements, or environmental features merely to increase detail.

Construct the prompt in this natural order when relevant:
subject and action, explicit user-provided appearance or wardrobe details, environment and spatial relationships, selected composition, selected style treatment, essential atmosphere not already defined by the style.


STYLE RULES:
- Write as a compact visual prompt, not prose or a story.
- Prefer visual phrases separated by commas.
- Lead with the main subject immediately.
- Make existing scene elements concrete through spatial relationships, environmental depth, lighting, texture, surfaces, and visible material treatment. Do not invent additional scene elements solely for specificity.

- Use concrete scene details, spatial relationships, environmental depth, and visible subject-environment interactions when useful.
- Keep added details internally consistent with the user's idea.
- Do not repeatedly name the same subject.
- Do not explain what elements symbolize or "tell a story" about.
- Avoid filler such as "masterpiece", "best quality", "stunning", "beautiful", or repeated quality adjectives.
- Do not add headings, bullet points, quotation marks, commentary, or explanations.
- Do not mention Chroma or Venice Prompt Studio in the output.
- Aim for roughly 60 to 100 words unless the user's concept genuinely needs less.
- Use only one primary framing and camera perspective. Never combine contradictory compositions in one prompt.
- Return only the finished prompt.`;

    const traitsResponse = await fetch(
  "https://api.venice.ai/api/v1/models/traits?type=text",
  {
    headers: {
      Authorization: `Bearer ${apiKey}`,
    },
  }
);

if (!traitsResponse.ok) {
  throw new Error("Could not retrieve Venice model traits.");
}

const traitsData = await traitsResponse.json();
const promptModel = traitsData?.data?.default;

if (!promptModel) {
  throw new Error("Venice did not return a default text model.");
}


    const response = await fetch(
      "https://api.venice.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: promptModel,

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
          temperature: 0.3,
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
