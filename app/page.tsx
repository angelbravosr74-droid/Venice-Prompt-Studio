"use client";

import { useEffect, useRef, useState } from "react";

export default function Home() {
  const [idea, setIdea] = useState("");
  const [model, setModel] = useState("Chroma");
  const [style, setStyle] = useState("Auto");
  const [lighting, setLighting] = useState("Auto");
  const [composition, setComposition] = useState("Auto");
  const [shot, setShot] = useState("Auto");
  const [angle, setAngle] = useState("Auto");
  const [expression, setExpression] = useState("Auto");
  const [intensity, setIntensity] = useState(5);
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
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
              justifyContent: "flex-end",
              marginTop: "10px",
            }}
          >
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

          <div style={{ marginTop: "22px" }}>
            <p
              style={{
                fontWeight: 700,
                marginBottom: "10px",
              }}
            >
              Model
            </p>

            <div
              style={{
                display: "flex",
                gap: "10px",
                flexWrap: "wrap",
              }}
            >
              {["Chroma", "Grok Imagine 2.0"].map((name) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => setModel(name)}
                  style={{
                    padding: "12px 18px",
                    borderRadius: "999px",
                    border:
                      model === name
                        ? "1px solid #c084fc"
                        : "1px solid #43384f",
                    background: model === name ? "#7e22ce" : "#17121f",
                    color: "#ffffff",
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  {name}
                </button>
              ))}
            </div>
          </div>

          <div style={{ marginTop: "22px" }}>
            <p
              style={{
                fontWeight: 700,
                marginBottom: "10px",
              }}
            >
              Style
            </p>

            <div
              style={{
                display: "flex",
                gap: "10px",
                flexWrap: "wrap",
              }}
            >
              {[
                "Auto",
                "Photoreal",
                "Cinematic",
                "Editorial",
                "Concept Art",
                "Anime",
                "Fantasy",
                "Semi-realistic 3D",
                "Arcane",
                "Pixar-Disney Hybrid",
                "Semi-realistic Caricature",
                "Painterly 3D Caricature",
                "Pop-Fantasy Illustration",
                "Hyper-Realistic Fantasy Glamour",
              ].map((name) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => setStyle(name)}
                  style={{
                    padding: "10px 16px",
                    borderRadius: "999px",
                    border:
                      style === name
                        ? "1px solid #c084fc"
                        : "1px solid #43384f",
                    background: style === name ? "#7e22ce" : "#17121f",
                    color: "#ffffff",
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  {name}
                </button>
              ))}
            </div>
          </div>

          <div style={{ marginTop: "22px" }}>
            <p
              style={{
                fontWeight: 700,
                marginBottom: "10px",
              }}
            >
              Lighting
            </p>

            <div
              style={{
                display: "flex",
                gap: "10px",
                flexWrap: "wrap",
              }}
            >
              {[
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
              ].map((name) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => setLighting(name)}
                  style={{
                    padding: "10px 16px",
                    borderRadius: "999px",
                    border:
                      lighting === name
                        ? "1px solid #c084fc"
                        : "1px solid #43384f",
                    background: lighting === name ? "#7e22ce" : "#17121f",
                    color: "#ffffff",
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  {name}
                </button>
              ))}
            </div>
          </div>

          <div style={{ marginTop: "22px" }}>
            <p
              style={{
                fontWeight: 700,
                marginBottom: "10px",
              }}
            >
              Composition
            </p>

            <div
              style={{
                display: "flex",
                gap: "10px",
                flexWrap: "wrap",
              }}
            >
              {[
                "Auto",
                "Centered",
                "Rule of Thirds",
                "Symmetrical",
                "Layered Depth",
                "Leading Lines",
                "Dynamic",
              ].map((name) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => setComposition(name)}
                  style={{
                    padding: "10px 16px",
                    borderRadius: "999px",
                    border:
                      composition === name
                        ? "1px solid #c084fc"
                        : "1px solid #43384f",
                    background:
                      composition === name ? "#7e22ce" : "#17121f",
                    color: "#ffffff",
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  {name}
                </button>
              ))}
            </div>
          </div>

          <div style={{ marginTop: "24px" }}>
            <div
              style={{
                marginBottom: "10px",
                fontWeight: 700,
                color: "#ffffff",
              }}
            >
              Shot
            </div>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "10px",
              }}
            >
              {[
                "Auto",
                "Extreme Close-Up",
                "Close-Up",
                "Medium Shot",
                "Full Shot",
                "Wide Shot",
                "Extreme Wide Shot",
              ].map((name) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => setShot(name)}
                  style={{
                    padding: "10px 16px",
                    borderRadius: "999px",
                    border:
                      shot === name
                        ? "1px solid #c084fc"
                        : "1px solid #43384f",
                    background: shot === name ? "#7e22ce" : "#17121f",
                    color: "#ffffff",
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  {name}
                </button>
              ))}
            </div>
          </div>

          <div style={{ marginTop: "24px" }}>
            <div
              style={{
                marginBottom: "10px",
                fontWeight: 700,
                color: "#ffffff",
              }}
            >
              Camera Angle
            </div>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "10px",
              }}
            >
              {[
                "Auto",
                "Eye Level",
                "Low Angle",
                "High Angle",
                "Overhead",
                "Dutch Angle",
                "Ground Level",
              ].map((name) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => setAngle(name)}
                  style={{
                    padding: "10px 16px",
                    borderRadius: "999px",
                    border:
                      angle === name
                        ? "1px solid #c084fc"
                        : "1px solid #43384f",
                    background: angle === name ? "#7e22ce" : "#17121f",
                    color: "#ffffff",
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  {name}
                </button>
              ))}
            </div>
          </div>

          <div style={{ marginTop: "24px" }}>
            <div
              style={{
                marginBottom: "10px",
                fontWeight: 700,
                color: "#ffffff",
              }}
            >
              Expression
            </div>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "10px",
              }}
            >
              {[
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
              ].map((name) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => setExpression(name)}
                  style={{
                    padding: "10px 16px",
                    borderRadius: "999px",
                    border:
                      expression === name
                        ? "1px solid #c084fc"
                        : "1px solid #43384f",
                    background: expression === name ? "#7e22ce" : "#17121f",
                    color: "#ffffff",
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  {name}
                </button>
              ))}
            </div>
          </div>

          <div
            style={{
              marginTop: "24px",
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
