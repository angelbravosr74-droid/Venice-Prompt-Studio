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
  const lines = instruction
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  // Drop the ALL-CAPS title line so the style name isn't repeated twice
  const firstLine = (lines[0] ?? "").replace(/^[A-Z0-9\s/&–—-]+?\.\s*/, "").trim();

  const cues = lines
    .filter(
      (line) =>
        line.startsWith("- ") && !line.toLowerCase().startsWith("- avoid:")
    )
    .slice(0, 2)
    .map((line) =>
      line
        .replace(/^- /, "")
        .replace(/^[^:]+:\s*/, "")
        .replace(/[.]+$/, "")
    );

  const prefix = style !== "Auto" ? `${style} style` : "";
  return [prefix, firstLine.replace(/[.]+$/, ""), ...cues]
    .filter(Boolean)
    .join(", ");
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
      ? `${style} illustration, stylized render, not a photograph`
      : "";

  const parts = [
    styleLead,
    idea || "specified subject",
    expressionCue,
    cameraParts.join(", "),
    lightingPart,
    summarizeStyle(style, styleInstruction),
    inferMoodAndColor(style, lighting, expression),
  ].filter(Boolean);


  return isGrok ? `${parts.join(". ")}.` : parts.join(", ");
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
    return NextResponse.json({ prompt });
  } catch (error) {
    console.error("Local prompt route error:", error);
    return NextResponse.json(
      { error: "Something went wrong while building the prompt." },
      { status: 500 }
    );
  }
}
