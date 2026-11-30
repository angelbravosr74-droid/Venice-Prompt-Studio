export default function Home() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#0a0a0a",
        color: "white",
        padding: "40px",
        fontFamily: "sans-serif",
      }}
    >
      <h1
        style={{
          fontSize: "3rem",
          fontWeight: "bold",
          marginBottom: "10px",
        }}
      >
        Venice Prompt Studio
      </h1>

      <p
        style={{
          color: "#aaa",
          marginBottom: "30px",
        }}
      >
        Turn simple ideas into cinematic image prompts.
      </p>

      <textarea
        placeholder="Describe your image idea..."
        style={{
          width: "100%",
          maxWidth: "700px",
          height: "150px",
          padding: "15px",
          color: "white",
          background: "#1a1a1a",
          border: "1px solid #333",
          borderRadius: "8px",
        }}
      />

      <br />
      <br />

      <button
        style={{
          padding: "12px 24px",
          background: "#2563eb",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        Enhance Prompt
      </button>
    </main>
  );
}
