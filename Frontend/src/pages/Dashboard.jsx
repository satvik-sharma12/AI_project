import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useUser, useAuth } from "@clerk/clerk-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from "recharts";
import Analytics from "../components/Analytics.js";

const Dashboard = () => {
  const { user } = useUser();
  const { signOut } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const defaultHistory = [
    {
      id: 1,
      company: "Google",
      rawScore: 82,
      score: 0.82,
      date: "May 16, 2026",
      difficulty: "Medium",
      q: "Explain React state.",
      a: "React state stores component values and triggers rerenders when updated.",
    },
    {
      id: 2,
      company: "Amazon",
      rawScore: 75,
      score: 0.75,
      date: "May 15, 2026",
      difficulty: "Hard",
      q: "How would you build a distributed cache?",
      a: "I would use sharding, replication and a TTL-based eviction strategy.",
    },
    {
      id: 3,
      company: "Microsoft",
      rawScore: 88,
      score: 0.88,
      date: "May 14, 2026",
      difficulty: "Medium",
      q: "What is event bubbling?",
      a: "Event bubbling is when events propagate from child to parent elements.",
    },
  ];
  const [historyData, setHistoryData] = useState(defaultHistory);
  const [stats, setStats] = useState({
    totalInterviews: defaultHistory.length,
    averageScore: 78,
    bestScore: 92,
    currentStreak: 4,
    performanceData: [
      { week: "Week 1", score: 65 },
      { week: "Week 2", score: 72 },
      { week: "Week 3", score: 78 },
      { week: "Week 4", score: 82 },
    ],
  });

  const recentInterviews = historyData.slice(0, 3).map((interview) => ({
    ...interview,
    score: interview.rawScore,
  }));

  const calculateDashboardStats = (history) => {
    const totalInterviews = history.length;
    const averageScore = history.length
      ? Math.round((history.reduce((sum, item) => sum + item.rawScore, 0) / history.length) * 10) / 10
      : 0;
    const bestScore = history.length ? Math.max(...history.map((item) => item.rawScore)) : 0;
    return {
      totalInterviews,
      averageScore,
      bestScore,
      currentStreak: 4,
      performanceData: [
        { week: "Week 1", score: 65 },
        { week: "Week 2", score: 72 },
        { week: "Week 3", score: 78 },
        { week: "Week 4", score: 82 },
      ],
    };
  };

  const refreshDashboardData = async () => {
    try {
      const storedHistory = JSON.parse(localStorage.getItem("dashboardHistory")) || defaultHistory;
      localStorage.setItem("dashboardHistory", JSON.stringify(storedHistory));
      setHistoryData(storedHistory);
      setStats(calculateDashboardStats(storedHistory));
      setLoading(false);
    } catch (error) {
      console.error("Error refreshing dashboard data:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshDashboardData();
    const interval = setInterval(refreshDashboardData, 30000);
    return () => clearInterval(interval);
  }, []);

  const handleStartInterview = () => {
    navigate("/setup");
  };

  const handleViewHistory = () => {
    navigate("/history");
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
        {/* Welcome Section */}
        <div
          style={{
            background: "linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(139, 92, 246, 0.1))",
            border: "1px solid rgba(99, 102, 241, 0.2)",
            borderRadius: "16px",
            padding: "32px",
            marginBottom: "40px",
            backdropFilter: "blur(10px)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "24px", flexWrap: "wrap" }}>
            <div>
              {user?.profileImageUrl && (
                <img
                  src={user.profileImageUrl}
                  alt={user.firstName}
                  style={{
                    width: "80px",
                    height: "80px",
                    borderRadius: "50%",
                    border: "2px solid #6366f1",
                  }}
                />
              )}
            </div>
            <div>
              <h2
                style={{
                  fontSize: "2rem",
                  fontWeight: "700",
                  marginBottom: "8px",
                }}
              >
                Welcome back, {user?.firstName}! 👋
              </h2>
              <p style={{ color: "#94a3b8", fontSize: "1rem" }}>
                You're on a great path to mastering technical interviews.
              </p>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "24px",
            marginBottom: "40px",
          }}
        >
          {[
            { icon: "📊", label: "Total Interviews", value: stats.totalInterviews },
            { icon: "📈", label: "Average Score", value: `${stats.averageScore}%` },
            { icon: "🏆", label: "Best Score", value: `${stats.bestScore}%` },
            { icon: "🎯", label: "Streak", value: "3 days" },
          ].map((stat, index) => (
            <div
              key={index}
              style={{
                background: "rgba(255, 255, 255, 0.05)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                borderRadius: "12px",
                padding: "24px",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(255, 255, 255, 0.08)";
                e.currentTarget.style.transform = "translateY(-4px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(255, 255, 255, 0.05)";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <div style={{ fontSize: "2rem", marginBottom: "12px" }}>{stat.icon}</div>
              <p style={{ color: "#94a3b8", fontSize: "0.9rem", marginBottom: "8px" }}>
                {stat.label}
              </p>
              <p style={{ fontSize: "2rem", fontWeight: "700", margin: 0 }}>{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Charts Section */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(500px, 1fr))",
            gap: "24px",
            marginBottom: "40px",
          }}
        >
          {/* Performance Chart */}
          <div
            style={{
              background: "rgba(255, 255, 255, 0.05)",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              borderRadius: "12px",
              padding: "24px",
            }}
          >
            <h3 style={{ marginTop: 0, marginBottom: "20px", color: "#f1f5f9" }}>
              📈 Performance Trend
            </h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={stats.performanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
                <XAxis stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip
                  contentStyle={{
                    background: "rgba(30, 41, 59, 0.95)",
                    border: "1px solid rgba(99, 102, 241, 0.2)",
                    borderRadius: "8px",
                  }}
                />
                <Line type="monotone" dataKey="score" stroke="#6366f1" strokeWidth={2} dot={{ fill: "#8b5cf6" }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Interview History */}
          <div
            style={{
              background: "rgba(255, 255, 255, 0.05)",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              borderRadius: "12px",
              padding: "24px",
            }}
          >
            <h3 style={{ marginTop: 0, marginBottom: "20px", color: "#f1f5f9" }}>
              🕐 Recent Interviews
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {recentInterviews.map((interview) => (
                <div
                  key={interview.id}
                  style={{
                    background: "rgba(255, 255, 255, 0.03)",
                    border: "1px solid rgba(255, 255, 255, 0.06)",
                    borderRadius: "8px",
                    padding: "12px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <div>
                    <p style={{ margin: 0, fontWeight: "600", marginBottom: "4px" }}>
                      {interview.company}
                    </p>
                    <p style={{ margin: 0, color: "#94a3b8", fontSize: "0.85rem" }}>
                      {interview.date} • {interview.difficulty}
                    </p>
                  </div>
                  <div
                    style={{
                      fontSize: "1.2rem",
                      fontWeight: "700",
                      color: interview.score >= 80 ? "#22c55e" : interview.score >= 70 ? "#eab308" : "#ef4444",
                    }}
                  >
                    {interview.score}%
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Analytics Component */}
        <div style={{ marginBottom: "40px" }}>
          <Analytics history={historyData} totalScore={stats.averageScore} />
        </div>

        {/* CTA Section */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "24px",
          }}
        >
          <button
            onClick={handleStartInterview}
            style={{
              padding: "24px",
              background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
              border: "none",
              borderRadius: "12px",
              color: "white",
              fontSize: "1.1rem",
              fontWeight: "600",
              cursor: "pointer",
              transition: "all 0.3s ease",
              boxShadow: "0 8px 24px rgba(99, 102, 241, 0.3)",
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = "translateY(-4px)";
              e.target.style.boxShadow = "0 12px 32px rgba(99, 102, 241, 0.4)";
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = "translateY(0)";
              e.target.style.boxShadow = "0 8px 24px rgba(99, 102, 241, 0.3)";
            }}
          >
            🚀 Start New Interview
          </button>

          <button
            onClick={handleViewHistory}
            style={{
              padding: "24px",
              background: "rgba(255, 255, 255, 0.05)",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              borderRadius: "12px",
              color: "#e2e8f0",
              fontSize: "1.1rem",
              fontWeight: "600",
              cursor: "pointer",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.target.style.background = "rgba(255, 255, 255, 0.08)";
              e.target.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              e.target.style.background = "rgba(255, 255, 255, 0.05)";
              e.target.style.transform = "translateY(0)";
            }}
          >
            📜 View Full History
          </button>

          <button
            onClick={() => navigate("/profile")}
            style={{
              padding: "24px",
              background: "rgba(255, 255, 255, 0.05)",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              borderRadius: "12px",
              color: "#e2e8f0",
              fontSize: "1.1rem",
              fontWeight: "600",
              cursor: "pointer",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.target.style.background = "rgba(255, 255, 255, 0.08)";
              e.target.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              e.target.style.background = "rgba(255, 255, 255, 0.05)";
              e.target.style.transform = "translateY(0)";
            }}
          >
            ⚙️ Settings & Profile
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
