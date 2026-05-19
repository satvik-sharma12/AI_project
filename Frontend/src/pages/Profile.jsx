import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useUser, useAuth } from "@clerk/clerk-react";

const Profile = () => {
  const { user } = useUser();
  const { signOut } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("profile");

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
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "40px 24px" }}>
        {/* Profile Header */}
        <div
          style={{
            background: "linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(139, 92, 246, 0.1))",
            border: "1px solid rgba(99, 102, 241, 0.2)",
            borderRadius: "16px",
            padding: "32px",
            marginBottom: "40px",
            backdropFilter: "blur(10px)",
            display: "grid",
            gridTemplateColumns: "auto 1fr",
            gap: "24px",
            alignItems: "center",
          }}
        >
          {user?.profileImageUrl && (
            <img
              src={user.profileImageUrl}
              alt={user.firstName}
              style={{
                width: "120px",
                height: "120px",
                borderRadius: "50%",
                border: "3px solid #6366f1",
              }}
            />
          )}
          <div>
            <h2 style={{ fontSize: "2rem", fontWeight: "700", margin: "0 0 8px 0" }}>
              {user?.firstName} {user?.lastName}
            </h2>
            <p style={{ color: "#94a3b8", margin: "0 0 12px 0", fontSize: "1rem" }}>
              {user?.primaryEmailAddress?.emailAddress}
            </p>
            <p style={{ color: "#cbd5e1", margin: 0, fontSize: "0.95rem" }}>
              Member since May 2026 • 12 interviews completed
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div
          style={{
            display: "flex",
            gap: "8px",
            marginBottom: "32px",
            borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
            paddingBottom: "16px",
          }}
        >
          {[
            { id: "profile", label: "👤 Profile" },
            { id: "preferences", label: "⚙️ Preferences" },
            { id: "billing", label: "💳 Billing" },
            { id: "security", label: "🔒 Security" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                padding: "10px 20px",
                background: activeTab === tab.id ? "#6366f1" : "transparent",
                border: activeTab === tab.id ? "1px solid #6366f1" : "1px solid transparent",
                borderRadius: "8px",
                color: "#e2e8f0",
                cursor: "pointer",
                transition: "all 0.3s ease",
                fontWeight: activeTab === tab.id ? "600" : "500",
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div>
          {activeTab === "profile" && (
            <div
              style={{
                background: "rgba(255, 255, 255, 0.05)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                borderRadius: "12px",
                padding: "32px",
              }}
            >
              <h3 style={{ fontSize: "1.3rem", fontWeight: "700", marginTop: 0, marginBottom: "24px" }}>
                Personal Information
              </h3>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px", marginBottom: "24px" }}>
                <div>
                  <label style={{ color: "#94a3b8", fontSize: "0.9rem", display: "block", marginBottom: "8px" }}>
                    First Name
                  </label>
                  <input
                    type="text"
                    value={user?.firstName || ""}
                    readOnly
                    style={{
                      width: "100%",
                      padding: "12px",
                      background: "rgba(255, 255, 255, 0.05)",
                      border: "1px solid rgba(255, 255, 255, 0.1)",
                      borderRadius: "8px",
                      color: "#e2e8f0",
                      fontSize: "1rem",
                    }}
                  />
                </div>

                <div>
                  <label style={{ color: "#94a3b8", fontSize: "0.9rem", display: "block", marginBottom: "8px" }}>
                    Last Name
                  </label>
                  <input
                    type="text"
                    value={user?.lastName || ""}
                    readOnly
                    style={{
                      width: "100%",
                      padding: "12px",
                      background: "rgba(255, 255, 255, 0.05)",
                      border: "1px solid rgba(255, 255, 255, 0.1)",
                      borderRadius: "8px",
                      color: "#e2e8f0",
                      fontSize: "1rem",
                    }}
                  />
                </div>
              </div>

              <div>
                <label style={{ color: "#94a3b8", fontSize: "0.9rem", display: "block", marginBottom: "8px" }}>
                  Email
                </label>
                <input
                  type="email"
                  value={user?.primaryEmailAddress?.emailAddress || ""}
                  readOnly
                  style={{
                    width: "100%",
                    padding: "12px",
                    background: "rgba(255, 255, 255, 0.05)",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    borderRadius: "8px",
                    color: "#e2e8f0",
                    fontSize: "1rem",
                  }}
                />
              </div>

              <p style={{ color: "#94a3b8", fontSize: "0.9rem", marginTop: "16px" }}>
                💡 To update your profile, please use the Clerk dashboard or contact support.
              </p>
            </div>
          )}

          {activeTab === "preferences" && (
            <div
              style={{
                background: "rgba(255, 255, 255, 0.05)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                borderRadius: "12px",
                padding: "32px",
              }}
            >
              <h3 style={{ fontSize: "1.3rem", fontWeight: "700", marginTop: 0, marginBottom: "24px" }}>
                Interview Preferences
              </h3>

              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                {[
                  { label: "Default Interview Difficulty", value: "Medium" },
                  { label: "Preferred Interview Duration", value: "15 minutes" },
                  { label: "Default Interview Mode", value: "General Technical" },
                  { label: "Preferred Language", value: "JavaScript" },
                ].map((pref, idx) => (
                  <div
                    key={idx}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "16px",
                      background: "rgba(255, 255, 255, 0.03)",
                      borderRadius: "8px",
                    }}
                  >
                    <label style={{ color: "#e2e8f0", fontSize: "0.95rem" }}>{pref.label}</label>
                    <select
                      defaultValue={pref.value}
                      style={{
                        padding: "8px 12px",
                        background: "rgba(255, 255, 255, 0.05)",
                        border: "1px solid rgba(255, 255, 255, 0.1)",
                        borderRadius: "6px",
                        color: "#e2e8f0",
                        cursor: "pointer",
                      }}
                    >
                      <option>{pref.value}</option>
                    </select>
                  </div>
                ))}
              </div>

              <button
                style={{
                  marginTop: "24px",
                  padding: "12px 24px",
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
                Save Preferences
              </button>
            </div>
          )}

          {activeTab === "billing" && (
            <div
              style={{
                background: "rgba(255, 255, 255, 0.05)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                borderRadius: "12px",
                padding: "32px",
                textAlign: "center",
              }}
            >
              <h3 style={{ fontSize: "1.3rem", fontWeight: "700", marginTop: 0, marginBottom: "16px" }}>
                💳 Billing & Subscription
              </h3>
              <p style={{ color: "#94a3b8", marginBottom: "24px" }}>
                Current Plan: <span style={{ color: "#22c55e", fontWeight: "600" }}>Free</span>
              </p>
              <button
                onClick={() => navigate("/upgrade")}
                style={{
                  padding: "12px 32px",
                  background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
                  border: "none",
                  borderRadius: "8px",
                  color: "white",
                  fontWeight: "600",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                }}
              >
                Upgrade to Pro
              </button>
            </div>
          )}

          {activeTab === "security" && (
            <div
              style={{
                background: "rgba(255, 255, 255, 0.05)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                borderRadius: "12px",
                padding: "32px",
              }}
            >
              <h3 style={{ fontSize: "1.3rem", fontWeight: "700", marginTop: 0, marginBottom: "24px" }}>
                🔒 Security Settings
              </h3>

              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <div
                  style={{
                    padding: "16px",
                    background: "rgba(255, 255, 255, 0.03)",
                    borderRadius: "8px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <div>
                    <p style={{ margin: 0, fontWeight: "600", marginBottom: "4px" }}>Password</p>
                    <p style={{ margin: 0, color: "#94a3b8", fontSize: "0.9rem" }}>Last changed 3 months ago</p>
                  </div>
                  <button
                    style={{
                      padding: "8px 16px",
                      background: "rgba(255, 255, 255, 0.05)",
                      border: "1px solid rgba(255, 255, 255, 0.1)",
                      borderRadius: "6px",
                      color: "#e2e8f0",
                      cursor: "pointer",
                    }}
                  >
                    Change
                  </button>
                </div>

                <div
                  style={{
                    padding: "16px",
                    background: "rgba(255, 255, 255, 0.03)",
                    borderRadius: "8px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <div>
                    <p style={{ margin: 0, fontWeight: "600", marginBottom: "4px" }}>Two-Factor Authentication</p>
                    <p style={{ margin: 0, color: "#94a3b8", fontSize: "0.9rem" }}>Not enabled</p>
                  </div>
                  <button
                    style={{
                      padding: "8px 16px",
                      background: "#6366f1",
                      border: "none",
                      borderRadius: "6px",
                      color: "white",
                      cursor: "pointer",
                    }}
                  >
                    Enable
                  </button>
                </div>

                <div
                  style={{
                    padding: "16px",
                    background: "rgba(255, 255, 255, 0.03)",
                    borderRadius: "8px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <div>
                    <p style={{ margin: 0, fontWeight: "600", marginBottom: "4px" }}>Active Sessions</p>
                    <p style={{ margin: 0, color: "#94a3b8", fontSize: "0.9rem" }}>1 active session</p>
                  </div>
                  <button
                    style={{
                      padding: "8px 16px",
                      background: "rgba(255, 255, 255, 0.05)",
                      border: "1px solid rgba(255, 255, 255, 0.1)",
                      borderRadius: "6px",
                      color: "#e2e8f0",
                      cursor: "pointer",
                    }}
                  >
                    Manage
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
