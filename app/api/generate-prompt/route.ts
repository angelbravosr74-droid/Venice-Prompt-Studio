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

function firstSentence(block: string): string {
  const cleaned = block.replace(/\s+/g, " ").trim();
  const match = cleaned.match(/^.*?[.!?](?:\s|$)/);
  return (match ? match[0] : cleaned).trim();
}

function summarizeStyle(style: string, instruction: string): string {
  const lines = instruction
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  const lead = lines[0] ?? "";
  const cues = lines
    .filter((line) => line.startsWith("- ") && !line.toLowerCase().startsWith("- avoid:"))
    .slice(0, 2)
    .map((line) => line.replace(/^- /, "").replace(/^[^:]+:\s*/, ""));

  const prefix = style !== "Auto" ? `${style} — ` : "";
  return [prefix + lead, ...cues].filter(Boolean).join("; ");
}

function scaleExpression(
  expression: string,
  instruction: string,
  tier: IntensityTier
): string {
  if (!expression || expression === "Auto") return "";

  let cue = firstSentence(instruction);
  if (tier === "Subtle") {
    cue = cue
      .replace(/\b(extreme|max|maximum|full-throttle|unapologetic|hard|slammed|ripped?)\b/gi, "restrained")
      .replace(/\b(deep|wide|intense|pronounced)\b/gi, "soft");
    return `restrained ${expression.toLowerCase()} expression (${cue})`;
  }

  if (tier === "Extreme") {
    cue = cue
      .replace(/\b(soft|gentle|subtle|relaxed|light|slight)\b/gi, "pronounced")
      .replace(/\b(calm|quiet)\b/gi, "intense");
    return `peak ${expression.toLowerCase()} expression with maximum facial tension (${cue})`;
  }

  return `${expression.toLowerCase()} expression (${cue})`;
}

function extractSetting(idea: string): string {
  const match = idea.match(
    /\b(?:in|on|at|inside|outside|by|near|under)\s+([^,.!?]+)/i
  );
  return match ? `set ${match[0].trim()}` : "";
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
  if (lighting === "Golden Hour" || lighting === "Candlelight / Warm Practical") {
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

  const clauses = idea
    .split(/,|;|\bat\b|\bin\b|\bon\b/i)
    .map((c) => c.trim())
    .filter(Boolean);

  const expressionCue = scaleExpression(expression, expressionInstruction, tier);

  const parts = [
    [idea || "specified subject", expressionCue].filter(Boolean).join(", "),
    clauses.length > 1
      ? `active pose and interaction implied by ${idea}`
      : "grounded natural posture and deliberate gaze",
    extractSetting(idea) ||
      "environment matching the subject with tactile surface depth",
    [
      shot !== "Auto" ? firstSentence(shotInstruction) : "",
      angle !== "Auto" ? firstSentence(angleInstruction) : "",
      composition !== "Auto" ? firstSentence(compositionInstruction) : "",
    ]
      .filter(Boolean)
      .join(" "),
    lighting !== "Auto"
      ? firstSentence(lightingInstruction)
      : "scene-appropriate directional illumination with natural shadow falloff",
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
