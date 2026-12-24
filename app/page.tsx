"use client";

import { useEffect, useRef, useState } from "react";
import {
  MODEL_OPTIONS,
  STYLE_OPTIONS,
  SHOT_OPTIONS,
  ANGLE_OPTIONS,
  COMPOSITION_OPTIONS,
  EXPRESSION_OPTIONS,
  LIGHTING_OPTIONS,
} from "../src/lib/prompt-options";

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
type PromptHistoryItem = {
  id: string;
  createdAt: string;
  model: string;
  style: string;
  shot: string;
  angle: string;
  composition: string;
  expression: string;
  intensity: number;
  lighting: string;
  idea: string;
  prompt: string;
};

const HISTORY_STORAGE_KEY = "vps_prompt_history_v1";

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
  const [historyOpen, setHistoryOpen] = useState(true);
  const [savedCurrent, setSavedCurrent] = useState(false);

  const [history, setHistory] = useState<PromptHistoryItem[]>([]);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(HISTORY_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setHistory(parsed);
      }
    } catch {
      // Ignore storage read errors
    }
  }, []);

  function saveToHistory(entry: Omit<PromptHistoryItem, "id" | "createdAt">) {
    const item: PromptHistoryItem = {
      ...entry,
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      createdAt: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setHistory((prev) => {
      const next = [item, ...prev].slice(0, 20);
      try {
        window.localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  }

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
    if (savedIdea) setIdea(savedIdea);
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
      const builtPrompt = data.prompt ?? data.result ?? "";
      if (builtPrompt) {
        setPrompt(builtPrompt);
        setSavedCurrent(false);
      }

      if (!response.ok) {
        throw new Error(data.error || "Unable to build the prompt.");
      }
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
    options: readonly string[],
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
      <div style={{ maxWidth: "760px", margin: "0 auto" }}>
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

          {renderChipSection("model", "Model", MODEL_OPTIONS, model, setModel, true)}
          {renderChipSection("style", "Style", STYLE_OPTIONS, style, setStyle)}
          {renderChipSection("shot", "Shot", SHOT_OPTIONS, shot, setShot)}
          {renderChipSection("angle", "Camera Angle", ANGLE_OPTIONS, angle, setAngle)}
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

          {renderChipSection("lighting", "Lighting", LIGHTING_OPTIONS, lighting, setLighting)}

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
              background: "linear-gradient(90deg, #7c3aed 0%, #c026d3 100%)",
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
            <p style={{ color: "#c084fc", fontWeight: 700, marginTop: 0 }}>
              {model} Prompt
            </p>
            <p style={{ lineHeight: 1.7, color: "#e7e2ec", marginBottom: 0 }}>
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
            <button
              type="button"
              disabled={savedCurrent}
              onClick={() => {
                const trimmed = prompt.trim();
                if (!trimmed) return;
                if (!history.some((item) => item.prompt === trimmed)) {
                  saveToHistory({
                    model,
                    style,
                    shot,
                    angle,
                    composition,
                    expression,
                    intensity,
                    lighting,
                    idea: idea.trim(),
                    prompt: trimmed,
                  });
                }
                setSavedCurrent(true);
              }}
              style={{
                marginLeft: "10px",
                marginTop: "16px",
                padding: "10px 18px",
                borderRadius: "999px",
                border: savedCurrent ? "1px solid #4c1d95" : "1px solid #7c3aed",
                background: savedCurrent ? "#221b30" : "#2e1065",
                color: savedCurrent ? "#c4b5fd" : "#ffffff",
                fontWeight: 700,
                cursor: savedCurrent ? "default" : "pointer",
              }}
            >
              {savedCurrent ? "Saved" : "Save"}
            </button>
          </section>
        )}

        {history.length > 0 && (
          <section
            style={{
              marginTop: "22px",
              background: "#0f0c14",
              border: "1px solid #3a3045",
              borderRadius: "20px",
              padding: "22px",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "14px",
              }}
            >
              <button
                type="button"
                onClick={() => setHistoryOpen((prev) => !prev)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  background: "transparent",
                  border: "none",
                  color: "#c084fc",
                  fontWeight: 700,
                  padding: 0,
                  cursor: "pointer",
                  fontSize: "1rem",
                }}
              >
                <span>{historyOpen ? "▾" : "▸"}</span>
                <span>Recent Prompts ({history.length})</span>
              </button>

              {historyOpen && (
                <button
                  type="button"
                  onClick={() => {
                    setHistory([]);
                    window.localStorage.removeItem(HISTORY_STORAGE_KEY);
                  }}
                  style={{
                    background: "transparent",
                    border: "1px solid #3a3045",
                    borderRadius: "8px",
                    color: "#cbd5e1",
                    padding: "6px 10px",
                    cursor: "pointer",
                    fontSize: "0.8rem",
                  }}
                >
                  Clear
                </button>
              )}
            </div>

            {historyOpen && (
              <div style={{ display: "grid", gap: "12px" }}>
                {history.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      background: "#161221",
                      border: "1px solid #2b2338",
                      borderRadius: "14px",
                      padding: "14px",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        gap: "8px",
                        color: "#a1a1aa",
                        fontSize: "0.8rem",
                        marginBottom: "6px",
                      }}
                    >
                      <span>
                        {item.style} · {item.expression} ({item.intensity}/10) ·{" "}
                        {item.lighting}
                      </span>
                      <span>{item.createdAt}</span>
                    </div>
                    <p
                      style={{
                        color: "#e7e2ec",
                        lineHeight: 1.5,
                        margin: 0,
                        fontSize: "0.9rem",
                      }}
                    >
                      {item.prompt}
                    </p>
                    <div style={{ display: "flex", gap: "8px", marginTop: "10px" }}>
                      <button
                        type="button"
                        onClick={() => navigator.clipboard?.writeText(item.prompt)}
                        style={{
                          background: "#221b30",
                          border: "1px solid #3a3045",
                          borderRadius: "8px",
                          color: "#ffffff",
                          padding: "6px 12px",
                          cursor: "pointer",
                          fontSize: "0.8rem",
                        }}
                      >
                        Copy
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setModel(item.model);
                          setStyle(item.style);
                          setShot(item.shot);
                          setAngle(item.angle);
                          setComposition(item.composition);
                          setExpression(item.expression);
                          setIntensity(item.intensity);
                          setLighting(item.lighting);
                          setIdea(item.idea);
                        }}
                        style={{
                          background: "#221b30",
                          border: "1px solid #3a3045",
                          borderRadius: "8px",
                          color: "#ffffff",
                          padding: "6px 12px",
                          cursor: "pointer",
                          fontSize: "0.8rem",
                        }}
                      >
                        Restore Settings
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}
      </div>
    </main>
  );
}
