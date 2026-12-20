"use client";

import { useEffect, useRef, useState } from "react";

const MODEL_OPTIONS = ["Chroma", "Grok Imagine 2.0"];

const STYLE_OPTIONS = [
  "Auto",
  "Photoreal",
  "Cinematic",
  "Editorial",
  "Concept Art",
  "Anime",
  "Fantasy",
  "Glamour",
  "3D Glamour",
  "Semi-realistic 3D",
  "Arcane",
  "Pixar-Disney Hybrid",
  "Semi-realistic Caricature",
  "Painterly 3D Caricature",
  "Pop-Fantasy Illustration",
  "Hyper-Realistic Fantasy Glamour",
  "Graphite Sketch",
];

const SHOT_OPTIONS = [
  "Auto",
  "Extreme Close-Up",
  "Close-Up",
  "Medium Shot",
  "Full Shot",
  "Wide Shot",
  "Extreme Wide Shot",
];

const ANGLE_OPTIONS = [
  "Auto",
  "Eye Level",
  "Low Angle",
  "High Angle",
  "Overhead",
  "Dutch Angle",
  "Ground Level",
  "Front Worm's-Eye View",
  "Rear Worm's-Eye View",
];

const COMPOSITION_OPTIONS = [
  "Auto",
  "Centered",
  "Rule of Thirds",
  "Symmetrical",
  "Layered Depth",
  "Leading Lines",
  "Dynamic",
];

const EXPRESSION_OPTIONS = [
  "Auto",
  "Neutral",
  "Subtle Smile",
  "Smirk",
  "Serious",
  "Surprised",
  "Wistful",
  "Playful",
  "Wink",
  "Tongue Out",
  "Mischievous",
  "Sultry",
  "Fierce",
  "Pouty",
  "Laughing",
  "Shy",
  "Confident",
  "Awe / Wonder",
  "Bored / Unimpressed",
  "Flirty / Coy",
  "Shocked",
  "Skeptical",
  "Melancholy / Sad",
  "Smug",
  "Orgazmic",
  "Sassy",
  "Kissy Pucker",
  "Wink & Kiss",
  "Baring Teeth",
  "Crying",
  "Screaming",
  "Confused",
  "Lustful",
];

const LIGHTING_OPTIONS = [
  "Auto",
  "Natural Daylight",
  "Golden Hour",
  "Overcast / Diffused",
  "Window Light",
  "Soft Studio",
  "Rim Light",
  "Backlit / Sunflare",
  "Chiaroscuro",
  "Moody Low-Key",
  "Neon / Cyberpunk",
  "Volumetric God Rays",
  "Candlelight / Warm Practical",
];

type SectionKey =
  | "model"
  | "style"
  | "shot"
  | "angle"
  | "composition"
  | "expression"
  | "lighting";

const ALL_SECTIONS: SectionKey[] = [
  "model",
  "style",
  "shot",
  "angle",
  "composition",
  "expression",
  "lighting",
];

export default function Home() {
  const [idea, setIdea] = useState("");
  const [model, setModel] = useState("Chroma");
  const [style, setStyle] = useState("Auto");
  const [shot, setShot] = useState("Auto");
  const [angle, setAngle] = useState("Auto");
  const [composition, setComposition] = useState("Auto");
  const [expression, setExpression] = useState("Auto");
  const [intensity, setIntensity] = useState(5);
  const [lighting, setLighting] = useState("Auto");
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [openSections, setOpenSections] = useState<Record<SectionKey, boolean>>({
    model: true,
    style: true,
    shot: true,
    angle: true,
    composition: true,
    expression: true,
    lighting: true,
  });
  const ideaLoaded = useRef(false);

  const intensityTier =
    intensity <= 3 ? "Subtle" : intensity <= 7 ? "Balanced" : "Extreme";
  const intensityDisabled = expression === "Auto";

  useEffect(() => {
    const savedIdea = localStorage.getItem("venice-prompt-studio-idea");

    if (savedIdea) {
      setIdea(savedIdea);
    }

    ideaLoaded.current = true;
  }, []);

  useEffect(() => {
    if (!ideaLoaded.current) return;

    localStorage.setItem("venice-prompt-studio-idea", idea);
  }, [idea]);

  function toggleSection(key: SectionKey) {
    setOpenSections((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  }

  function setAllSections(open: boolean) {
    setOpenSections({
      model: open,
      style: open,
      shot: open,
      angle: open,
      composition: open,
      expression: open,
      lighting: open,
    });
  }

  function clearIdea() {
    setIdea("");
    setPrompt("");
    localStorage.removeItem("venice-prompt-studio-idea");
  }

  async function buildPrompt() {
    if (!idea.trim()) {
      setPrompt("Describe your image idea first.");
      return;
    }

    setLoading(true);
    setPrompt("");

    try {
      const response = await fetch("/api/generate-prompt", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          idea: idea.trim(),
          model,
          style,
          lighting,
          composition,
          shot,
          angle,
          expression,
          intensity,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to build the prompt.");
      }

      setPrompt(data.prompt);
    } catch (error) {
      setPrompt(
        error instanceof Error
          ? error.message
          : "Something went wrong while building the prompt."
      );
    } finally {
      setLoading(false);
    }
  }

  function renderChipSection(
    sectionKey: SectionKey,
    label: string,
    options: string[],
    selectedValue: string,
    onSelect: (value: string) => void,
    largeChips = false,
    badgeOverride?: string
  ) {
    const isOpen = openSections[sectionKey];

    return (
      <div
        style={{
          marginTop: "14px",
          background: "rgba(16, 13, 22, 0.72)",
          border: "1px solid #362c42",
          borderRadius: "14px",
          padding: "12px 14px",
        }}
      >
        <button
          type="button"
          onClick={() => toggleSection(sectionKey)}
          aria-expanded={isOpen}
          style={{
            width: "100%",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "12px",
            background: "transparent",
            border: "none",
            padding: 0,
            color: "#ffffff",
            fontWeight: 700,
            fontSize: "0.98rem",
            cursor: "pointer",
            textAlign: "left",
          }}
        >
          <span>{label}</span>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              color: "#c084fc",
              fontSize: "0.88rem",
              fontWeight: 700,
            }}
          >
            <span>{badgeOverride ?? selectedValue}</span>
            <span style={{ color: "#b8b3c2", fontSize: "0.8rem" }}>
              {isOpen ? "▲" : "▼"}
            </span>
          </span>
        </button>

        {isOpen && (
          <div
            style={{
              display: "flex",
              gap: "10px",
              flexWrap: "wrap",
              marginTop: "12px",
            }}
          >
            {options.map((name) => {
              const active = selectedValue === name;
              return (
                <button
                  key={name}
                  type="button"
                  onClick={() => onSelect(name)}
                  style={{
                    padding: largeChips ? "12px 18px" : "10px 16px",
                    borderRadius: "999px",
                    border: active
                      ? "1px solid #c084fc"
                      : "1px solid #43384f",
                    background: active ? "#7e22ce" : "#17121f",
                    color: "#ffffff",
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  {name}
                </button>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  const allOpen = ALL_SECTIONS.every((key) => openSections[key]);
  const expressionBadge =
    expression === "Auto"
      ? "Auto"
      : `${expression} (${intensity}/10 · ${intensityTier})`;

  return (
    <main
      style={{
        minHeight: "100vh",
        background:
          "radial-gradient(circle at top, #24113d 0%, #0d0715 40%, #07070a 100%)",
        color: "#ffffff",
        padding: "32px 20px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: "760px",
          margin: "0 auto",
        }}
      >
        <p
          style={{
            color: "#c084fc",
            fontWeight: 700,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            marginBottom: "8px",
          }}
        >
          AI Image Prompt Builder
        </p>

        <h1
          style={{
            fontSize: "clamp(2.4rem, 8vw, 4.5rem)",
            lineHeight: 1,
            margin: "0 0 16px",
          }}
        >
          Venice Prompt Studio
        </h1>

        <p
          style={{
            color: "#b8b3c2",
            fontSize: "1.05rem",
            lineHeight: 1.6,
            marginBottom: "32px",
          }}
        >
          Turn a simple image idea into a prompt tuned for the way you create.
        </p>

        <section
          style={{
            background: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: "20px",
            padding: "22px",
          }}
        >
          <label
            style={{
              display: "block",
              fontWeight: 700,
              marginBottom: "10px",
            }}
          >
            Describe your image
          </label>

          <textarea
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            placeholder="Example: a lone futuristic traveler walking through a neon city in the rain..."
            style={{
              width: "100%",
              minHeight: "150px",
              boxSizing: "border-box",
              padding: "16px",
              borderRadius: "12px",
              border: "1px solid #43384f",
              background: "#100d16",
              color: "#ffffff",
              resize: "vertical",
              fontSize: "1rem",
              lineHeight: 1.5,
              outline: "none",
            }}
          />

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "10px",
              marginTop: "10px",
            }}
          >
            <button
              type="button"
              onClick={() => setAllSections(!allOpen)}
              style={{
                padding: "8px 14px",
                borderRadius: "10px",
                border: "1px solid #43384f",
                background: "#17121f",
                color: "#d8b4fe",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              {allOpen ? "Collapse All" : "Expand All"}
            </button>

            <button
              type="button"
              onClick={clearIdea}
              disabled={!idea}
              style={{
                padding: "8px 14px",
                borderRadius: "10px",
                border: "1px solid #43384f",
                background: "#17121f",
                color: idea ? "#c084fc" : "#6b6470",
                fontWeight: 700,
                cursor: idea ? "pointer" : "default",
              }}
            >
              Clear
            </button>
          </div>

          {renderChipSection(
            "model",
            "Model",
            MODEL_OPTIONS,
            model,
            setModel,
            true
          )}

          {renderChipSection(
            "style",
            "Style",
            STYLE_OPTIONS,
            style,
            setStyle
          )}

          {renderChipSection("shot", "Shot", SHOT_OPTIONS, shot, setShot)}

          {renderChipSection(
            "angle",
            "Camera Angle",
            ANGLE_OPTIONS,
            angle,
            setAngle
          )}

          {renderChipSection(
            "composition",
            "Composition",
            COMPOSITION_OPTIONS,
            composition,
            setComposition
          )}

          {renderChipSection(
            "expression",
            "Expression",
            EXPRESSION_OPTIONS,
            expression,
            setExpression,
            false,
            expressionBadge
          )}

          <div
            style={{
              marginTop: "14px",
              background: "rgba(16, 13, 22, 0.72)",
              border: "1px solid #362c42",
              borderRadius: "14px",
              padding: "12px 14px",
              opacity: intensityDisabled ? 0.5 : 1,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "10px",
                fontWeight: 700,
                color: "#ffffff",
              }}
            >
              <span>Expression Intensity</span>
              <span style={{ color: "#c084fc" }}>
                {intensityDisabled
                  ? "Auto (Select an expression)"
                  : `${intensity}/10 — ${intensityTier}`}
              </span>
            </div>

            <input
              type="range"
              min={1}
              max={10}
              step={1}
              value={intensity}
              disabled={intensityDisabled}
              onChange={(e) => setIntensity(Number(e.target.value))}
              style={{
                width: "100%",
                accentColor: "#a855f7",
                cursor: intensityDisabled ? "not-allowed" : "pointer",
              }}
            />

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: "0.85rem",
                color: "#b8b3c2",
                marginTop: "4px",
              }}
            >
              <span>Subtle</span>
              <span>Balanced</span>
              <span>Extreme</span>
            </div>
          </div>

          {renderChipSection(
            "lighting",
            "Lighting",
            LIGHTING_OPTIONS,
            lighting,
            setLighting
          )}

          <button
            type="button"
            onClick={buildPrompt}
            disabled={loading}
            style={{
              width: "100%",
              marginTop: "24px",
              padding: "15px 20px",
              border: "none",
              borderRadius: "12px",
              background:
                "linear-gradient(90deg, #7c3aed 0%, #c026d3 100%)",
              color: "#ffffff",
              fontSize: "1rem",
              fontWeight: 800,
              cursor: "pointer",
            }}
          >
            {loading ? "Building Prompt..." : "Build Prompt"}
          </button>
        </section>

        {prompt && (
          <section
            style={{
              marginTop: "22px",
              background: "#0f0c14",
              border: "1px solid #3a3045",
              borderRadius: "20px",
              padding: "22px",
            }}
          >
            <p
              style={{
                color: "#c084fc",
                fontWeight: 700,
                marginTop: 0,
              }}
            >
              {model} Prompt
            </p>

            <p
              style={{
                lineHeight: 1.7,
                color: "#e7e2ec",
                marginBottom: 0,
              }}
            >
              {prompt}
            </p>

            <button
              type="button"
              onClick={() => navigator.clipboard.writeText(prompt)}
              style={{
                marginTop: "16px",
                padding: "10px 16px",
                border: "1px solid #3a3045",
                borderRadius: "10px",
                background: "#17131d",
                color: "#c084fc",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              Copy Prompt
            </button>
          </section>
        )}
      </div>
    </main>
  );
}
