import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@clerk/clerk-react";

const History = () => {
  const { signOut } = useAuth();
  const navigate = useNavigate();
  const [filterDifficulty, setFilterDifficulty] = useState("all");

  // Mock data for interview history
  const allInterviews = [
    { id: 1, company: "Google", score: 82, date: "May 16, 2026", difficulty: "Medium", duration: "15 min", feedback: "Great explanation of algorithms" },
    { id: 2, company: "Amazon", score: 75, date: "May 15, 2026", difficulty: "Hard", duration: "18 min", feedback: "Good problem-solving, needs better optimization" },
    { id: 3, company: "Microsoft", score: 88, date: "May 14, 2026", difficulty: "Medium", duration: "16 min", feedback: "Excellent system design thinking" },
    { id: 4, company: "Meta", score: 72, date: "May 13, 2026", difficulty: "Hard", duration: "17 min", feedback: "Work on edge cases and constraints" },
    { id: 5, company: "Apple", score: 85, date: "May 12, 2026", difficulty: "Medium", duration: "15 min", feedback: "Strong fundamentals demonstrated" },
    { id: 6, company: "Google", score: 78, date: "May 11, 2026", difficulty: "Easy", duration: "12 min", feedback: "Good start, practice harder problems" },
    { id: 7, company: "Netflix", score: 90, date: "May 10, 2026", difficulty: "Hard", duration: "19 min", feedback: "Outstanding! Ready for final round" },
    { id: 8, company: "Twitter", score: 68, date: "May 9, 2026", difficulty: "Hard", duration: "16 min", feedback: "Struggling with scalability concepts" },
  ];

  const filteredInterviews = filterDifficulty === "all"
    ? allInterviews
    : allInterviews.filter(i => i.difficulty === filterDifficulty);

  const getScoreColor = (score) => {
    if (score >= 80) return "#22c55e";
    if (score >= 70) return "#eab308";
    return "#ef4444";
  };

  const getDifficultyColor = (difficulty) => {
    if (difficulty === "Easy") return "#22c55e";
    if (difficulty === "Medium") return "#f59e0b";
    return "#ef4444";
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0f172a 0%, #1a0e3a 50%, #020617 100%)",
        color: "#e2e8f0",
        fontFamily: "Inter, sans-serif",
      }}
    >
      {/* Navbar */}
      <nav
        style={{
          background: "rgba(255, 255, 255, 0.03)",
          borderBottom: "1px solid rgba(255, 255, 255, 0.06)",
          backdropFilter: "blur(10px)",
          padding: "16px 24px",
          position: "sticky",
          top: 0,
          zIndex: 10,
        }}
      >
        <div
          style={{
            maxWidth: "1400px",
            margin: "0 auto",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <h1
            onClick={() => navigate("/")}
            style={{
              fontSize: "1.5rem",
              fontWeight: "700",
              cursor: "pointer",
              background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              margin: 0,
            }}
          >
            AI Interview Master
          </h1>

          <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
            <button
              onClick={() => navigate("/dashboard")}
              style={{
                padding: "8px 16px",
                background: "rgba(255, 255, 255, 0.05)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                borderRadius: "8px",
                color: "#e2e8f0",
                cursor: "pointer",
                transition: "all 0.3s ease",
              }}
            >
              📊 Dashboard
            </button>
            <button
              onClick={() => signOut(() => navigate("/"))}
              style={{
                padding: "8px 16px",
                background: "rgba(239, 68, 68, 0.2)",
                border: "1px solid rgba(239, 68, 68, 0.3)",
                borderRadius: "8px",
                color: "#fca5a5",
                cursor: "pointer",
                transition: "all 0.3s ease",
              }}
            >
              🚪 Sign Out
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "40px 24px" }}>
        {/* Header */}
        <div style={{ marginBottom: "40px" }}>
          <h2 style={{ fontSize: "2rem", fontWeight: "700", margin: 0, marginBottom: "8px" }}>
            📜 Interview History
          </h2>
          <p style={{ color: "#94a3b8", margin: 0 }}>
            Track all your past interviews and review your progress
          </p>
        </div>

        {/* Filter Section */}
        <div
          style={{
            display: "flex",
            gap: "12px",
            marginBottom: "32px",
            flexWrap: "wrap",
          }}
        >
          {["all", "Easy", "Medium", "Hard"].map((diff) => (
            <button
              key={diff}
              onClick={() => setFilterDifficulty(diff)}
              style={{
                padding: "10px 20px",
                background: filterDifficulty === diff ? "#6366f1" : "rgba(255, 255, 255, 0.05)",
                border: filterDifficulty === diff ? "1px solid #6366f1" : "1px solid rgba(255, 255, 255, 0.1)",
                borderRadius: "8px",
                color: "#e2e8f0",
                cursor: "pointer",
                transition: "all 0.3s ease",
                fontWeight: filterDifficulty === diff ? "600" : "500",
              }}
              onMouseEnter={(e) => {
                if (filterDifficulty !== diff) {
                  e.target.style.background = "rgba(255, 255, 255, 0.08)";
                }
              }}
              onMouseLeave={(e) => {
                if (filterDifficulty !== diff) {
                  e.target.style.background = "rgba(255, 255, 255, 0.05)";
                }
              }}
            >
              {diff === "all" ? "All Difficulties" : diff}
            </button>
          ))}
        </div>

        {/* Interview List */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {filteredInterviews.map((interview) => (
            <div
              key={interview.id}
              style={{
                background: "rgba(255, 255, 255, 0.05)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                borderRadius: "12px",
                padding: "24px",
                transition: "all 0.3s ease",
                cursor: "pointer",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(255, 255, 255, 0.08)";
                e.currentTarget.style.transform = "translateX(4px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(255, 255, 255, 0.05)";
                e.currentTarget.style.transform = "translateX(0)";
              }}
            >
              <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: "24px", alignItems: "start" }}>
                {/* Left Section */}
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "12px" }}>
                    <h3 style={{ margin: 0, fontSize: "1.3rem", fontWeight: "700" }}>
                      {interview.company}
                    </h3>
                    <span
                      style={{
                        padding: "4px 12px",
                        background: getDifficultyColor(interview.difficulty) + "20",
                        border: `1px solid ${getDifficultyColor(interview.difficulty)}40`,
                        borderRadius: "6px",
                        color: getDifficultyColor(interview.difficulty),
                        fontSize: "0.85rem",
                        fontWeight: "600",
                      }}
                    >
                      {interview.difficulty}
                    </span>
                  </div>

                  <p style={{ color: "#94a3b8", margin: "0 0 8px 0", fontSize: "0.95rem" }}>
                    📅 {interview.date} • ⏱️ {interview.duration}
                  </p>

                  <p style={{ color: "#cbd5e1", margin: "0", fontSize: "0.95rem" }}>
                    💡 {interview.feedback}
                  </p>
                </div>

                {/* Right Section */}
                <div style={{ textAlign: "right" }}>
                  <div
                    style={{
                      fontSize: "2.5rem",
                      fontWeight: "700",
                      color: getScoreColor(interview.score),
                      marginBottom: "16px",
                    }}
                  >
                    {interview.score}%
                  </div>
                  <button
                    onClick={() => navigate(`/report-detail/${interview.id}`)}
                    style={{
                      padding: "10px 20px",
                      background: "#6366f1",
                      border: "none",
                      borderRadius: "8px",
                      color: "white",
                      cursor: "pointer",
                      fontWeight: "600",
                      transition: "all 0.3s ease",
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.background = "#8b5cf6";
                      e.target.style.transform = "scale(1.05)";
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.background = "#6366f1";
                      e.target.style.transform = "scale(1)";
                    }}
                  >
                    View Report
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredInterviews.length === 0 && (
          <div
            style={{
              textAlign: "center",
              padding: "60px 24px",
              background: "rgba(255, 255, 255, 0.03)",
              borderRadius: "12px",
              border: "1px solid rgba(255, 255, 255, 0.06)",
            }}
          >
            <div style={{ fontSize: "3rem", marginBottom: "16px" }}>📭</div>
            <p style={{ color: "#94a3b8", fontSize: "1.1rem" }}>No interviews found</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default History;
