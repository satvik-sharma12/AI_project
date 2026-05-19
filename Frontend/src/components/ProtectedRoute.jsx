import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "@clerk/clerk-react";

const ProtectedRoute = ({ children }) => {
  const { isLoaded, isSignedIn } = useAuth();

  // Show loading state while checking authentication
  if (!isLoaded) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #0f172a 0%, #1a0e3a 50%, #020617 100%)",
        }}
      >
        <div style={{ textAlign: "center", color: "#e2e8f0" }}>
          <div
            style={{
              fontSize: "3rem",
              marginBottom: "16px",
              animation: "spin 1s linear infinite",
            }}
          >
            ⏳
          </div>
          <p>Loading...</p>
          <style>{`
            @keyframes spin {
              from { transform: rotate(0deg); }
              to { transform: rotate(360deg); }
            }
          `}</style>
        </div>
      </div>
    );
  }

  // If not signed in, redirect to sign in
  if (!isSignedIn) {
    return <Navigate to="/sign-in" replace />;
  }

  // If signed in, render the component
  return children;
};

export default ProtectedRoute;
