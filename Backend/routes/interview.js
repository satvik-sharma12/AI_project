import express from "express";
import { callGemini, generateCodingProblem, evaluateCode, generateFinalReport, generateAdaptiveFeedback } from "../services/ai.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { answer, history, company, difficulty, interviewerPersona = "friendly" } = req.body;

    const result = await callGemini(answer, history, company, difficulty);

    // Generate adaptive feedback with persona
    if (answer && history?.length > 0) {
      const lastQuestion = history[history.length - 1]?.q || "";
      const adaptiveFeedback = await generateAdaptiveFeedback(
        answer,
        lastQuestion,
        history,
        interviewerPersona,
        difficulty
      );
      
      // Merge adaptive feedback into result
      result.feedback = {
        ...result.feedback,
        ...adaptiveFeedback,
      };
      
      // Add follow-up question if available
      if (adaptiveFeedback.follow_up_question) {
        result.followUpQuestion = adaptiveFeedback.follow_up_question;
      }
    }

    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// 🎯 NEW: Get coding problem
router.get("/coding-problem", async (req, res) => {
  try {
    const { difficulty = "medium" } = req.query;
    const problem = await generateCodingProblem(difficulty);
    res.json(problem);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to generate problem" });
  }
});

// 🎯 NEW: Evaluate code solution
router.post("/evaluate-code", async (req, res) => {
  try {
    const { code, problemTitle } = req.body;
    const evaluation = await evaluateCode(code, problemTitle);
    res.json(evaluation);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to evaluate code" });
  }
});

// 🎯 NEW: Generate final report
router.post("/final-report", async (req, res) => {
  try {
    const { history, totalScore, difficulty } = req.body;
    const report = await generateFinalReport(history, totalScore, difficulty);
    res.json(report);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to generate report" });
  }
});

export default router;