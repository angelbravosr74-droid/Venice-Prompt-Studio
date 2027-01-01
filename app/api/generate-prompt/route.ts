import { NextResponse } from "next/server";
import {
  STYLE_INSTRUCTIONS,
  SHOT_INSTRUCTIONS,
  ANGLE_INSTRUCTIONS,
  COMPOSITION_INSTRUCTIONS,
  EXPRESSION_INSTRUCTIONS,
  LIGHTING_INSTRUCTIONS,
} from "../../../src/lib/prompt-options";

type GeneratePromptPayload = {
  idea?: string;
  model?: string;
  style?: string;
  lighting?: string;
  composition?: string;
  shot?: string;
  angle?: string;
  expression?: string;
  intensity?: number;
};

type IntensityTier = "Subtle" | "Balanced" | "Extreme";

function stripAspectRatio(input: string): string {
  return input
    .replace(/\b\d+\s*:\s*\d+\b/g, "")
    .replace(/\baspect\s*ratio\b[^,.;]*/gi, "")
    .replace(/\s+/g, " ")
    .trim();
}

function stripLeadingLabel(block: string): string {
  return block
    .replace(/^[A-Z0-9\s/&-]+:\s*/, "")
    .replace(/\s+/g, " ")
    .trim();
}

function firstSentence(block: string): string {
  const cleaned = stripLeadingLabel(block)
    .replace(/\s*\([^)]*\)/g, "")
    .replace(/^Pull back enough to capture\s+/i, "Full-length view capturing ")
    .replace(/\s+/g, " ")
    .trim();
  const match = cleaned.match(/^.*?[.!?](?:\s|$)/);
  return (match ? match[0] : cleaned).trim().replace(/[.]+$/, "");
}
function softenLighting(block: string): string {
  return firstSentence(block)
    .replace(/\b(dramatic|theatrical|intense|harsh|bold|slicing across|carving)\b/gi, "")
    .replace(/\s+/g, " ")
    .trim();
}



function summarizeStyle(style: string, instruction: string): string {
  if (style === "Auto") return "";
  const lines = instruction
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  // Grab only the first bullet cue, trimmed short
  const firstCue = lines
    .filter(
      (line) =>
        line.startsWith("- ") && !line.toLowerCase().startsWith("- avoid:")
    )
    .slice(0, 1)
    .map((line) =>
      line
        .replace(/^- /, "")
        .replace(/^[^:]+:\s*/, "")
        .split(",")[0]
        .replace(/[.]+$/, "")
    )[0];

  return [firstCue].filter(Boolean).join(", ");
}

function scaleExpression(
  expression: string,
  instruction: string,
  tier: IntensityTier
): string {
  if (!expression || expression === "Auto") return "";

  const cue = firstSentence(instruction);
  if (tier === "Subtle") {
    return `subtle, understated ${expression.toLowerCase()} expression (${cue})`;
  }
  if (tier === "Extreme") {
    return `intense, exaggerated ${expression.toLowerCase()} expression (${cue})`;
  }
  return `${expression.toLowerCase()} expression (${cue})`;
}

function inferMoodAndColor(
  style: string,
  lighting: string,
  expression: string
): string {
  if (style === "Synthwave / Neon" || lighting === "Neon / Cyberpunk") {
    return "electric nocturnal mood, midnight indigo shadows with magenta and cyan highlights";
  }
  if (style === "VHS / Lo-Fi" || style === "35mm Analog") {
    return "nostalgic analog mood, warm lifted highlights with muted filmic shadows";
  }
  if (
    lighting === "Golden Hour" ||
    lighting === "Candlelight / Warm Practical"
  ) {
    return "warm atmospheric mood, amber and honeyed tones balanced against deep shadows";
  }
  if (expression === "Melancholy / Sad" || lighting === "Moody Low-Key") {
    return "somber restrained mood, cool desaturated midtones and deep shadow density";
  }
  return "cohesive balanced mood, controlled contrast and harmonious palette";
}
const STYLE_TRIGGERS: Record<string, string> = {
    "Hyper-Real 3D Glamour":"Premium hyper-detailed fantasy glamour illustration blending sophisticated " +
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
  "gold trim, metallic accents, patterns, ornaments, or embellishments.","Photoreal Caricature":
  "stylized 3D digital caricature portrait painting, animated movie character rendering, oversized expressive cartoon-like eyes with large irises, tiny pinched nose, exaggerated big glossy lips, very slim narrow neck, smooth airbrushed painterly skin with strong rosy blush, intricately painted wispy hair strands, NOT a photo",
 "Cartoon Realism":
    "3D cartoon realism render, stylized animated feature-film proportions, expressive rounded features with realistic lighting and tactile materials, NOT a photograph",
  "Stylized 3D":
    "high-craft stylized 3D CGI animation still, sculpted smooth geometry, soft Pixar-style subsurface shading, NOT a photograph",
  "Unreal Engine 5":
    "next-gen Unreal Engine 5 real-time 3D render, crisp PBR materials, Lumen global illumination, ray-traced reflections",
  "Anime / Cel":
    "2D theatrical Japanese anime frame, crisp dark ink outlines, hard-edged cel shading, vibrant flat color blocks, NOT a photograph",
  "Graphic Novel":
    "hand-inked graphic novel comic panel, bold black ink outlines, cross-hatching, halftone dot shading, deep black shadows",
  "Watercolor & Ink":
    "traditional hand-painted watercolor and fountain-pen ink illustration on textured cold-press paper, translucent pigment washes",
  "Clay / Toy Render":
    "handcrafted polymer-clay stop-motion figurine, matte vinyl toy texture, macro tabletop miniature photography with tilt-shift blur",
  "Low-Poly Diorama":
    "low-poly 3D isometric diorama, sharp faceted triangular geometry, solid matte color blocks, miniature tilt-shift depth",
  "Concept Art":
    "digital concept art painting, visible painterly brushwork, dramatic value hierarchy, production design illustration",
  "Synthwave / Neon":
    "1980s synthwave retro-futuristic art, electric magenta and cyan neon glow, deep midnight indigo shadows, glossy reflections",
  "35mm Analog":
    "authentic 35mm analog color film photograph, organic silver-halide grain, vintage prime lens, warm halation",
  "VHS / Lo-Fi":
    "paused late-1990s VHS camcorder frame, horizontal scanlines, chroma bleed, faded magnetic tape color",
  Photorealistic:
    "unretouched candid photograph, full-frame digital camera, natural optical lens, visible skin pores and realistic textures",
  "Editorial Portrait":
    "high-fashion editorial magazine portrait, medium-format studio photography, sculpted lighting, crisp retouched finish",
  "Cinematic Film":
    "35mm live-action cinema film still, anamorphic lens, oval bokeh, theatrical color grading, atmospheric haze",
};

function buildLocalPrompt(payload: GeneratePromptPayload): string {
  const idea = stripAspectRatio(payload.idea ?? "");
  const isGrok = payload.model === "Grok Imagine 2.0";

  const style = payload.style ?? "Auto";
  const shot = payload.shot ?? "Auto";
  const angle = payload.angle ?? "Auto";
  const composition = payload.composition ?? "Auto";
  const expression = payload.expression ?? "Auto";
  const lighting = payload.lighting ?? "Auto";

  const numericIntensity =
    typeof payload.intensity === "number" && !Number.isNaN(payload.intensity)
      ? Math.min(10, Math.max(1, Math.round(payload.intensity)))
      : 5;

  const tier: IntensityTier =
    numericIntensity <= 3
      ? "Subtle"
      : numericIntensity <= 7
        ? "Balanced"
        : "Extreme";

  const styleInstruction = STYLE_INSTRUCTIONS[style] ?? STYLE_INSTRUCTIONS.Auto;
  const shotInstruction = SHOT_INSTRUCTIONS[shot] ?? SHOT_INSTRUCTIONS.Auto;
  const angleInstruction = ANGLE_INSTRUCTIONS[angle] ?? ANGLE_INSTRUCTIONS.Auto;
  const compositionInstruction =
    COMPOSITION_INSTRUCTIONS[composition] ?? COMPOSITION_INSTRUCTIONS.Auto;
  const expressionInstruction =
    EXPRESSION_INSTRUCTIONS[expression] ?? EXPRESSION_INSTRUCTIONS.Auto;
  const lightingInstruction =
    LIGHTING_INSTRUCTIONS[lighting] ?? LIGHTING_INSTRUCTIONS.Auto;

  const expressionCue = scaleExpression(expression, expressionInstruction, tier);

  const cameraParts = [
    shot !== "Auto" ? firstSentence(shotInstruction) : "",
    angle !== "Auto" ? firstSentence(angleInstruction) : "",
    composition !== "Auto" ? firstSentence(compositionInstruction) : "",
  ].filter(Boolean);

      const lightingPart =
    lighting !== "Auto"
      ? softenLighting(lightingInstruction)
      : "scene-appropriate directional illumination with natural shadow falloff";



      const styleLead =
    style !== "Auto"
      ? STYLE_TRIGGERS[style] ?? `${style} render`
      : "";

  const subjectAndStyle = [
    idea || "specified subject",
    expressionCue,
    styleLead || summarizeStyle(style, styleInstruction),
  ]
    .filter(Boolean)
    .join(", ");

  const lightAndColor = [
    lightingPart,
    inferMoodAndColor(style, lighting, expression),
  ]
    .filter(Boolean)
    .join(", ");

  const closingFinish = isGrok
    ? ""
    : "clean cohesive finish, sharp focal detail, no artifacts";

  const parts = [
    subjectAndStyle,
    lightAndColor,
    cameraParts.join(", "),
    closingFinish,
  ].filter(Boolean);

  return isGrok ? `${parts.join(". ")}.` : parts.join(", ");
}
    

function buildNegativePrompt(style: string): string {
  const base =
    "blurry, low quality, deformed anatomy, extra fingers, distorted hands, watermark, text, signature, duplicate limbs";
  const nonPhotoStyles = new Set([
    "Hyper-Real 3D Glamour",
    "Photoreal Caricature",
    "Cartoon Realism",
    "Stylized 3D",
    "Anime / Cel",
    "Graphic Novel",
    "Watercolor & Ink",
    "Clay / Toy Render",
    "Low-Poly Diorama",
    "Concept Art",
  ]);

  if (nonPhotoStyles.has(style)) {
    return `${base}, candid photograph, raw photo, DSLR, camera snapshot`;
  }
  return base;
}


export async function POST(request: Request) {
  try {
    const body = (await request.json()) as GeneratePromptPayload;

    if (!body.idea || typeof body.idea !== "string" || !body.idea.trim()) {
      return NextResponse.json(
        { error: "An image idea is required." },
        { status: 400 }
      );
    }

    const prompt = buildLocalPrompt(body);
        const negativePrompt = buildNegativePrompt(body.style ?? "Auto");
    return NextResponse.json({ prompt, negativePrompt });

  } catch (error) {
    console.error("Local prompt route error:", error);
    return NextResponse.json(
      { error: "Something went wrong while building the prompt." },
      { status: 500 }
    );
  }
}
