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
  Auto: `Choose the visual treatment that best supports the user's idea. Do not force a particular medium or aesthetic.`,

  Photoreal: `Treat the image as believable photography. Favor realistic materials, natural surface detail, physically plausible lighting, authentic depth, lens and camera language when useful, and restrained color treatment. Avoid illustration or painterly language unless the user explicitly requests it.`,

  Cinematic: `Treat the image like a carefully designed film frame. Emphasize intentional framing, cinematic lighting, controlled contrast, atmospheric depth, motivated light sources, coherent color grading, and strong visual composition. Avoid empty words such as "cinematic masterpiece."`,

  Editorial: `Use a polished editorial photography aesthetic. Emphasize intentional styling, clean composition, sophisticated lighting, controlled backgrounds, refined color relationships, and publication-ready visual direction.`,

  "Concept Art": `Use a professional concept-art approach. Emphasize strong shape language, environmental design, visual hierarchy, purposeful silhouettes, material definition, atmospheric perspective, and production-design clarity.`,

  Anime: `Use an anime visual language. Emphasize expressive composition, clean character or object design, stylized but coherent lighting, purposeful color palettes, readable silhouettes, and detailed environments appropriate to the scene.`,

  Fantasy: `Use a richly imaginative fantasy aesthetic. Emphasize evocative environments, distinctive materials, dramatic natural or magical lighting when appropriate, atmospheric scale, layered depth, and visually coherent fantastical details.`,
      
  "Semi-realistic 3D": `Use a semi-realistic 3D visual style that balances believable materials, lighting, physical depth, and dimensional forms with intentional stylization. Favor polished 3D surfaces, realistic light interaction, controlled proportions, detailed textures, and cinematic depth while avoiding both extreme photorealism and exaggerated cartoon styling.`,

Arcane: `Use a stylized painterly 3D aesthetic with hand-painted texture, expressive brushwork, sculpted dimensional forms, graphic shape design, dramatic directional lighting, rich color contrast, atmospheric depth, and intentionally stylized proportions. Balance detailed 3D volume with visible illustrative texture and strong cinematic visual composition.`,

"Pixar-Disney Hybrid": `Use a polished animated-feature 3D aesthetic with expressive character design, appealing stylized proportions, dimensional forms, smooth but detailed materials, soft cinematic lighting, rich color harmony, atmospheric depth, and carefully designed environments. Balance warm storybook appeal with sophisticated modern 3D rendering while avoiding extreme cartoon exaggeration.`,

"Semi-realistic Caricature": `Use a semi-realistic caricature aesthetic that preserves believable dimensional form, materials, lighting, and texture while selectively exaggerating distinctive shapes, proportions, expressions, poses, or design features. Keep the subject recognizable and visually coherent. Favor sculpted depth, expressive silhouettes, detailed surfaces, and polished rendering rather than flat cartoon treatment.`,

"Pop-Fantasy Illustration": `Use a vibrant pop-fantasy illustration aesthetic with bold color relationships, imaginative fantasy design, graphic shapes, expressive silhouettes, polished illustrative detail, luminous accents, and layered atmospheric depth. Favor energetic visual appeal and whimsical or magical elements when appropriate while maintaining a coherent subject, environment, and composition.`,

"Hyper-Realistic Fantasy Glamour": `Use a hyper-realistic fantasy glamour aesthetic combining highly realistic materials, skin, hair, fabric, jewelry, and environmental detail with sophisticated fantastical design. Favor elegant styling, refined textures, luminous controlled lighting, rich color depth, polished surfaces, atmospheric separation, and upscale editorial-level visual presentation while keeping fantasy elements physically convincing.`,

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
