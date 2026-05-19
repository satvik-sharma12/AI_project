import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useUser, useAuth } from "@clerk/clerk-react";
import Analytics from "../components/Analytics.js";

const AnalyticsDashboard = () => {
  const { user } = useUser();
  const { signOut } = useAuth();
  const navigate = useNavigate();
  const [historyData, setHistoryData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [lastRefresh, setLastRefresh] = useState(new Date());

  const defaultHistory = [
    {
      id: 1,
      company: "Google",
      rawScore: 82,
      score: 0.82,
      date: "May 16, 2026",
      difficulty: "Medium",
      q: "Explain how React state works.",
      a: "React state is a data store that tracks component values over time. When state changes, React triggers a re-render to update the UI.",
    },
    {
      id: 2,
      company: "Amazon",
      rawScore: 75,
      score: 0.75,
      date: "May 15, 2026",
      difficulty: "Hard",
      q: "How would you design a distributed cache system?",
      a: "I would use consistent hashing for distribution, implement replication for fault tolerance, and use TTL-based eviction for memory management.",
    },
    {
      id: 3,
      company: "Microsoft",
      rawScore: 88,
      score: 0.88,
      date: "May 14, 2026",
      difficulty: "Medium",
      q: "What is event bubbling in JavaScript?",
      a: "Event bubbling is when an event triggered on a child element propagates up through parent elements in the DOM tree.",
    },
  ];

  const loadAnalyticsData = async () => {
    try {
      const storedHistory = JSON.parse(localStorage.getItem("dashboardHistory")) || defaultHistory;
      setHistoryData(storedHistory);
      setLastRefresh(new Date());
      setLoading(false);
    } catch (error) {
      console.error("Error loading analytics data:", error);
      setHistoryData(defaultHistory);
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAnalyticsData();
    const interval = setInterval(loadAnalyticsData, 30000);
    return () => clearInterval(interval);
  }, []);

  const calculateAverageScore = (history) => {
    if (!history.length) return 0;
    const totalScore = history.reduce((sum, item) => sum + item.rawScore, 0);
    return Math.round((totalScore / history.length) * 10) / 10;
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
              onMouseEnter={(e) => {
                e.target.style.background = "rgba(255, 255, 255, 0.1)";
              }}
              onMouseLeave={(e) => {
                e.target.style.background = "rgba(255, 255, 255, 0.05)";
              }}
            >
              📊 Dashboard
            </button>

            <button
              onClick={() => navigate("/profile")}
              style={{
                padding: "8px 16px",
                background: "rgba(255, 255, 255, 0.05)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                borderRadius: "8px",
                color: "#e2e8f0",
                cursor: "pointer",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.target.style.background = "rgba(255, 255, 255, 0.1)";
              }}
              onMouseLeave={(e) => {
                e.target.style.background = "rgba(255, 255, 255, 0.05)";
              }}
            >
              👤 Profile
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
              onMouseEnter={(e) => {
                e.target.style.background = "rgba(239, 68, 68, 0.3)";
              }}
              onMouseLeave={(e) => {
                e.target.style.background = "rgba(239, 68, 68, 0.2)";
              }}
            >
              🚪 Sign Out
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "40px 24px" }}>
        {/* Header Section */}
        <div
          style={{
            background: "linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(139, 92, 246, 0.1))",
            border: "1px solid rgba(99, 102, 241, 0.2)",
            borderRadius: "16px",
            padding: "32px",
            marginBottom: "40px",
            backdropFilter: "blur(10px)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "24px",
          }}
        >
          <div>
            <h2
              style={{
                fontSize: "2rem",
                fontWeight: "700",
                marginBottom: "8px",
              }}
            >
              📊 Detailed Analytics Dashboard
            </h2>
            <p style={{ color: "#94a3b8", fontSize: "1rem", margin: 0 }}>
              {historyData.length} interview(s) analyzed • Last refreshed: {lastRefresh.toLocaleTimeString()}
            </p>
          </div>

          <button
            onClick={loadAnalyticsData}
            style={{
              padding: "12px 24px",
              background: "rgba(99, 102, 241, 0.2)",
              border: "1px solid rgba(99, 102, 241, 0.3)",
              borderRadius: "8px",
              color: "#6366f1",
              cursor: "pointer",
              fontWeight: "600",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.target.style.background = "rgba(99, 102, 241, 0.3)";
            }}
            onMouseLeave={(e) => {
              e.target.style.background = "rgba(99, 102, 241, 0.2)";
            }}
          >
            🔄 Refresh Now
          </button>
        </div>

        {/* Stats Summary */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "20px",
            marginBottom: "40px",
          }}
        >
          <div
            style={{
              background: "rgba(255, 255, 255, 0.05)",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              borderRadius: "12px",
              padding: "20px",
            }}
          >
            <p style={{ color: "#94a3b8", fontSize: "0.9rem", margin: "0 0 8px 0" }}>
              Total Interviews
            </p>
            <p style={{ fontSize: "2rem", fontWeight: "700", margin: 0 }}>
              {historyData.length}
            </p>
          </div>

          <div
            style={{
              background: "rgba(255, 255, 255, 0.05)",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              borderRadius: "12px",
              padding: "20px",
            }}
          >
            <p style={{ color: "#94a3b8", fontSize: "0.9rem", margin: "0 0 8px 0" }}>
              Average Score
            </p>
            <p style={{ fontSize: "2rem", fontWeight: "700", margin: 0, color: "#6366f1" }}>
              {calculateAverageScore(historyData)}%
            </p>
          </div>

          <div
            style={{
              background: "rgba(255, 255, 255, 0.05)",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              borderRadius: "12px",
              padding: "20px",
            }}
          >
            <p style={{ color: "#94a3b8", fontSize: "0.9rem", margin: "0 0 8px 0" }}>
              Best Score
            </p>
            <p style={{ fontSize: "2rem", fontWeight: "700", margin: 0, color: "#22c55e" }}>
              {historyData.length ? Math.max(...historyData.map((i) => i.rawScore)) : 0}%
            </p>
          </div>

          <div
            style={{
              background: "rgba(255, 255, 255, 0.05)",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              borderRadius: "12px",
              padding: "20px",
            }}
          >
            <p style={{ color: "#94a3b8", fontSize: "0.9rem", margin: "0 0 8px 0" }}>
              Auto Refresh
            </p>
            <p style={{ fontSize: "1rem", fontWeight: "600", margin: 0, color: "#8b5cf6" }}>
              Every 30s ✅
            </p>
          </div>
        </div>

        {/* Analytics Component */}
        {loading ? (
          <div style={{ textAlign: "center", padding: "80px 20px", color: "#94a3b8" }}>
            <p style={{ fontSize: "1.2rem" }}>⏳ Loading analytics...</p>
          </div>
        ) : historyData.length > 0 ? (
          <Analytics history={historyData} totalScore={calculateAverageScore(historyData)} />
        ) : (
          <div
            style={{
              background: "rgba(255, 255, 255, 0.05)",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              borderRadius: "12px",
              padding: "60px 20px",
              textAlign: "center",
              color: "#94a3b8",
            }}
          >
            <p style={{ fontSize: "1.2rem", marginBottom: "16px" }}>📭 No interviews yet</p>
            <button
              onClick={() => navigate("/setup")}
              style={{
                padding: "12px 24px",
                background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                border: "none",
                borderRadius: "8px",
                color: "white",
                cursor: "pointer",
                fontWeight: "600",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = "translateY(0)";
              }}
            >
              🚀 Start Your First Interview
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AnalyticsDashboard;
