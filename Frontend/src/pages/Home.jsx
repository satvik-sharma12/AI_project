import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth, useUser } from "@clerk/clerk-react";

const Home = () => {
  const navigate = useNavigate();
  const { isSignedIn, signOut } = useAuth();
  const { user } = useUser();

  const features = [
    {
      icon: "🏢",
      title: "Company-Specific Interviews",
      description: "Practice with Google, Amazon, Microsoft, Meta, and Apple interview styles and question patterns."
    },
    {
      icon: "⚡",
      title: "Adaptive Difficulty",
      description: "Choose from easy, medium, or hard difficulty levels with questions that match your skill level."
    },
    {
      icon: "⏱️",
      title: "Real-Time Timer",
      description: "60-second response timer creates authentic interview pressure and improves time management."
    },
    {
      icon: "🤖",
      title: "AI-Generated Questions",
      description: "Advanced AI creates dynamic, contextual questions based on your previous answers and performance."
    },
    {
      icon: "📊",
      title: "Performance Analytics",
      description: "Receive detailed scoring, strengths analysis, and personalized improvement recommendations."
    },
    {
      icon: "💻",
      title: "Coding Challenges",
      description: "Transition to live coding problems after theoretical questions with AI-powered code evaluation."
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
            style={{
              fontSize: "1.5rem",
              fontWeight: "700",
              background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              margin: 0,
            }}
          >
            AI Interview Master
          </h1>

          <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
            {isSignedIn ? (
              <>
                <button
                  onClick={() => navigate("/dashboard")}
                  style={{
                    padding: "10px 20px",
                    background: "#6366f1",
                    border: "none",
                    borderRadius: "8px",
                    color: "white",
                    fontWeight: "600",
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = "#8b5cf6";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = "#6366f1";
                  }}
                >
                  📊 Dashboard
                </button>
                <button
                  onClick={() => navigate("/profile")}
                  style={{
                    padding: "10px 20px",
                    background: "rgba(255, 255, 255, 0.05)",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    borderRadius: "8px",
                    color: "#e2e8f0",
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                  }}
                >
                  👤 {user?.firstName}
                </button>
                <button
                  onClick={() => signOut(() => navigate("/"))}
                  style={{
                    padding: "10px 20px",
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
              </>
            ) : (
              <>
                <button
                  onClick={() => navigate("/sign-in")}
                  style={{
                    padding: "10px 20px",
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
                  Sign In
                </button>
                <button
                  onClick={() => navigate("/sign-up")}
                  style={{
                    padding: "10px 20px",
                    background: "#6366f1",
                    border: "none",
                    borderRadius: "8px",
                    color: "white",
                    fontWeight: "600",
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = "#8b5cf6";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = "#6366f1";
                  }}
                >
                  Sign Up
                </button>
              </>
            )}
          </div>
        </div>
      </nav>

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
            fontSize: "clamp(3rem, 6vw, 5rem)",
            fontWeight: "900",
            marginBottom: "24px",
            background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #ec4899 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            letterSpacing: "-0.02em",
            lineHeight: "1.1",
          }}
        >
          AI Interview Simulator
        </h1>

        <p
          style={{
            fontSize: "clamp(1.2rem, 2.5vw, 1.5rem)",
            color: "#94a3b8",
            maxWidth: "700px",
            margin: "0 auto 48px",
            lineHeight: "1.6",
            fontWeight: "400",
          }}
        >
          Practice real company interviews with AI-powered feedback, coding challenges,
          and performance analytics. Master your technical interview skills with personalized guidance.
        </p>

        <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
          <button
            onClick={() => navigate(isSignedIn ? "/setup" : "/sign-up")}
            style={{
              padding: "18px 36px",
              fontSize: "1.2rem",
              fontWeight: "700",
              background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
              color: "white",
              border: "none",
              borderRadius: "12px",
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

          <button
            onClick={() => navigate("/about")}
            style={{
              padding: "18px 36px",
              fontSize: "1.2rem",
              fontWeight: "600",
              background: "rgba(255, 255, 255, 0.1)",
              color: "#e2e8f0",
              border: "1px solid rgba(255, 255, 255, 0.2)",
              borderRadius: "12px",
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
            Learn More
          </button>
        </div>
      </div>

      {/* Demo Section */}
      <div
        style={{
          padding: "60px 24px",
          maxWidth: "1200px",
          margin: "0 auto",
          textAlign: "center",
        }}
      >
        <h2
          style={{
            fontSize: "2.5rem",
            fontWeight: "700",
            marginBottom: "40px",
            color: "#f1f5f9",
          }}
        >
          See It In Action
        </h2>

        <div
          style={{
            background: "rgba(255, 255, 255, 0.05)",
            border: "1px solid rgba(255, 255, 255, 0.1)",
            borderRadius: "16px",
            padding: "40px",
            backdropFilter: "blur(10px)",
            maxWidth: "800px",
            margin: "0 auto",
          }}
        >
          <div
            style={{
              width: "100%",
              height: "300px",
              background: "linear-gradient(135deg, #1e293b, #334155)",
              borderRadius: "8px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "2px dashed rgba(99, 102, 241, 0.3)",
              marginBottom: "20px",
            }}
          >
            <div style={{ textAlign: "center", color: "#94a3b8" }}>
              <div style={{ fontSize: "3rem", marginBottom: "10px" }}>📱</div>
              <div style={{ fontSize: "1.1rem", fontWeight: "500" }}>App Screenshot / Demo GIF</div>
              <div style={{ fontSize: "0.9rem", marginTop: "8px" }}>
                (Add your app screenshot or demo GIF here)
              </div>
            </div>
          </div>

          <p style={{ color: "#cbd5e1", fontSize: "1.1rem", lineHeight: "1.6" }}>
            Experience realistic interview scenarios with AI-generated questions,
            real-time feedback, and comprehensive performance analysis.
          </p>
        </div>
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
                cursor: "pointer",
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

      {/* Premium Features Section */}
      <div
        style={{
          padding: "60px 24px",
          maxWidth: "1200px",
          margin: "0 auto",
          borderTop: "1px solid rgba(255, 255, 255, 0.06)",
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
          ✨ Premium Features
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "24px",
          }}
        >
          <button
            onClick={() => navigate("/analytics")}
            style={{
              padding: "28px",
              background: "linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(139, 92, 246, 0.1))",
              border: "1px solid rgba(99, 102, 241, 0.3)",
              borderRadius: "16px",
              cursor: "pointer",
              color: "#e2e8f0",
              textAlign: "center",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.target.style.background = "linear-gradient(135deg, rgba(99, 102, 241, 0.2), rgba(139, 92, 246, 0.2))";
              e.target.style.transform = "translateY(-4px)";
              e.target.style.borderColor = "rgba(99, 102, 241, 0.6)";
            }}
            onMouseLeave={(e) => {
              e.target.style.background = "linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(139, 92, 246, 0.1))";
              e.target.style.transform = "translateY(0)";
              e.target.style.borderColor = "rgba(99, 102, 241, 0.3)";
            }}
          >
            <div style={{ fontSize: "2.5rem", marginBottom: "12px" }}>📊</div>
            <h3 style={{ fontSize: "1.2rem", fontWeight: "600", marginBottom: "8px" }}>Analytics Dashboard</h3>
            <p style={{ color: "#94a3b8", fontSize: "0.9rem" }}>Track performance with detailed metrics and AI coaching</p>
          </button>

          <button
            onClick={() => navigate("/resume-upload")}
            style={{
              padding: "28px",
              background: "linear-gradient(135deg, rgba(236, 72, 153, 0.1), rgba(249, 115, 22, 0.1))",
              border: "1px solid rgba(236, 72, 153, 0.3)",
              borderRadius: "16px",
              cursor: "pointer",
              color: "#e2e8f0",
              textAlign: "center",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.target.style.background = "linear-gradient(135deg, rgba(236, 72, 153, 0.2), rgba(249, 115, 22, 0.2))";
              e.target.style.transform = "translateY(-4px)";
              e.target.style.borderColor = "rgba(236, 72, 153, 0.6)";
            }}
            onMouseLeave={(e) => {
              e.target.style.background = "linear-gradient(135deg, rgba(236, 72, 153, 0.1), rgba(249, 115, 22, 0.1))";
              e.target.style.transform = "translateY(0)";
              e.target.style.borderColor = "rgba(236, 72, 153, 0.3)";
            }}
          >
            <div style={{ fontSize: "2.5rem", marginBottom: "12px" }}>📄</div>
            <h3 style={{ fontSize: "1.2rem", fontWeight: "600", marginBottom: "8px" }}>Resume Upload</h3>
            <p style={{ color: "#94a3b8", fontSize: "0.9rem" }}>Get personalized questions based on your experience</p>
          </button>

          <button
            onClick={() => navigate("/interview-modes")}
            style={{
              padding: "28px",
              background: "linear-gradient(135deg, rgba(34, 197, 94, 0.1), rgba(59, 130, 246, 0.1))",
              border: "1px solid rgba(34, 197, 94, 0.3)",
              borderRadius: "16px",
              cursor: "pointer",
              color: "#e2e8f0",
              textAlign: "center",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.target.style.background = "linear-gradient(135deg, rgba(34, 197, 94, 0.2), rgba(59, 130, 246, 0.2))";
              e.target.style.transform = "translateY(-4px)";
              e.target.style.borderColor = "rgba(34, 197, 94, 0.6)";
            }}
            onMouseLeave={(e) => {
              e.target.style.background = "linear-gradient(135deg, rgba(34, 197, 94, 0.1), rgba(59, 130, 246, 0.1))";
              e.target.style.transform = "translateY(0)";
              e.target.style.borderColor = "rgba(34, 197, 94, 0.3)";
            }}
          >
            <div style={{ fontSize: "2.5rem", marginBottom: "12px" }}>🎯</div>
            <h3 style={{ fontSize: "1.2rem", fontWeight: "600", marginBottom: "8px" }}>Interview Modes</h3>
            <p style={{ color: "#94a3b8", fontSize: "0.9rem" }}>Company-specific practice: Google, Amazon, and more</p>
          </button>

          <button
            onClick={() => navigate("/report-generator")}
            style={{
              padding: "28px",
              background: "linear-gradient(135deg, rgba(168, 85, 247, 0.1), rgba(236, 72, 153, 0.1))",
              border: "1px solid rgba(168, 85, 247, 0.3)",
              borderRadius: "16px",
              cursor: "pointer",
              color: "#e2e8f0",
              textAlign: "center",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.target.style.background = "linear-gradient(135deg, rgba(168, 85, 247, 0.2), rgba(236, 72, 153, 0.2))";
              e.target.style.transform = "translateY(-4px)";
              e.target.style.borderColor = "rgba(168, 85, 247, 0.6)";
            }}
            onMouseLeave={(e) => {
              e.target.style.background = "linear-gradient(135deg, rgba(168, 85, 247, 0.1), rgba(236, 72, 153, 0.1))";
              e.target.style.transform = "translateY(0)";
              e.target.style.borderColor = "rgba(168, 85, 247, 0.3)";
            }}
          >
            <div style={{ fontSize: "2.5rem", marginBottom: "12px" }}>📋</div>
            <h3 style={{ fontSize: "1.2rem", fontWeight: "600", marginBottom: "8px" }}>Report Generator</h3>
            <p style={{ color: "#94a3b8", fontSize: "0.9rem" }}>Export professional PDF reports with scores & feedback</p>
          </button>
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
          Begin Practice Now
        </button>
      </div>

      {/* Footer */}
      <footer
        style={{
          padding: "40px 24px",
          textAlign: "center",
          borderTop: "1px solid rgba(255, 255, 255, 0.1)",
          background: "rgba(0, 0, 0, 0.2)",
        }}
      >
        <div style={{ maxWidth: "600px", margin: "0 auto" }}>
          <h3 style={{ fontSize: "1.5rem", marginBottom: "16px", color: "#f1f5f9" }}>
            AI Interview Master
          </h3>
          <p style={{ color: "#94a3b8", marginBottom: "24px", fontSize: "0.95rem" }}>
            Built with ❤️ for interview preparation
          </p>

          <div style={{ display: "flex", gap: "24px", justifyContent: "center", flexWrap: "wrap" }}>
            <a
              href="https://github.com/yourusername/ai-interview-master"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "#6366f1",
                textDecoration: "none",
                fontWeight: "500",
                transition: "color 0.3s ease",
              }}
              onMouseEnter={(e) => (e.target.style.color = "#8b5cf6")}
              onMouseLeave={(e) => (e.target.style.color = "#6366f1")}
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/yourprofile"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "#6366f1",
                textDecoration: "none",
                fontWeight: "500",
                transition: "color 0.3s ease",
              }}
              onMouseEnter={(e) => (e.target.style.color = "#8b5cf6")}
              onMouseLeave={(e) => (e.target.style.color = "#6366f1")}
            >
              LinkedIn
            </a>
            <a
              href="mailto:your.email@example.com"
              style={{
                color: "#6366f1",
                textDecoration: "none",
                fontWeight: "500",
                transition: "color 0.3s ease",
              }}
              onMouseEnter={(e) => (e.target.style.color = "#8b5cf6")}
              onMouseLeave={(e) => (e.target.style.color = "#6366f1")}
            >
              Contact
            </a>
          </div>

          <p style={{ color: "#64748b", fontSize: "0.85rem", marginTop: "24px" }}>
            © 2026 AI Interview Master. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Home;