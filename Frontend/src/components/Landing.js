import React from "react";
import { useNavigate } from "react-router-dom";

const Landing = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: "🤖",
      title: "AI-Powered Interviewer",
      description: "Advanced AI generates realistic interview questions tailored to your selected company and role."
    },
    {
      icon: "🎤",
      title: "Voice Interview Mode",
      description: "Speak your answers naturally with built-in speech-to-text recognition for a real interview experience."
    },
    {
      icon: "💻",
      title: "Coding Challenges",
      description: "Practice with live coding problems after theoretical questions, complete with AI evaluation."
    },
    {
      icon: "📊",
      title: "Instant Feedback",
      description: "Receive detailed feedback on strengths, weaknesses, and specific improvement suggestions."
    },
    {
      icon: "🏢",
      title: "Company-Specific Prep",
      description: "Prepare for Google, Amazon, Microsoft, Meta, and Apple interviews with tailored question styles."
    },
    {
      icon: "📈",
      title: "Performance Analytics",
      description: "Get comprehensive final reports with scores, strengths analysis, and study recommendations."
    }
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0f172a 0%, #1a0e3a 50%, #020617 100%)",
        color: "#e2e8f0",
        fontFamily: "Inter, sans-serif",
      }}
    >
      {/* Hero Section */}
      <div
        style={{
          padding: "80px 24px",
          textAlign: "center",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        <h1
          style={{
            fontSize: "clamp(2.5rem, 5vw, 4rem)",
            fontWeight: "800",
            marginBottom: "24px",
            background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            letterSpacing: "-0.02em",
          }}
        >
          AI Interview Master
        </h1>

        <p
          style={{
            fontSize: "clamp(1.1rem, 2.5vw, 1.3rem)",
            color: "#94a3b8",
            maxWidth: "600px",
            margin: "0 auto 40px",
            lineHeight: "1.6",
          }}
        >
          Master your technical interviews with AI-powered practice sessions.
          Get real-time feedback, coding challenges, and company-specific preparation.
        </p>

        <button
          onClick={() => navigate("/interview")}
          style={{
            padding: "16px 32px",
            fontSize: "1.1rem",
            fontWeight: "600",
            background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
            color: "white",
            border: "none",
            borderRadius: "12px",
            cursor: "pointer",
            boxShadow: "0 8px 24px rgba(99, 102, 241, 0.3)",
            transition: "all 0.3s ease",
            marginBottom: "60px",
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = "translateY(-2px)";
            e.target.style.boxShadow = "0 12px 32px rgba(99, 102, 241, 0.4)";
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = "translateY(0)";
            e.target.style.boxShadow = "0 8px 24px rgba(99, 102, 241, 0.3)";
          }}
        >
          🚀 Start Your Interview
        </button>
      </div>

      {/* Features Section */}
      <div
        style={{
          padding: "60px 24px",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        <h2
          style={{
            fontSize: "2.5rem",
            fontWeight: "700",
            textAlign: "center",
            marginBottom: "60px",
            color: "#f1f5f9",
          }}
        >
          Powerful Features for Interview Success
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
            gap: "32px",
          }}
        >
          {features.map((feature, index) => (
            <div
              key={index}
              style={{
                background: "rgba(255, 255, 255, 0.05)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                borderRadius: "16px",
                padding: "32px",
                backdropFilter: "blur(10px)",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = "translateY(-4px)";
                e.target.style.background = "rgba(255, 255, 255, 0.08)";
                e.target.style.borderColor = "rgba(99, 102, 241, 0.3)";
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = "translateY(0)";
                e.target.style.background = "rgba(255, 255, 255, 0.05)";
                e.target.style.borderColor = "rgba(255, 255, 255, 0.1)";
              }}
            >
              <div style={{ fontSize: "2.5rem", marginBottom: "16px" }}>
                {feature.icon}
              </div>
              <h3
                style={{
                  fontSize: "1.3rem",
                  fontWeight: "600",
                  marginBottom: "12px",
                  color: "#f1f5f9",
                }}
              >
                {feature.title}
              </h3>
              <p
                style={{
                  color: "#94a3b8",
                  lineHeight: "1.6",
                  fontSize: "0.95rem",
                }}
              >
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div
        style={{
          padding: "60px 24px",
          textAlign: "center",
          background: "rgba(255, 255, 255, 0.02)",
          borderTop: "1px solid rgba(255, 255, 255, 0.06)",
        }}
      >
        <h2
          style={{
            fontSize: "2rem",
            fontWeight: "700",
            marginBottom: "16px",
            color: "#f1f5f9",
          }}
        >
          Ready to Ace Your Next Interview?
        </h2>
        <p
          style={{
            color: "#94a3b8",
            marginBottom: "32px",
            fontSize: "1.1rem",
          }}
        >
          Join thousands of developers who have improved their interview performance.
        </p>
        <button
          onClick={() => navigate("/interview")}
          style={{
            padding: "14px 28px",
            fontSize: "1rem",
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
          Begin Practice Now
        </button>
      </div>
    </div>
  );
};

export default Landing;