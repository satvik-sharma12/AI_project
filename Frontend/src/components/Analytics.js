import React, { useState, useEffect, useCallback } from "react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const Analytics = ({ history, totalScore, useVoice }) => {
  const [stats, setStats] = useState(null);
  const [progressData, setProgressData] = useState([]);

  const calculateAnalytics = useCallback(() => {
    if (!history || history.length === 0) {
      console.warn("⚠️ Analytics: No history data provided");
      return;
    }
    
    console.log("✅ Analytics: Processing", history.length, "interview(s)");

    // Calculate speaking metrics
    let fillerWords = 0;
    let totalWords = 0;
    let confidenceScores = [];
    let responseTimes = [];
    let topicAccuracy = {};
    let communicationScores = [];

    history.forEach((item, idx) => {
      const answer = item.a || "";
      const words = answer.split(/\s+/);
      totalWords += words.length;

      // Count filler words
      const fillers = ["umm", "uh", "like", "basically", "you know", "so", "obviously"];
      const answerLower = answer.toLowerCase();
      fillers.forEach((filler) => {
        const regex = new RegExp(`\\b${filler}\\b`, "g");
        fillerWords += (answerLower.match(regex) || []).length;
      });

      // Simulate confidence based on answer length and score
      const confidence = Math.min(100, Math.max(20, words.length * 2));
      confidenceScores.push(confidence);

      // Simulate response time (in seconds, based on word count)
      const responseTime = Math.min(60, Math.max(5, words.length / 2));
      responseTimes.push(responseTime);

      // Track topic accuracy
      const topic = item.q?.substring(0, 20) || `Q${idx + 1}`;
      topicAccuracy[topic] = item.score ? item.score * 100 : 50;

      // Communication clarity score
      const clarity = Math.min(100, (words.length > 20 ? 85 : 60) + (item.score ? item.score * 20 : 0));
      communicationScores.push(clarity);
    });

    // Build progress data for graphs
    const progressChartData = history.map((item, idx) => ({
      question: `Q${idx + 1}`,
      score: (item.score ? item.score * 100 : 50).toFixed(1),
      confidence: confidenceScores[idx] || 0,
      clarity: communicationScores[idx] || 0,
    }));

    setProgressData(progressChartData);

    setStats({
      averageConfidence: (confidenceScores.reduce((a, b) => a + b, 0) / confidenceScores.length).toFixed(1),
      fillerWordCount: fillerWords,
      fillerWordsPercentage: ((fillerWords / (totalWords / 5)) * 100).toFixed(1),
      averageResponseTime: (responseTimes.reduce((a, b) => a + b, 0) / responseTimes.length).toFixed(1),
      technicalAccuracy: (Object.values(topicAccuracy).reduce((a, b) => a + b, 0) / Object.keys(topicAccuracy).length).toFixed(1),
      averageClarity: (communicationScores.reduce((a, b) => a + b, 0) / communicationScores.length).toFixed(1),
      topicStrengths: Object.entries(topicAccuracy)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 3),
      topicWeaknesses: Object.entries(topicAccuracy)
        .sort((a, b) => a[1] - b[1])
        .slice(0, 3),
      interviewDuration: history.length,
      completionRate: ((history.length / 5) * 100).toFixed(0),
    });
  }, [history]);

  useEffect(() => {
    calculateAnalytics();
  }, [calculateAnalytics]);

  if (!stats) {
    return (
      <div style={{ textAlign: "center", padding: "40px", color: "#94a3b8" }}>
        Loading analytics...
      </div>
    );
  }

  const strengthWeaknessData = [
    { name: "Strengths", value: stats.topicStrengths.length * 20 },
    { name: "Weaknesses", value: stats.topicWeaknesses.length * 20 },
  ];

  const COLORS = ["#10b981", "#ef4444"];

  return (
    <div style={{ padding: "24px", background: "rgba(15, 23, 42, 0.95)", borderRadius: "12px", color: "#e2e8f0" }}>
      <h2 style={{ fontSize: "1.8rem", marginBottom: "32px", textAlign: "center", fontWeight: "700" }}>
        📊 Interview Analytics
      </h2>

      {/* Key Metrics Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "16px",
          marginBottom: "32px",
        }}
      >
        <MetricCard label="Overall Score" value={totalScore.toFixed(1)} unit="%" color="#6366f1" />
        <MetricCard label="Speaking Confidence" value={stats.averageConfidence} unit="%" color="#10b981" />
        <MetricCard label="Communication Clarity" value={stats.averageClarity} unit="%" color="#f59e0b" />
        <MetricCard label="Technical Accuracy" value={stats.technicalAccuracy} unit="%" color="#06b6d4" />
        <MetricCard label="Filler Words" value={stats.fillerWordCount} unit="instances" color="#ef4444" />
        <MetricCard label="Avg Response Time" value={stats.averageResponseTime} unit="sec" color="#8b5cf6" />
      </div>

      {/* Progress Over Questions */}
      <div style={{ marginBottom: "32px", background: "rgba(255,255,255,0.05)", padding: "20px", borderRadius: "8px" }}>
        <h3 style={{ fontSize: "1.2rem", marginBottom: "16px", fontWeight: "600" }}>📈 Performance Across Questions</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={progressData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis dataKey="question" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip
              contentStyle={{ background: "rgba(15, 23, 42, 0.9)", border: "1px solid rgba(255,255,255,0.2)" }}
              labelStyle={{ color: "#e2e8f0" }}
            />
            <Legend />
            <Line type="monotone" dataKey="score" stroke="#6366f1" dot={{ fill: "#6366f1" }} name="Score" />
            <Line type="monotone" dataKey="confidence" stroke="#10b981" dot={{ fill: "#10b981" }} name="Confidence" />
            <Line type="monotone" dataKey="clarity" stroke="#f59e0b" dot={{ fill: "#f59e0b" }} name="Clarity" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Score Distribution */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "24px",
          marginBottom: "32px",
        }}
      >
        {/* Strengths vs Weaknesses */}
        <div style={{ background: "rgba(255,255,255,0.05)", padding: "20px", borderRadius: "8px" }}>
          <h3 style={{ fontSize: "1.1rem", marginBottom: "16px", fontWeight: "600" }}>💪 Strengths vs Weaknesses</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={strengthWeaknessData} cx="50%" cy="50%" labelLine={false} label dataKey="value">
                {COLORS.map((color, index) => (
                  <Cell key={`cell-${index}`} fill={color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ background: "rgba(15, 23, 42, 0.9)", border: "1px solid rgba(255,255,255,0.2)" }} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Topic Breakdown */}
        <div style={{ background: "rgba(255,255,255,0.05)", padding: "20px", borderRadius: "8px" }}>
          <h3 style={{ fontSize: "1.1rem", marginBottom: "16px", fontWeight: "600" }}>🎯 Topic Performance</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart
              data={[
                ...stats.topicStrengths.map((t) => ({ name: t[0], score: t[1], type: "Strength" })),
                ...stats.topicWeaknesses.map((t) => ({ name: t[0], score: t[1], type: "Weakness" })),
              ]}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="name" stroke="#94a3b8" angle={-45} textAnchor="end" height={80} />
              <YAxis stroke="#94a3b8" />
              <Tooltip contentStyle={{ background: "rgba(15, 23, 42, 0.9)", border: "1px solid rgba(255,255,255,0.2)" }} />
              <Bar dataKey="score" fill="#8b5cf6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recommendations */}
      <div style={{ background: "rgba(255,255,255,0.05)", padding: "20px", borderRadius: "8px" }}>
        <h3 style={{ fontSize: "1.1rem", marginBottom: "16px", fontWeight: "600" }}>💡 Recommendations</h3>
        <ul style={{ lineHeight: "1.8", color: "#cbd5e1", listStyle: "none", padding: 0 }}>
          {stats.fillerWordCount > 5 && (
            <li style={{ marginBottom: "8px" }}>
              🎤 <strong>Reduce Filler Words:</strong> You used {stats.fillerWordCount} filler words. Practice pausing instead of saying "umm" or "like".
            </li>
          )}
          {stats.averageClarity < 70 && (
            <li style={{ marginBottom: "8px" }}>
              📝 <strong>Improve Clarity:</strong> Structure answers with: Problem → Approach → Solution. Your clarity is {stats.averageClarity}%.
            </li>
          )}
          {stats.averageConfidence < 60 && (
            <li style={{ marginBottom: "8px" }}>
              💪 <strong>Build Confidence:</strong> Your confidence dipped below 60%. Practice more answers to build fluency.
            </li>
          )}
          {stats.technicalAccuracy < 70 && (
            <li style={{ marginBottom: "8px" }}>
              🔧 <strong>Deepen Technical Knowledge:</strong> Focus on the weak topics: {stats.topicWeaknesses.map((t) => t[0]).join(", ")}
            </li>
          )}
          <li style={{ marginBottom: "8px" }}>
            ✅ <strong>Keep Strong Momentum:</strong> Your strengths are: {stats.topicStrengths.map((t) => t[0]).join(", ")}. Build on these!
          </li>
        </ul>
      </div>
    </div>
  );
};

const MetricCard = ({ label, value, unit, color }) => (
  <div
    style={{
      background: `linear-gradient(135deg, ${color}15 0%, ${color}05 100%)`,
      border: `1px solid ${color}40`,
      padding: "16px",
      borderRadius: "8px",
      textAlign: "center",
    }}
  >
    <div style={{ fontSize: "0.9rem", color: "#94a3b8", marginBottom: "8px" }}>{label}</div>
    <div style={{ fontSize: "2rem", fontWeight: "700", color: color, marginBottom: "4px" }}>
      {value}
      <span style={{ fontSize: "1rem", color: "#94a3b8", marginLeft: "4px" }}>{unit}</span>
    </div>
  </div>
);

export default Analytics;
