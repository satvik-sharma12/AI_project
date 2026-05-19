import React from "react";
import { SignUp as ClerkSignUp } from "@clerk/clerk-react";
import { useNavigate } from "react-router-dom";

const SignUp = () => {
  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0f172a 0%, #1a0e3a 50%, #020617 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
        fontFamily: "Inter, sans-serif",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "450px",
        }}
      >
        {/* Header */}
        <div
          style={{
            textAlign: "center",
            marginBottom: "40px",
            cursor: "pointer",
          }}
          onClick={() => navigate("/")}
        >
          <h1
            style={{
              fontSize: "2.5rem",
              fontWeight: "900",
              background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #ec4899 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              marginBottom: "8px",
              letterSpacing: "-0.02em",
            }}
          >
            AI Interview Master
          </h1>
          <p
            style={{
              color: "#94a3b8",
              fontSize: "0.95rem",
            }}
          >
            Create your free account
          </p>
        </div>

        {/* Clerk Sign Up Component */}
        <div
          style={{
            background: "rgba(255, 255, 255, 0.05)",
            border: "1px solid rgba(255, 255, 255, 0.1)",
            borderRadius: "16px",
            padding: "40px 32px",
            backdropFilter: "blur(10px)",
          }}
        >
          <ClerkSignUp
            routing="path"
            path="/sign-up"
            signInUrl="/sign-in"
            appearance={{
              variables: {
                colorPrimary: "#6366f1",
                colorInputBackground: "rgba(255, 255, 255, 0.05)",
                colorInputText: "#e2e8f0",
                colorText: "#e2e8f0",
                colorTextSecondary: "#94a3b8",
                borderRadius: "8px",
              },
              elements: {
                formButtonPrimary: {
                  background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
                  boxShadow: "0 4px 12px rgba(99, 102, 241, 0.3)",
                  "&:hover": {
                    boxShadow: "0 6px 16px rgba(99, 102, 241, 0.4)",
                  },
                },
                card: {
                  background: "transparent",
                  boxShadow: "none",
                },
                headerTitle: {
                  color: "#e2e8f0",
                  fontSize: "1.5rem",
                  fontWeight: "700",
                },
                headerSubtitle: {
                  color: "#94a3b8",
                },
                socialButtonsBlockButton: {
                  border: "1px solid rgba(255, 255, 255, 0.2)",
                  background: "rgba(255, 255, 255, 0.05)",
                  color: "#e2e8f0",
                  "&:hover": {
                    background: "rgba(255, 255, 255, 0.1)",
                  },
                },
                dividerLine: {
                  background: "rgba(255, 255, 255, 0.1)",
                },
                dividerText: {
                  color: "#94a3b8",
                },
                formFieldInput: {
                  background: "rgba(255, 255, 255, 0.05)",
                  borderColor: "rgba(255, 255, 255, 0.1)",
                  color: "#e2e8f0",
                  "&:focus": {
                    borderColor: "rgba(99, 102, 241, 0.5)",
                    boxShadow: "0 0 0 2px rgba(99, 102, 241, 0.1)",
                  },
                },
                formFieldLabel: {
                  color: "#cbd5e1",
                  fontSize: "0.9rem",
                },
                footerActionLink: {
                  color: "#6366f1",
                  "&:hover": {
                    color: "#8b5cf6",
                  },
                },
              },
            }}
          />
        </div>

        {/* Features List */}
        <div
          style={{
            marginTop: "40px",
            padding: "24px",
            background: "rgba(99, 102, 241, 0.05)",
            borderRadius: "12px",
            border: "1px solid rgba(99, 102, 241, 0.1)",
          }}
        >
          <h3
            style={{
              color: "#e2e8f0",
              fontSize: "0.95rem",
              fontWeight: "600",
              marginBottom: "16px",
            }}
          >
            What you get:
          </h3>
          <ul
            style={{
              listStyle: "none",
              padding: 0,
              margin: 0,
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            {[
              "Unlimited AI-powered interviews",
              "Real-time performance analytics",
              "Company-specific interview modes",
              "Professional PDF reports",
              "Resume-based personalization",
            ].map((feature, i) => (
              <li
                key={i}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  color: "#cbd5e1",
                  fontSize: "0.9rem",
                }}
              >
                <span style={{ color: "#6366f1", fontWeight: "700" }}>✓</span>
                {feature}
              </li>
            ))}
          </ul>
        </div>

        {/* Footer */}
        <p
          style={{
            textAlign: "center",
            color: "#64748b",
            marginTop: "32px",
            fontSize: "0.85rem",
          }}
        >
          By signing up, you agree to our Terms of Service and Privacy Policy
        </p>
      </div>
    </div>
  );
};

export default SignUp;
