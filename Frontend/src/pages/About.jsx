import React from "react";
import { useNavigate } from "react-router-dom";

const About = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: "🤖",
      title: "AI-Powered Interviews",
      description: "Advanced AI generates contextual questions based on your selected role and company"
    },
    {
      icon: "💬",
      title: "Real-time Feedback",
      description: "Get instant AI-powered feedback on your answers with detailed analysis and suggestions"
    },
    {
      icon: "💻",
      title: "Coding Challenges",
      description: "Practice with real coding problems and get automated evaluation of your solutions"
    },
    {
      icon: "🎤",
      title: "Voice Mode",
      description: "Experience natural conversation with voice input and output capabilities"
    },
    {
      icon: "📊",
      title: "Comprehensive Reports",
      description: "Receive detailed performance analysis with strengths, weaknesses, and study recommendations"
    },
    {
      icon: "🎨",
      title: "Premium UI/UX",
      description: "Modern glassmorphism design with smooth animations and responsive layout"
    }
  ];

  const techStack = [
    { name: "React 18", description: "Modern frontend framework with hooks" },
    { name: "Node.js", description: "Backend runtime environment" },
    { name: "Express.js", description: "RESTful API framework" },
    { name: "Google Gemini AI", description: "Advanced AI for question generation and feedback" },
    { name: "Web Speech API", description: "Voice input/output capabilities" },
    { name: "React Router", description: "Client-side routing" },
    { name: "CSS3", description: "Modern styling with animations" }
  ];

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
      <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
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
            About InterviewAI
          </h1>
          <p style={{ color: "#94a3b8", fontSize: "1.2rem", maxWidth: "600px", margin: "0 auto" }}>
            Revolutionizing interview preparation with AI-powered simulations and comprehensive feedback
          </p>
        </div>

        {/* Project Overview */}
        <div
          style={{
            background: "rgba(255, 255, 255, 0.05)",
            border: "1px solid rgba(255, 255, 255, 0.1)",
            borderRadius: "16px",
            padding: "40px",
            marginBottom: "40px",
            backdropFilter: "blur(10px)",
          }}
        >
          <h2 style={{ fontSize: "2rem", fontWeight: "700", color: "#f1f5f9", marginBottom: "20px" }}>
            Project Overview
          </h2>
          <p style={{ color: "#cbd5e1", lineHeight: "1.7", fontSize: "1.1rem", marginBottom: "20px" }}>
            InterviewAI is a comprehensive interview preparation platform that combines cutting-edge AI technology
            with modern web development practices. Built as a portfolio project, it demonstrates expertise in
            full-stack development, AI integration, and user experience design.
          </p>
          <p style={{ color: "#cbd5e1", lineHeight: "1.7", fontSize: "1.1rem" }}>
            The platform offers realistic interview simulations across multiple roles and companies, providing
            instant AI-powered feedback, coding challenges, voice interactions, and detailed performance reports
            to help users improve their interview skills effectively.
          </p>
        </div>

        {/* Features Grid */}
        <div style={{ marginBottom: "60px" }}>
          <h2 style={{ fontSize: "2.5rem", fontWeight: "700", color: "#f1f5f9", textAlign: "center", marginBottom: "40px" }}>
            Key Features
          </h2>
          <div style={{ display: "grid", gap: "24px", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))" }}>
            {features.map((feature, index) => (
              <div
                key={index}
                style={{
                  background: "rgba(255, 255, 255, 0.05)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  borderRadius: "12px",
                  padding: "24px",
                  backdropFilter: "blur(10px)",
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = "translateY(-4px)";
                  e.target.style.boxShadow = "0 8px 32px rgba(99, 102, 241, 0.2)";
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = "translateY(0)";
                  e.target.style.boxShadow = "none";
                }}
              >
                <div style={{ fontSize: "2rem", marginBottom: "16px" }}>{feature.icon}</div>
                <h3 style={{ fontSize: "1.3rem", fontWeight: "600", color: "#f1f5f9", marginBottom: "12px" }}>
                  {feature.title}
                </h3>
                <p style={{ color: "#94a3b8", lineHeight: "1.5" }}>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack */}
        <div style={{ marginBottom: "60px" }}>
          <h2 style={{ fontSize: "2.5rem", fontWeight: "700", color: "#f1f5f9", textAlign: "center", marginBottom: "40px" }}>
            Technology Stack
          </h2>
          <div style={{ display: "grid", gap: "16px", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))" }}>
            {techStack.map((tech, index) => (
              <div
                key={index}
                style={{
                  background: "rgba(99, 102, 241, 0.1)",
                  border: "1px solid rgba(99, 102, 241, 0.3)",
                  borderRadius: "12px",
                  padding: "20px",
                  backdropFilter: "blur(10px)",
                }}
              >
                <h4 style={{ fontSize: "1.2rem", fontWeight: "600", color: "#c7d2fe", marginBottom: "8px" }}>
                  {tech.name}
                </h4>
                <p style={{ color: "#94a3b8", fontSize: "0.9rem" }}>
                  {tech.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div style={{ textAlign: "center" }}>
          <h2 style={{ fontSize: "2rem", fontWeight: "700", color: "#f1f5f9", marginBottom: "20px" }}>
            Ready to Ace Your Next Interview?
          </h2>
          <p style={{ color: "#94a3b8", fontSize: "1.1rem", marginBottom: "32px", maxWidth: "500px", margin: "0 auto 32px" }}>
            Start practicing with AI-powered interview simulations and get the feedback you need to succeed.
          </p>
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
            Start Interview Practice
          </button>
        </div>
      </div>
    </div>
  );
};

export default About;