import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Setup = () => {
  const navigate = useNavigate();
  const [selectedCompany, setSelectedCompany] = useState("Google");
  const [selectedDifficulty, setSelectedDifficulty] = useState("medium");
  const [useVoice, setUseVoice] = useState(false);

  const companies = [
    {
      name: "Google",
      description: "Focus on DSA, algorithms, and system design",
      icon: "🔍",
      color: "#4285f4"
    },
    {
      name: "Amazon",
      description: "Leadership principles and real-world scenarios",
      icon: "📦",
      color: "#ff9900"
    },
    {
      name: "Microsoft",
      description: "Clarity, fundamentals, and problem-solving",
      icon: "🪟",
      color: "#00bcf2"
    },
    {
      name: "Meta",
      description: "Speed, coding, and practical problem-solving",
      icon: "📘",
      color: "#1877f2"
    },
    {
      name: "Apple",
      description: "System thinking and clean design",
      icon: "🍎",
      color: "#000000"
    }
  ];

  const difficulties = [
    {
      level: "easy",
      description: "Basic concepts and fundamental questions",
      icon: "🟢",
      color: "#10b981"
    },
    {
      level: "medium",
      description: "Intermediate DSA and logic-based questions",
      icon: "🟡",
      color: "#f59e0b"
    },
    {
      level: "hard",
      description: "Advanced DSA and system design questions",
      icon: "🔴",
      color: "#ef4444"
    }
  ];

  const handleStartInterview = () => {
    // Store setup preferences in localStorage or pass via state
    const setupData = {
      company: selectedCompany,
      difficulty: selectedDifficulty,
      useVoice: useVoice
    };

    localStorage.setItem('interviewSetup', JSON.stringify(setupData));
    navigate("/interview");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0f172a 0%, #1a0e3a 50%, #020617 100%)",
        color: "#e2e8f0",
        fontFamily: "Inter, sans-serif",
        padding: "40px 24px",
      }}
    >
      <div style={{ maxWidth: "800px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "60px" }}>
          <button
            onClick={() => navigate("/")}
            style={{
              position: "absolute",
              top: "20px",
              left: "20px",
              background: "rgba(255,255,255,0.1)",
              border: "1px solid rgba(255,255,255,0.2)",
              borderRadius: "8px",
              color: "#e2e8f0",
              padding: "8px 12px",
              cursor: "pointer",
              fontSize: "14px",
              transition: "all 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.target.style.background = "rgba(255,255,255,0.2)";
            }}
            onMouseLeave={(e) => {
              e.target.style.background = "rgba(255,255,255,0.1)";
            }}
          >
            ← Back
          </button>

          <h1
            style={{
              fontSize: "3rem",
              fontWeight: "800",
              marginBottom: "16px",
              background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Setup Your Interview
          </h1>
          <p style={{ color: "#94a3b8", fontSize: "1.2rem" }}>
            Choose your preferences to start a personalized interview experience
          </p>
        </div>

        {/* Company Selection */}
        <div style={{ marginBottom: "60px" }}>
          <h2 style={{ fontSize: "1.8rem", fontWeight: "600", marginBottom: "24px", color: "#f1f5f9" }}>
            Select Company
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "16px",
            }}
          >
            {companies.map((company) => (
              <div
                key={company.name}
                onClick={() => setSelectedCompany(company.name)}
                style={{
                  background: selectedCompany === company.name
                    ? "rgba(99, 102, 241, 0.2)"
                    : "rgba(255, 255, 255, 0.05)",
                  border: selectedCompany === company.name
                    ? "2px solid #6366f1"
                    : "1px solid rgba(255, 255, 255, 0.1)",
                  borderRadius: "12px",
                  padding: "24px",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  textAlign: "center",
                }}
                onMouseEnter={(e) => {
                  if (selectedCompany !== company.name) {
                    e.target.style.background = "rgba(255, 255, 255, 0.08)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (selectedCompany !== company.name) {
                    e.target.style.background = "rgba(255, 255, 255, 0.05)";
                  }
                }}
              >
                <div style={{ fontSize: "2.5rem", marginBottom: "12px" }}>
                  {company.icon}
                </div>
                <h3 style={{ fontSize: "1.2rem", fontWeight: "600", marginBottom: "8px", color: "#f1f5f9" }}>
                  {company.name}
                </h3>
                <p style={{ color: "#94a3b8", fontSize: "0.9rem", lineHeight: "1.4" }}>
                  {company.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Difficulty Selection */}
        <div style={{ marginBottom: "60px" }}>
          <h2 style={{ fontSize: "1.8rem", fontWeight: "600", marginBottom: "24px", color: "#f1f5f9" }}>
            Select Difficulty
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "16px",
            }}
          >
            {difficulties.map((diff) => (
              <div
                key={diff.level}
                onClick={() => setSelectedDifficulty(diff.level)}
                style={{
                  background: selectedDifficulty === diff.level
                    ? "rgba(99, 102, 241, 0.2)"
                    : "rgba(255, 255, 255, 0.05)",
                  border: selectedDifficulty === diff.level
                    ? "2px solid #6366f1"
                    : "1px solid rgba(255, 255, 255, 0.1)",
                  borderRadius: "12px",
                  padding: "24px",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  textAlign: "center",
                }}
                onMouseEnter={(e) => {
                  if (selectedDifficulty !== diff.level) {
                    e.target.style.background = "rgba(255, 255, 255, 0.08)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (selectedDifficulty !== diff.level) {
                    e.target.style.background = "rgba(255, 255, 255, 0.05)";
                  }
                }}
              >
                <div style={{ fontSize: "2.5rem", marginBottom: "12px" }}>
                  {diff.icon}
                </div>
                <h3 style={{
                  fontSize: "1.2rem",
                  fontWeight: "600",
                  marginBottom: "8px",
                  color: "#f1f5f9",
                  textTransform: "capitalize"
                }}>
                  {diff.level}
                </h3>
                <p style={{ color: "#94a3b8", fontSize: "0.9rem", lineHeight: "1.4" }}>
                  {diff.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Voice Option */}
        <div style={{ marginBottom: "60px" }}>
          <h2 style={{ fontSize: "1.8rem", fontWeight: "600", marginBottom: "24px", color: "#f1f5f9" }}>
            Interview Mode
          </h2>
          <div
            style={{
              background: "rgba(255, 255, 255, 0.05)",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              borderRadius: "12px",
              padding: "24px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <input
                type="checkbox"
                id="voice-mode"
                checked={useVoice}
                onChange={(e) => setUseVoice(e.target.checked)}
                style={{
                  width: "20px",
                  height: "20px",
                  accentColor: "#6366f1",
                }}
              />
              <label htmlFor="voice-mode" style={{ cursor: "pointer", flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <span style={{ fontSize: "1.5rem" }}>🎤</span>
                  <div>
                    <h3 style={{ fontSize: "1.1rem", fontWeight: "600", color: "#f1f5f9", marginBottom: "4px" }}>
                      Enable Voice Mode
                    </h3>
                    <p style={{ color: "#94a3b8", fontSize: "0.9rem" }}>
                      Speak your answers instead of typing (requires microphone access)
                    </p>
                  </div>
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* Start Button */}
        <div style={{ textAlign: "center" }}>
          <button
            onClick={handleStartInterview}
            style={{
              padding: "20px 40px",
              fontSize: "1.3rem",
              fontWeight: "700",
              background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
              color: "white",
              border: "none",
              borderRadius: "14px",
              cursor: "pointer",
              boxShadow: "0 8px 24px rgba(99, 102, 241, 0.3)",
              transition: "all 0.3s ease",
              letterSpacing: "0.5px",
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = "translateY(-3px)";
              e.target.style.boxShadow = "0 12px 32px rgba(99, 102, 241, 0.4)";
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = "translateY(0)";
              e.target.style.boxShadow = "0 8px 24px rgba(99, 102, 241, 0.3)";
            }}
          >
            🚀 Start Interview
          </button>

          <p style={{ color: "#64748b", marginTop: "16px", fontSize: "0.9rem" }}>
            Ready to begin? Your interview will start immediately.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Setup;