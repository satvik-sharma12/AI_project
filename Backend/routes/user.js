import express from "express";

const router = express.Router();

// GET /api/user/profile - returns basic user info
router.get("/profile", async (req, res) => {
  try {
    // Check if auth exists (set by clerkAuth middleware)
    if (!req.auth?.token) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    // In production, decode JWT and fetch from DB
    res.json({
      message: "User authenticated. Profile data available via Clerk SDK on client-side.",
      token_received: true
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// GET /api/user/stats - placeholder for interview stats
router.get("/stats", async (req, res) => {
  try {
    if (!req.auth?.token) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    // TODO: Replace with DB lookups based on userId from JWT
    res.json({
      totalInterviews: 12,
      averageScore: 78,
      recent: [
        { id: 1, score: 82, date: "2026-05-16" },
        { id: 2, score: 75, date: "2026-05-15" },
      ],
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
