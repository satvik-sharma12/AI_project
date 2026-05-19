import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const Report = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [reportData, setReportData] = useState(null);

  useEffect(() => {
    // Get report data from navigation state or localStorage
    const data = location.state?.reportData;
    if (data) {
      setReportData(data);
    } else {
      // Fallback: redirect to home if no report data
      navigate("/");
    }
  }, [location.state, navigate]);

  if (!reportData) {
    return (
      <div
        style={{
          minHeight: "100vh",
          background: "linear-gradient(135deg, #0f172a 0%, #1a0e3a 50%, #020617 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#e2e8f0",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: "2rem", marginBottom: "16px" }}>📊</div>
          <div>Loading your report...</div>
        </div>
      </div>
    );
  }

  const getScoreColor = (percentage) => {
    if (percentage >= 80) return "#10b981";
    if (percentage >= 60) return "#f59e0b";
    return "#ef4444";
  };

  const getPerformanceLevel = (percentage) => {
    if (percentage >= 80) return "Excellent";
    if (percentage >= 60) return "Good";
    if (percentage >= 40) return "Needs Improvement";
    return "Keep Practicing";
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
            ← Home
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
            Interview Report
          </h1>
          <p style={{ color: "#94a3b8", fontSize: "1.2rem" }}>
            Your comprehensive performance analysis
          </p>
        </div>

        {/* Score Overview */}
        <div
          style={{
            background: "rgba(255, 255, 255, 0.05)",
            border: "1px solid rgba(255, 255, 255, 0.1)",
            borderRadius: "16px",
            padding: "40px",
            textAlign: "center",
            marginBottom: "40px",
            backdropFilter: "blur(10px)",
          }}
        >
          <div style={{ marginBottom: "24px" }}>
            <div
              style={{
                width: "120px",
                height: "120px",
                borderRadius: "50%",
                border: `8px solid ${getScoreColor(reportData.scorePercentage)}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 16px",
                fontSize: "2rem",
                fontWeight: "800",
                color: getScoreColor(reportData.scorePercentage),
              }}
            >
              {reportData.scorePercentage}%
            </div>
            <h2
              style={{
                fontSize: "1.8rem",
                fontWeight: "700",
                color: "#f1f5f9",
                marginBottom: "8px",
              }}
            >
              {getPerformanceLevel(reportData.scorePercentage)}
            </h2>
            <p style={{ color: "#94a3b8", fontSize: "1rem" }}>
              Overall Performance Rating
            </p>
          </div>
        </div>

        {/* Detailed Analysis */}
        <div style={{ display: "grid", gap: "32px", gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))" }}>

          {/* Strengths */}
          {reportData.strengths && reportData.strengths.length > 0 && (
            <div
              style={{
                background: "rgba(16, 185, 129, 0.1)",
                border: "1px solid rgba(16, 185, 129, 0.3)",
                borderRadius: "16px",
                padding: "32px",
                backdropFilter: "blur(10px)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
                <span style={{ fontSize: "1.5rem" }}>✅</span>
                <h3 style={{ fontSize: "1.4rem", fontWeight: "600", color: "#10b981" }}>
                  Strengths
                </h3>
              </div>
              <ul style={{ listStyle: "none", padding: 0 }}>
                {reportData.strengths.map((strength, index) => (
                  <li
                    key={index}
                    style={{
                      color: "#e2e8f0",
                      marginBottom: "12px",
                      paddingLeft: "20px",
                      position: "relative",
                      lineHeight: "1.5",
                    }}
                  >
                    <span style={{ position: "absolute", left: 0, color: "#10b981" }}>•</span>
                    {strength}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Weaknesses */}
          {reportData.weaknesses && reportData.weaknesses.length > 0 && (
            <div
              style={{
                background: "rgba(239, 68, 68, 0.1)",
                border: "1px solid rgba(239, 68, 68, 0.3)",
                borderRadius: "16px",
                padding: "32px",
                backdropFilter: "blur(10px)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
                <span style={{ fontSize: "1.5rem" }}>⚠️</span>
                <h3 style={{ fontSize: "1.4rem", fontWeight: "600", color: "#ef4444" }}>
                  Areas to Improve
                </h3>
              </div>
              <ul style={{ listStyle: "none", padding: 0 }}>
                {reportData.weaknesses.map((weakness, index) => (
                  <li
                    key={index}
                    style={{
                      color: "#e2e8f0",
                      marginBottom: "12px",
                      paddingLeft: "20px",
                      position: "relative",
                      lineHeight: "1.5",
                    }}
                  >
                    <span style={{ position: "absolute", left: 0, color: "#ef4444" }}>•</span>
                    {weakness}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Study Recommendations */}
        {reportData.suggestedTopics && reportData.suggestedTopics.length > 0 && (
          <div
            style={{
              background: "rgba(99, 102, 241, 0.1)",
              border: "1px solid rgba(99, 102, 241, 0.3)",
              borderRadius: "16px",
              padding: "32px",
              marginTop: "32px",
              backdropFilter: "blur(10px)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
              <span style={{ fontSize: "1.5rem" }}>📚</span>
              <h3 style={{ fontSize: "1.4rem", fontWeight: "600", color: "#6366f1" }}>
                Recommended Study Topics
              </h3>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
              {reportData.suggestedTopics.map((topic, index) => (
                <span
                  key={index}
                  style={{
                    background: "rgba(99, 102, 241, 0.2)",
                    color: "#c7d2fe",
                    padding: "8px 16px",
                    borderRadius: "20px",
                    fontSize: "0.9rem",
                    fontWeight: "500",
                  }}
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Next Steps */}
        {reportData.nextSteps && (
          <div
            style={{
              background: "rgba(245, 158, 11, 0.1)",
              border: "1px solid rgba(245, 158, 11, 0.3)",
              borderRadius: "16px",
              padding: "32px",
              marginTop: "32px",
              backdropFilter: "blur(10px)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
              <span style={{ fontSize: "1.5rem" }}>🎯</span>
              <h3 style={{ fontSize: "1.4rem", fontWeight: "600", color: "#f59e0b" }}>
                Next Steps
              </h3>
            </div>
            <p style={{ color: "#e2e8f0", lineHeight: "1.6", fontSize: "1rem" }}>
              {reportData.nextSteps}
            </p>
          </div>
        )}

        {/* Action Buttons */}
        <div style={{ textAlign: "center", marginTop: "60px", display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
          <button
            onClick={() => navigate("/setup")}
            style={{
              padding: "16px 32px",
              fontSize: "1.1rem",
              fontWeight: "600",
              background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
              color: "white",
              border: "none",
              borderRadius: "10px",
              cursor: "pointer",
              boxShadow: "0 6px 20px rgba(99, 102, 241, 0.3)",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = "translateY(-2px)";
              e.target.style.boxShadow = "0 8px 24px rgba(99, 102, 241, 0.4)";
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = "translateY(0)";
              e.target.style.boxShadow = "0 6px 20px rgba(99, 102, 241, 0.3)";
            }}
          >
            Practice Again
          </button>

          <button
            onClick={() => navigate("/")}
            style={{
              padding: "16px 32px",
              fontSize: "1.1rem",
              fontWeight: "600",
              background: "rgba(255, 255, 255, 0.1)",
              color: "#e2e8f0",
              border: "1px solid rgba(255, 255, 255, 0.2)",
              borderRadius: "10px",
              cursor: "pointer",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.target.style.background = "rgba(255, 255, 255, 0.15)";
            }}
            onMouseLeave={(e) => {
              e.target.style.background = "rgba(255, 255, 255, 0.1)";
            }}
          >
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default Report;