import React, { useState } from "react";

const InterviewModes = ({ onModeSelect }) => {
  const [selectedMode, setSelectedMode] = useState("general");

  const modes = [
    {
      id: "general",
      name: "General Technical",
      icon: "💻",
      description: "Balanced mix of technical and behavioral questions",
      color: "#6366f1",
      focus: ["DSA", "API Design", "Problem Solving"],
    },
    {
      id: "google",
      name: "Google Interview Mode",
      icon: "🔵",
      description: "Google-style questions focusing on optimization and scalability",
      color: "#4285f4",
      focus: ["Algorithm Optimization", "System Design", "Coding Excellence"],
    },
    {
      id: "amazon",
      name: "Amazon Leadership Round",
      icon: "🟠",
      description: "Leadership principles and behavioral questions",
      color: "#ff9900",
      focus: ["Leadership Principles", "Teamwork", "Customer Obsession"],
    },
    {
      id: "dsa",
      name: "DSA-Heavy Round",
      icon: "🧮",
      description: "Intensive data structures and algorithms practice",
      color: "#10b981",
      focus: ["Arrays", "Trees", "Graphs", "Dynamic Programming"],
    },
    {
      id: "systemdesign",
      name: "System Design Round",
      icon: "🏗️",
      description: "Scalable system design and architecture questions",
      color: "#f59e0b",
      focus: ["Scalability", "Database Design", "Microservices"],
    },
    {
      id: "startup",
      name: "Startup Rapid-Fire",
      icon: "🚀",
      description: "Quick-fire questions to test flexibility and adaptability",
      color: "#ef4444",
      focus: ["Adaptability", "Quick Thinking", "Practical Solutions"],
    },
    {
      id: "tcs",
      name: "TCS HR Round",
      icon: "👥",
      description: "HR-focused behavioral and soft skill questions",
      color: "#8b5cf6",
      focus: ["Communication", "Soft Skills", "Company Fit"],
    },
  ];

  const handleModeSelect = (modeId) => {
    setSelectedMode(modeId);
    onModeSelect(modeId);
  };

  return (
    <div
      style={{
        padding: "24px",
        background: "linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(16, 185, 129, 0.1) 100%)",
        borderRadius: "12px",
        border: "1px solid rgba(139, 92, 246, 0.3)",
        marginBottom: "24px",
      }}
    >
      <h3 style={{ fontSize: "1.3rem", marginBottom: "8px", fontWeight: "700", color: "#f1f5f9" }}>
        🎯 Select Interview Mode
      </h3>
      <p style={{ color: "#cbd5e1", marginBottom: "20px" }}>
        Choose a specific interview type to get targeted practice
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "12px",
        }}
      >
        {modes.map((mode) => (
          <div
            key={mode.id}
            onClick={() => handleModeSelect(mode.id)}
            style={{
              padding: "16px",
              background: selectedMode === mode.id ? `${mode.color}20` : "rgba(255,255,255,0.05)",
              border: selectedMode === mode.id ? `2px solid ${mode.color}` : "1px solid rgba(255,255,255,0.1)",
              borderRadius: "8px",
              cursor: "pointer",
              transition: "all 0.3s ease",
              transform: selectedMode === mode.id ? "scale(1.02)" : "scale(1)",
            }}
            onMouseEnter={(e) => {
              if (selectedMode !== mode.id) {
                e.currentTarget.style.background = "rgba(255,255,255,0.08)";
              }
            }}
            onMouseLeave={(e) => {
              if (selectedMode !== mode.id) {
                e.currentTarget.style.background = "rgba(255,255,255,0.05)";
              }
            }}
          >
            <div style={{ fontSize: "2rem", marginBottom: "8px" }}>{mode.icon}</div>
            <div style={{ fontSize: "1.1rem", fontWeight: "700", color: "#f1f5f9", marginBottom: "4px" }}>
              {mode.name}
              {selectedMode === mode.id && " ✓"}
            </div>
            <p style={{ fontSize: "0.85rem", color: "#cbd5e1", marginBottom: "8px", lineHeight: "1.4" }}>
              {mode.description}
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "4px" }}>
              {mode.focus.map((focus) => (
                <span
                  key={focus}
                  style={{
                    background: `${mode.color}30`,
                    color: mode.color,
                    padding: "2px 6px",
                    borderRadius: "3px",
                    fontSize: "0.7rem",
                    fontWeight: "600",
                  }}
                >
                  {focus}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div
        style={{
          marginTop: "20px",
          padding: "16px",
          background: "rgba(16, 185, 129, 0.1)",
          border: "1px solid rgba(16, 185, 129, 0.3)",
          borderRadius: "8px",
          color: "#d1fae5",
        }}
      >
        <strong>Selected Mode:</strong> {modes.find((m) => m.id === selectedMode)?.name}
        <p style={{ fontSize: "0.9rem", marginTop: "8px", color: "#cbd5e1" }}>
          Your questions will be tailored to match this interview type's focus areas.
        </p>
      </div>
    </div>
  );
};

export default InterviewModes;
