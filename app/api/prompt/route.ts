import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { idea, model } = await request.json();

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

    const systemPrompt = isGrok
      ? `You are the Grok Imagine prompt engine for Venice Prompt Studio.

Transform the user's simple image idea into one polished image-generation prompt.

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
      : `You are the Chroma prompt engine for Venice Prompt Studio.

Transform the user's simple image idea into one polished image-generation prompt.

Chroma prompts should be visually precise and efficient rather than unnecessarily long.

Build the prompt naturally using:
subject, appearance, action or pose, environment, composition, camera perspective, lighting, color, atmosphere, visual style, and useful detail.

Only add details that create a coherent interpretation of the user's idea.
Avoid repetitive quality words and meaningless prompt filler.
Preserve the user's core concept.
Do not explain your work.
Do not use headings or bullet points.
Return only the finished image prompt.`;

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
