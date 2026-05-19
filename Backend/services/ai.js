import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
dotenv.config();

const ai = new GoogleGenAI({ apiKey: process.env.GENAI_API_KEY });

// Mock fallback questions
const mockQuestions = [
  "What is a stack?",
  "Explain push and pop operations.",
  "What is a queue?",
  "Explain Big-O notation.",
  "What is a hash table?",
  "What is recursion?",
  "Difference between array and linked list?",
  "Explain depth-first search",
  "Explain breadth-first search",
  "What is a binary search tree?"
];

// ✅ ANSWER EVALUATION
export function evaluateAnswer(answer, question) {
  if (!answer) return 0;

  const normalizedQuestion = question.toLowerCase().replace(/[^\w\s]/g, "").trim();

  const correctMap = {
    "what is a stack": ["lifo", "last in first out"],
    "explain push and pop operations": ["push", "pop"],
    "what is a queue": ["fifo", "first in first out"],
    "explain big-o notation": ["time complexity", "o(n)", "o(log n)"],
    "what is a hash table": ["hash", "key", "value"],
    "what is recursion": ["recursion", "recursive", "function calls itself"],
    "difference between array and linked list": ["array", "linked list", "nodes", "index"],
    "explain depth-first search": ["depth-first", "dfs", "stack", "recursion"],
    "explain breadth-first search": ["breadth-first", "bfs", "queue", "level-order"],
    "what is a binary search tree": ["bst", "left", "right", "node"]
  };

  const correctAnswers = correctMap[normalizedQuestion] || [];
  if (!correctAnswers.length) return 0;

  const ansLower = answer.toLowerCase();
  const matched = correctAnswers.filter((c) => ansLower.includes(c.toLowerCase()));

  if (matched.length === 0) return 0;
  if (matched.length < correctAnswers.length) return 0.5;
  return 1;
}

// 🎯 GENERATE CODING PROBLEM
export async function generateCodingProblem(difficulty = "medium") {
  try {
    const problemPrompt = `Generate a simple coding interview problem for ${difficulty} difficulty.

Return ONLY valid JSON (no markdown):
{
  "title": "Problem title",
  "description": "Problem description with examples",
  "examples": "Example input/output",
  "constraints": "Constraints"
}`;

    let response;
    try {
      response = await ai.models.generateContent({
        model: "models/gemini-2.5-flash",
        contents: problemPrompt,
      });
    } catch {
      response = await ai.models.generateContent({
        model: "models/gemini-2.0-flash",
        contents: problemPrompt,
      });
    }

    const problemText = response?.candidates?.[0]?.content?.parts?.[0]?.text || "{}";
    const jsonMatch = problemText.match(/\{[\s\S]*\}/);
    const problemData = jsonMatch ? JSON.parse(jsonMatch[0]) : {};

    return problemData;
  } catch (err) {
    console.error("❌ Problem generation failed:", err);
    return {
      title: "Two Sum",
      description: "Find two numbers that add up to a target.\nExample: [2,7,11,15], target=9 → [0,1]",
      examples: "Input: nums = [2,7,11,15], target = 9\nOutput: [0,1]",
      constraints: "2 <= nums.length <= 10^4",
    };
  }
}

// 🎯 GENERATE FINAL REPORT
export async function generateFinalReport(history, totalScore, difficulty) {
  try {
    const performanceAnalysis = `
Analyze this interview performance:
Questions answered: ${history.length}
Total score: ${totalScore}
Difficulty: ${difficulty}
Topics covered: ${history.map(h => h.q).join(", ")}

Provide a JSON report with:
{
  "overallPerformance": "excellent/good/average/needs-work",
  "strengths": ["strength1", "strength2"],
  "weaknesses": ["weakness1", "weakness2"],
  "suggestedTopics": ["topic1", "topic2"],
  "nextSteps": "specific advice"
}`;

    let response;
    try {
      response = await ai.models.generateContent({
        model: "models/gemini-2.5-flash",
        contents: performanceAnalysis,
      });
    } catch {
      response = await ai.models.generateContent({
        model: "models/gemini-2.0-flash",
        contents: performanceAnalysis,
      });
    }

    const reportText = response?.candidates?.[0]?.content?.parts?.[0]?.text || "{}";
    const jsonMatch = reportText.match(/\{[\s\S]*\}/);
    const reportData = jsonMatch ? JSON.parse(jsonMatch[0]) : {};

    return {
      overallPerformance: reportData.overallPerformance || "average",
      strengths: reportData.strengths || [],
      weaknesses: reportData.weaknesses || [],
      suggestedTopics: reportData.suggestedTopics || [],
      nextSteps: reportData.nextSteps || "Keep practicing!",
      scorePercentage: ((totalScore / history.length) * 100).toFixed(1),
    };
  } catch (err) {
    console.error("❌ Report generation failed:", err);
    return {
      overallPerformance: "average",
      strengths: ["Participated in interview"],
      weaknesses: ["Could improve on complex topics"],
      suggestedTopics: ["Data Structures", "Algorithms"],
      nextSteps: "Practice with more problems.",
      scorePercentage: ((totalScore / history.length) * 100).toFixed(1),
    };
  }
}

// 🎯 EVALUATE CODE SOLUTION
export async function evaluateCode(code, problemTitle) {
  try {
    const codeEvalPrompt = `Review this code solution for: ${problemTitle}

Code:
${code}

Return ONLY valid JSON:
{
  "isCorrect": true/false,
  "issues": ["issue1", "issue2"],
  "feedback": "detailed feedback"
}`;

    let response;
    try {
      response = await ai.models.generateContent({
        model: "models/gemini-2.5-flash",
        contents: codeEvalPrompt,
      });
    } catch {
      response = await ai.models.generateContent({
        model: "models/gemini-2.0-flash",
        contents: codeEvalPrompt,
      });
    }

    const evalText = response?.candidates?.[0]?.content?.parts?.[0]?.text || "{}";
    const jsonMatch = evalText.match(/\{[\s\S]*\}/);
    const evalData = jsonMatch ? JSON.parse(jsonMatch[0]) : {};

    return {
      isCorrect: evalData.isCorrect || false,
      issues: evalData.issues || [],
      feedback: evalData.feedback || "Try a different approach.",
      score: evalData.isCorrect ? 1 : 0.5,
    };
  } catch (err) {
    console.error("❌ Code evaluation failed:", err);
    return {
      isCorrect: false,
      issues: ["Could not evaluate"],
      feedback: "Please check your code syntax.",
      score: 0,
    };
  }
}
export async function generateFeedback(answer, question) {
  try {
    const feedbackPrompt = `You are an empathetic, experienced tech interviewer providing constructive feedback. Be warm, encouraging, and specific.

Question: ${question}
Candidate's Answer: ${answer}

Analyze this answer as if you're speaking directly to the candidate. Return ONLY valid JSON with this structure:
{
  "strengths": [
    "strength 1 - explain why this was good",
    "strength 2 - explain why this was good"
  ],
  "areas_to_improve": [
    "area 1 - explain how to improve with example",
    "area 2 - explain how to improve with example"
  ],
  "humanly_feedback": "Write 1-2 sentences of encouraging, conversational feedback as if you're speaking to the candidate directly",
  "suggested_approach": "Give a specific, actionable suggestion for how to answer better next time",
  "confidence_level": "high / medium / low based on answer quality"
}

Guidelines:
- Be encouraging and respectful
- Point out specific good points before improvements
- Give concrete examples for improvements
- Sound like a real interviewer, not a bot
- Max 2 strengths and 2 areas to improve`;

    let response;
    try {
      response = await ai.models.generateContent({
        model: "models/gemini-2.5-flash",
        contents: feedbackPrompt,
      });
    } catch {
      response = await ai.models.generateContent({
        model: "models/gemini-2.0-flash",
        contents: feedbackPrompt,
      });
    }

    const feedbackText = response?.candidates?.[0]?.content?.parts?.[0]?.text || "{}";
    
    // Extract JSON from response
    const jsonMatch = feedbackText.match(/\{[\s\S]*\}/);
    const feedbackData = jsonMatch ? JSON.parse(jsonMatch[0]) : {};

    return {
      strengths: feedbackData.strengths || ["You made a good effort"],
      areas_to_improve: feedbackData.areas_to_improve || ["Consider adding more detail"],
      humanly_feedback: feedbackData.humanly_feedback || "Great try! With a bit more practice, you'll nail this.",
      suggested_approach: feedbackData.suggested_approach || "Next time, try to explain your thinking step by step.",
      confidence_level: feedbackData.confidence_level || "medium",
    };
  } catch (err) {
    console.error("❌ Feedback generation failed:", err);
    return {
      strengths: ["You gave it a solid attempt"],
      areas_to_improve: ["Try to be more specific"],
      humanly_feedback: "Good effort! Let's work on being more detailed.",
      suggested_approach: "Break down your answer step by step next time.",
      confidence_level: "medium",
    };
  }
}

// 🎭 INTERVIEWER PERSONAS
const interviewerPersonas = {
  friendly: {
    name: "Friendly Interviewer",
    tone: "warm and encouraging",
    style: "Give positive reinforcement, ask follow-ups conversationally",
    feedbackStyle: "Short, supportive, occasionally give hints",
  },
  faang: {
    name: "FAANG Interviewer",
    tone: "professional and rigorous",
    style: "Expect clear thinking, challenge assumptions, focus on optimization",
    feedbackStyle: "Direct, no fluff, probe for edge cases and complexity analysis",
  },
  dsa: {
    name: "DSA Specialist",
    tone: "technical and precise",
    style: "Focus exclusively on algorithms, complexity, and optimizations",
    feedbackStyle: "Ask for Big-O analysis, time/space trade-offs, alternative approaches",
  },
  rapid: {
    name: "Startup Rapid-Fire",
    tone: "fast-paced and practical",
    style: "Quick questions, prioritize shipping mentality, MVP thinking",
    feedbackStyle: "Quick hits, time-constrained answers, rapid follow-ups",
  },
  behavioral: {
    name: "HR Behavioral",
    tone: "friendly and curious",
    style: "Focus on communication, teamwork, problem-solving approach",
    feedbackStyle: "Listen for clarity, structure, and soft skills",
  },
};

// 📊 ADAPTIVE FEEDBACK ENGINE
export async function generateAdaptiveFeedback(
  answer,
  question,
  history,
  interviewerPersona = "friendly",
  difficulty = "medium"
) {
  try {
    // Analyze answer quality
    const answerLength = answer.trim().split(/\s+/).length;
    const isTinyAnswer = answerLength < 10;
    const isShortAnswer = answerLength < 30;
    const isDetailedAnswer = answerLength > 100;

    // Count technical terms
    const techTerms = [
      "O(n)", "Big-O", "complexity", "trade-off", "edge case", "null",
      "structure", "algorithm", "optimize", "efficient", "collision",
      "recursion", "tree", "graph", "hash", "array", "list", "queue",
      "stack", "sort", "search", "dynamic programming"
    ];
    const techTermCount = techTerms.filter(term => 
      answer.toLowerCase().includes(term.toLowerCase())
    ).length;

    // Get persona details
    const persona = interviewerPersonas[interviewerPersona] || interviewerPersonas.friendly;

    // Build adaptive prompt
    const adaptivePrompt = `
You are a professional technical interviewer with the following persona:

Name: ${persona.name}
Tone: ${persona.tone}
Style: ${persona.style}
Feedback Style: ${persona.feedbackStyle}

---------------------------------------

📋 ANSWER ANALYSIS:
- Answer length: ${answerLength} words
- Answer quality: ${isTinyAnswer ? "TOO SHORT" : isShortAnswer ? "SHORT" : isDetailedAnswer ? "DETAILED" : "ADEQUATE"}
- Technical depth: ${techTermCount} technical terms used
- Question difficulty: ${difficulty}

---------------------------------------

💡 FEEDBACK RULES (CRITICAL):

1. ADAPTIVE DEPTH:
   - If answer < 10 words: Ask for elaboration (not generic praise)
   - If answer is decent: Give specific praise + probe deeper
   - If answer is detailed: Challenge with edge cases or optimizations

2. STRUCTURE EVALUATION (Score 1-5):
   - Clarity: Does the answer follow a logical structure?
   - Conciseness: Is it to-the-point without fluff?
   - Confidence: Does the answer sound authoritative?
   - Technical Correctness: Is the content accurate?

3. FOLLOW-UP QUESTIONS:
   - ALWAYS include a follow-up question (unless interview ending)
   - Follow-up should probe deeper into weakness or extend strength
   - Make it realistic (what a real interviewer would ask)
   - Format: "Follow-up: <your question>"

4. LANGUAGE RULES:
   - NO generic praise like "Great effort!"
   - NO "Let's think about..."
   - USE sharp, direct language
   - USE interviewer shorthand (good start, but…, interesting, expand on…)

5. AVOID COACHING:
   - Don't lecture about what they should have said
   - Focus on what's next (follow-up or next topic)

---------------------------------------

Question asked: ${question}
Candidate answer: ${answer}

Previous performance: ${
  history
    ?.slice(-3)
    ?.map((h) => `Q: ${h.q.substring(0, 50)}... A: [${h.a.length} words]`)
    ?.join("\n") || "First question"
}

---------------------------------------

GENERATE FEEDBACK in this EXACT format:

FEEDBACK:
<Your main feedback (1-2 sentences, sharp and direct)>

STRUCTURE_SCORE:
<1-5, with one-liner explanation>

FOLLOW_UP:
<A realistic follow-up question the interviewer would ask>

NEXT_PROBE:
<What area should be probed next: edge-cases / optimization / clarity / examples>

---------------------------------------

PERSONA ADJUSTMENTS:
- Friendly: Be encouraging but honest
- FAANG: Cut to the chase, focus on rigor
- DSA: Deep dive into complexity
- Rapid: Quick hit, time pressure vibes
- Behavioral: Focus on communication and approach
`;

    let response;
    try {
      response = await ai.models.generateContent({
        model: "models/gemini-2.5-flash",
        contents: adaptivePrompt,
      });
    } catch {
      response = await ai.models.generateContent({
        model: "models/gemini-2.0-flash",
        contents: adaptivePrompt,
      });
    }

    const feedbackText = response?.candidates?.[0]?.content?.parts?.[0]?.text || "";

    // Parse structured feedback
    const parseFeedback = (text) => {
      const feedback = text.match(/FEEDBACK:\n([\s\S]*?)(?=\n\nSTRUCTURE_SCORE:|$)/)?.[1]?.trim() || "";
      const structureScore = parseInt(text.match(/STRUCTURE_SCORE:\n(\d)/)?.[1]) || 3;
      const followUp = text.match(/FOLLOW_UP:\n([\s\S]*?)(?=\n\nNEXT_PROBE:|$)/)?.[1]?.trim() || "";
      const nextProbe = text.match(/NEXT_PROBE:\n([\s\S]*?)$/)?.[1]?.trim() || "";

      return {
        feedback: feedback || "Good response. Keep going.",
        structureScore,
        followUp: followUp || "What about edge cases?",
        nextProbe: nextProbe || "clarity",
      };
    };

    const parsed = parseFeedback(feedbackText);

    return {
      humanly_feedback: parsed.feedback,
      structure_score: parsed.structureScore,
      follow_up_question: parsed.followUp,
      next_probe_area: parsed.nextProbe,
      answer_quality: isTinyAnswer ? "too-short" : isShortAnswer ? "short" : isDetailedAnswer ? "detailed" : "adequate",
      technical_depth: techTermCount,
      persona_used: persona.name,
    };
  } catch (err) {
    console.error("❌ Adaptive feedback generation failed:", err);
    return {
      humanly_feedback: "Good response. What would you optimize?",
      structure_score: 3,
      follow_up_question: "Can you elaborate on that?",
      next_probe_area: "optimization",
      answer_quality: "adequate",
      technical_depth: 0,
      persona_used: "Friendly Interviewer",
    };
  }
}

// 🔥 MAIN GEMINI FUNCTION (UPDATED)
export async function callGemini(answer, history, company = "General", difficulty = "medium") {
  try {
    // 🎯 Company-specific style
    let companyStyle = "";

    if (company === "Google") {
      companyStyle = "Focus on DSA, problem solving, and optimized solutions.";
    } else if (company === "Amazon") {
      companyStyle = "Focus on behavioral + leadership principles + real-world scenarios.";
    } else if (company === "Microsoft") {
      companyStyle = "Focus on clarity, fundamentals, and explanation.";
    } else if (company === "Meta") {
      companyStyle = "Focus on speed, coding, and practical problem solving.";
    } else if (company === "Apple") {
      companyStyle = "Focus on system thinking and clean design.";
    } else {
      companyStyle = "General software engineering interview.";
    }

    // 🎯 Difficulty behavior
    let difficultyGuide = "";

    if (difficulty === "easy") {
      difficultyGuide = "Ask basic concept questions.";
    } else if (difficulty === "medium") {
      difficultyGuide = "Ask DSA and logic-based questions.";
    } else {
      difficultyGuide = "Ask advanced DSA or system design questions.";
    }

    // 🧠 SMART PROMPT
    const prompt = `
You are a professional technical interviewer.

Your job is to conduct a realistic interview based on:
- Company: ${company}
- Difficulty Level: ${difficulty}

---------------------------------------

🎯 INTERVIEW RULES:

1. Ask ONLY ONE question at a time
2. Do NOT repeat previous questions
3. Adapt question difficulty based on candidate performance
4. Keep questions realistic to the company style
5. Progress gradually (easy → medium → hard if user performs well)

---------------------------------------

⏱️ TIME ADAPTATION RULE:

Based on the type of question, assign a recommended answer time:

- Basic concept → 30–45 seconds
- Medium DSA / logic → 60–90 seconds
- Hard problem / system design → 120–180 seconds

Include this time in your response.

---------------------------------------

🎨 OUTPUT FORMAT (STRICT):

Return response in this EXACT format:

Question:
<Well-formatted question with clear structure>

Type:
<Concept / DSA / Coding / System Design>

Difficulty:
<Easy / Medium / Hard>

Expected Time:
<in seconds>

Hints (optional):
- Hint 1
- Hint 2

Examples (for coding questions, include):
Input: <example input>
Output: <example output>

Explanation: <brief explanation of what's expected>

---------------------------------------

💬 FORMATTING RULES:

- Use clean, organized spacing
- Break down multi-part questions into numbered sections
- For coding: Show clear input/output examples
- For concepts: Use bullet points for sub-topics
- Include context and real-world applications when relevant
- Avoid jargon or explain technical terms
- Make questions readable and professional

---------------------------------------

📜 CONVERSATION HISTORY:

${history?.map((h) => `Q: ${h.q}\nA: ${h.a}`).join("\n") || "No previous conversation"}

---------------------------------------

🧑‍💻 CANDIDATE LAST ANSWER:
${answer}

---------------------------------------

Now generate the NEXT question.
`;

    let response;

    // 🔥 PRIMARY MODEL
    try {
      response = await ai.models.generateContent({
        model: "models/gemini-2.5-flash",
        contents: prompt,
      });
    } catch (err) {
      console.log("⚠️ Primary model failed:", err.message);

      // 🔥 FALLBACK MODEL
      try {
        response = await ai.models.generateContent({
          model: "models/gemini-2.0-flash",
          contents: prompt,
        });
      } catch (err2) {
        console.log("❌ All Gemini models failed:", err2.message);

        // 🧯 FALLBACK QUESTIONS
        const asked = history?.map((h) => h.q) || [];
        const remaining = mockQuestions.filter((q) => !asked.includes(q));

        return {
          question:
            remaining[Math.floor(Math.random() * remaining.length)] ||
            "End of interview!",
          type: "Concept",
          difficulty: "Easy",
          expectedTime: 45,
          hints: [],
        };
      }
    }

    const rawResponse =
      response?.candidates?.[0]?.content?.parts?.[0]?.text ||
      "Question:\nTell me about yourself.\n\nType:\nConcept\n\nDifficulty:\nEasy\n\nExpected Time:\n45";

    // Parse the structured response
    const parseStructuredResponse = (text) => {
      const lines = text.split('\n');
      let question = '';
      let type = 'Concept';
      let difficulty = 'Easy';
      let expectedTime = 45;
      let hints = [];

      let currentSection = '';
      let inHints = false;

      for (const line of lines) {
        const trimmed = line.trim();

        if (trimmed.startsWith('Question:')) {
          currentSection = 'question';
          continue;
        } else if (trimmed.startsWith('Type:')) {
          currentSection = 'type';
          continue;
        } else if (trimmed.startsWith('Difficulty:')) {
          currentSection = 'difficulty';
          continue;
        } else if (trimmed.startsWith('Expected Time:')) {
          currentSection = 'time';
          continue;
        } else if (trimmed.startsWith('Hints')) {
          currentSection = 'hints';
          inHints = true;
          continue;
        }

        if (currentSection === 'question' && trimmed && !trimmed.startsWith('---')) {
          question += (question ? '\n' : '') + trimmed;
        } else if (currentSection === 'type' && trimmed) {
          type = trimmed;
        } else if (currentSection === 'difficulty' && trimmed) {
          difficulty = trimmed;
        } else if (currentSection === 'time' && trimmed) {
          expectedTime = parseInt(trimmed) || 45;
        } else if (currentSection === 'hints' && trimmed.startsWith('-')) {
          hints.push(trimmed.substring(1).trim());
        }
      }

      return { question, type, difficulty, expectedTime, hints };
    };

    const { question, type, difficulty: qDifficulty, expectedTime, hints } = parseStructuredResponse(rawResponse);

    // Score evaluation: current question should be the last one in history,
    // because frontend sends updatedHistory with the last answered Q&A pair.
    const currentQuestion = history?.slice(-1)[0]?.q || "";
    const score = evaluateAnswer(answer, currentQuestion);

    // Generate detailed feedback for this answer
    const feedback = await generateFeedback(answer, currentQuestion);

    // Total score across full session history
    const totalScore = (history || []).reduce((sum, entry) => {
      return sum + evaluateAnswer(entry.a, entry.q);
    }, 0);

    // End condition if Gemini returned explicit closure question
    const interviewFinished = question === "End of interview!";

    return {
      question,
      type,
      difficulty: qDifficulty,
      expectedTime,
      hints,
      score,
      feedback,
      totalScore,
      totalQuestions: (history || []).length,
      interviewFinished,
    };

  } catch (err) {
    console.error("❌ Unexpected error:", err);

    return {
      question: "Something went wrong. Let's continue — explain recursion.",
      type: "Concept",
      difficulty: "Easy",
      expectedTime: 45,
      hints: [],
      score: 0,
      feedback: {
        strengths: [],
        weaknesses: [],
        improvement: "Please try again.",
      },
      totalScore: history?.reduce((sum, entry) => sum + evaluateAnswer(entry.a, entry.q), 0) || 0,
      totalQuestions: history?.length || 0,
      interviewFinished: false,
    };
  }
}