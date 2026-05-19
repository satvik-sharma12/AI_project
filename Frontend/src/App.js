import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ClerkProvider } from "@clerk/clerk-react";
import Home from "./pages/Home.jsx";
import SignIn from "./pages/SignIn.jsx";
import SignUp from "./pages/SignUp.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import History from "./pages/History.jsx";
import Profile from "./pages/Profile.jsx";
import Setup from "./pages/Setup.jsx";
import AnalyticsDashboard from "./pages/AnalyticsDashboard.jsx";
import Interview from "./components/Interview.js";
import ResumeUpload from "./components/ResumeUpload.js";
import InterviewModes from "./components/InterviewModes.js";
import ReportGenerator from "./components/ReportGenerator.js";
import Report from "./pages/Report.jsx";
import About from "./pages/About.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import "./styles.css";

function AppRoutes() {
  return (
    <Router>
      <div className="app-container">
        <Routes>
          {/* Public Routes - Clerk needs /* wildcard for SSO callbacks */}
          <Route path="/" element={<Home />} />
          <Route path="/sign-in/*" element={<SignIn />} />
          <Route path="/sign-up/*" element={<SignUp />} />
          <Route path="/about" element={<About />} />

          {/* Protected Routes */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/history"
            element={
              <ProtectedRoute>
                <History />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
          <Route
            path="/setup"
            element={
              <ProtectedRoute>
                <Setup />
              </ProtectedRoute>
            }
          />
          <Route
            path="/interview"
            element={
              <ProtectedRoute>
                <Interview />
              </ProtectedRoute>
            }
          />
          <Route
            path="/analytics"
            element={
              <ProtectedRoute>
                <AnalyticsDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/resume-upload"
            element={
              <ProtectedRoute>
                <ResumeUpload />
              </ProtectedRoute>
            }
          />
          <Route
            path="/interview-modes"
            element={
              <ProtectedRoute>
                <InterviewModes />
              </ProtectedRoute>
            }
          />
          <Route
            path="/report-generator"
            element={
              <ProtectedRoute>
                <ReportGenerator />
              </ProtectedRoute>
            }
          />
          <Route
            path="/report"
            element={
              <ProtectedRoute>
                <Report />
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

function App() {
  const clerkPublishableKey = process.env.REACT_APP_CLERK_PUBLISHABLE_KEY;

  console.log("🔍 Clerk Key Status:", clerkPublishableKey ? "✅ Loaded" : "❌ Missing");
  console.log("🔍 Clerk Key Preview:", clerkPublishableKey?.substring(0, 20) + "...");

  if (!clerkPublishableKey) {
    return (
      <div style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        backgroundColor: "#1a1a1a",
        color: "#fff",
        fontFamily: "Arial, sans-serif",
        flexDirection: "column",
        textAlign: "center"
      }}>
        <h1>⚠️ Configuration Error</h1>
        <p>Missing REACT_APP_CLERK_PUBLISHABLE_KEY</p>
        <p style={{ color: "#aaa", fontSize: "14px" }}>
          Check Frontend/.env file and restart npm
        </p>
      </div>
    );
  }

  try {
    return (
      <ClerkProvider publishableKey={clerkPublishableKey}>
        <AppRoutes />
      </ClerkProvider>
    );
  } catch (error) {
    console.error("❌ Clerk Provider Error:", error);
    return (
      <div style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        backgroundColor: "#1a1a1a",
        color: "#fff",
        fontFamily: "Arial, sans-serif",
        flexDirection: "column",
        textAlign: "center"
      }}>
        <h1>❌ Error Loading App</h1>
        <p>{error.message}</p>
      </div>
    );
  }
}

export default App;