// src/components/Interview.js
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

// Use local backend in dev; override with env var when needed.
const BACKEND_URL =
  process.env.REACT_APP_BACKEND_URL || "http://localhost:3000/interview";
const QUESTION_TIME = 60;
const CODING_ROUND_AFTER = 3; // Start coding round after 3 questions

const Interview = () => {
  const navigate = useNavigate();
  const [messages, setMessages] = useState([
    { type: "ai", text: "Hey there! 👋 Welcome to InterviewAI. I'm your interviewer for today. We'll work through some questions together, and I'll give you detailed feedback on each answer. Feel free to take your time and think through your responses. Let's get started!" },
  ]);
  const [history, setHistory] = useState([]);
  const [answerInput, setAnswerInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [totalScore, setTotalScore] = useState(0);
  const [typing, setTyping] = useState(false);
  const [timeLeft, setTimeLeft] = useState(QUESTION_TIME);

  // 🔥 NEW STATES
  const [company, setCompany] = useState("Google");
  const [difficulty, setDifficulty] = useState("medium");
  const [interviewerPersona, setInterviewerPersona] = useState("friendly");
  const [inCodingRound, setInCodingRound] = useState(false);
  const [codingProblem, setCodingProblem] = useState(null);
  const [codeInput, setCodeInput] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [useVoice, setUseVoice] = useState(false);
  const [showFinalReport, setShowFinalReport] = useState(false);
  const [interviewRole, setInterviewRole] = useState("SWE");
  const [isCodingQuestion, setIsCodingQuestion] = useState(false);
  const [codeLanguage, setCodeLanguage] = useState("javascript");
  const [codeSubmitted, setCodeSubmitted] = useState(false);
  const [recognitionRef, setRecognitionRef] = useState(null);
  const [speechSynthesisRate, setSpeechSynthesisRate] = useState(0.9);
  const [listeningConfidence, setListeningConfidence] = useState(0);

  // Load setup data from localStorage
  useEffect(() => {
    const setupData = localStorage.getItem('interviewSetup');
    if (setupData) {
      const { company: savedCompany, difficulty: savedDifficulty, useVoice: savedUseVoice } = JSON.parse(setupData);
      setCompany(savedCompany);
      setDifficulty(savedDifficulty);
      setUseVoice(savedUseVoice);
    }
  }, []);

  // ⏱️ Timer (PAUSES when loading or typing, but NOT when listening)
  useEffect(() => {
    if (timeLeft === 0 || loading || typing || isListening) return;

    const timer = setTimeout(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft, loading, typing, isListening]);

  // ⏱️ Handle time up
  useEffect(() => {
    if (timeLeft === 0 && !loading && !typing && !isListening) {
      handleTimeUp();
    }
  }, [timeLeft, isListening]);

  const handleTimeUp = () => {
    sendAnswer(true);
  };

  // Helper to submit answer directly without relying on answerInput state
  const submitAnswerDirect = async (answer) => {
    const userAnswer = answer.trim() || "(No answer - time up)";
    
    setMessages((prev) => [...prev, { type: "user", text: userAnswer }]);
    setLoading(true);
    setTyping(true);

    const currentQuestion =
      messages.filter((m) => m.type === "ai").slice(-1)[0]?.text;

    const updatedHistory = [...history, { q: currentQuestion, a: userAnswer }];

    try {
      console.log("[Interview] sending voice answer", { userAnswer });
      const res = await fetch(BACKEND_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          answer: userAnswer,
          history: updatedHistory,
          company,
          difficulty,
          interviewRole,
          interviewerPersona,
        }),
      });

      const data = await res.json();
      console.log("[Interview] response data", data);

      setHistory((prev) => [
        ...prev,
        { q: currentQuestion, a: userAnswer, score: data.score ?? 0 },
      ]);

      setTotalScore((prev) => data.totalScore ?? prev);

      setTimeout(() => {
        setTyping(false);

        // Display feedback for the answer
        if (data.feedback) {
          let feedbackText = "";
          
          if (data.feedback.humanly_feedback) {
            feedbackText += `💬 ${data.feedback.humanly_feedback}\n`;
          }
          
          if (data.feedback.structure_score) {
            feedbackText += `\n📊 Structure Score: ${data.feedback.structure_score}/5`;
          }
          
          if (data.feedback.follow_up_question) {
            feedbackText += `\n\n❓ Follow-up: ${data.feedback.follow_up_question}`;
          }
          
          if (data.feedback.strengths?.length > 0) {
            feedbackText += "\n\n✅ What went well:\n" + data.feedback.strengths.map(s => `• ${s}`).join("\n");
          }
          
          if (data.feedback.areas_to_improve?.length > 0) {
            feedbackText += "\n\n🎯 Areas to improve:\n" + data.feedback.areas_to_improve.map(w => `• ${w}`).join("\n");
          }
          
          if (data.feedback.suggested_approach) {
            feedbackText += `\n\n💡 Suggested approach:\n${data.feedback.suggested_approach}`;
          }

          if (data.feedback.confidence_level) {
            const confidenceEmoji = {
              'high': '🚀',
              'medium': '⚡',
              'low': '📈'
            };
            feedbackText += `\n${confidenceEmoji[data.feedback.confidence_level] || '⚡'} Confidence: ${data.feedback.confidence_level}`;
          }

          setMessages((prev) => [...prev, { type: "feedback", text: feedbackText }]);
        }
        
        // Add follow-up question as AI message if available
        if (data.followUpQuestion) {
          setTimeout(() => {
            setMessages((prev) => [...prev, { type: "ai", text: data.followUpQuestion }]);
          }, 800);
        }

        if (data.interviewFinished) {
          setMessages((prev) => [
            ...prev,
            {
              type: "ai",
              text: `Interview finished! Final Score: ${(
                (data.totalQuestions ? (data.totalScore / data.totalQuestions) : 0) *
                100
              ).toFixed(2)}%`,
            },
          ]);

          fetch(`${BACKEND_URL}/final-report`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              history: updatedHistory,
              totalScore: data.totalScore,
              difficulty,
            }),
          })
            .then((res) => res.json())
            .then((report) => {
              localStorage.setItem("interviewReport", JSON.stringify(report));
              localStorage.setItem("interviewFinished", "true");
              setTimeout(() => navigate("/report"), 1500);
            });
        } else if (data.isCodingQuestion) {
          setMessages((prev) => [...prev, { type: "ai", text: data.nextQuestion }]);
          setIsCodingQuestion(true);
          setTimeLeft(data.expectedTime || 300);
        } else {
          // Check if this is a coding question
          const isCoding = data.type && data.type.toLowerCase().includes("coding");
          setIsCodingQuestion(isCoding);
          setCodeSubmitted(false);
          setCodeInput("");

          // Format the question with metadata as structured data
          const questionData = {
            text: data.question || data.nextQuestion || "Question not loaded",
            type: data.type,
            difficulty: data.difficulty,
            timeLimit: QUESTION_TIME,
            hints: data.hints || [],
          };

          console.log("[Interview] Question Data:", questionData);

          setMessages((prev) => [
            ...prev,
            { type: "question", data: questionData },
          ]);

          // 🔊 Voice - only speak the question text, not metadata
          if ("speechSynthesis" in window && useVoice) {
            const speech = new SpeechSynthesisUtterance(data.question);
            
            // Make voice more human-like
            const voices = window.speechSynthesis.getVoices();
            const preferredVoice = voices.find(v => v.name.includes("Google UK")) || 
                                 voices.find(v => v.name.includes("Victoria")) ||
                                 voices.find(v => v.name.includes("Samantha")) ||
                                 voices[0];
            
            speech.voice = preferredVoice;
            speech.rate = 0.9;
            speech.pitch = 1.1;
            speech.volume = 0.8;
            
            // Start timer AFTER AI finishes speaking
            speech.onend = () => {
              console.log("[Interview] AI finished speaking, starting timer");
              setTimeLeft(QUESTION_TIME);
            };
            
            window.speechSynthesis.speak(speech);
            } else {
            // If voice disabled, set timer immediately
            setTimeLeft(QUESTION_TIME);
          }
        }

        setLoading(false);
        setAnswerInput("");
      }, 500);
    } catch (error) {
      console.error("[Interview] error sending answer", error);
      setLoading(false);
      setTyping(false);
      setAnswerInput("");
    }
  };

  const sendAnswer = async (auto = false) => {
    if (!answerInput.trim() && !auto) return;

    const userAnswer = auto ? "(No answer - time up)" : answerInput;
    setAnswerInput("");

    setMessages((prev) => [...prev, { type: "user", text: userAnswer }]);

    setLoading(true);
    setTyping(true);

    const currentQuestion =
      messages.filter((m) => m.type === "ai").slice(-1)[0]?.text;

    const updatedHistory = [...history, { q: currentQuestion, a: userAnswer }];

    try {
      console.log("[Interview] sending answer", { userAnswer, company, difficulty, updatedHistory, url: BACKEND_URL });
      const res = await fetch(BACKEND_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          answer: userAnswer,
          history: updatedHistory,
          company,
          difficulty,
          interviewRole,
          interviewerPersona,
        }),
      });

      console.log("[Interview] response status", res.status, res.statusText);
      const data = await res.json();
      console.log("[Interview] response data", data);

      setHistory((prev) => [
        ...prev,
        { q: currentQuestion, a: userAnswer, score: data.score ?? 0 },
      ]);

      setTotalScore((prev) => {
        return data.totalScore ?? prev;
      });

      setTimeout(() => {
        setTyping(false);

        // Display feedback for the answer
        if (data.feedback) {
          let feedbackText = "";
          
          // Humanly feedback
          if (data.feedback.humanly_feedback) {
            feedbackText += `💬 ${data.feedback.humanly_feedback}\n`;
          }
          
          if (data.feedback.strengths?.length > 0) {
            feedbackText += "\n✅ What went well:\n" + data.feedback.strengths.map(s => `• ${s}`).join("\n");
          }
          
          if (data.feedback.areas_to_improve?.length > 0) {
            feedbackText += "\n🎯 Areas to improve:\n" + data.feedback.areas_to_improve.map(w => `• ${w}`).join("\n");
          }
          
          if (data.feedback.suggested_approach) {
            feedbackText += `\n💡 Suggested approach:\n${data.feedback.suggested_approach}`;
          }

          if (data.feedback.confidence_level) {
            const confidenceEmoji = {
              'high': '🚀',
              'medium': '⚡',
              'low': '📈'
            };
            feedbackText += `\n${confidenceEmoji[data.feedback.confidence_level] || '⚡'} Confidence: ${data.feedback.confidence_level}`;
          }

          setMessages((prev) => [...prev, { type: "feedback", text: feedbackText }]);
        }

        if (data.interviewFinished) {
          setMessages((prev) => [
            ...prev,
            {
              type: "ai",
              text: `Interview finished! Final Score: ${(
                (data.totalQuestions ? (data.totalScore / data.totalQuestions) : 0) *
                100
              ).toFixed(2)}%`,
            },
          ]);

          // Fetch final report
          fetch(`${BACKEND_URL}/final-report`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              history: updatedHistory,
              totalScore: data.totalScore,
              difficulty,
            }),
          })
            .then((res) => res.json())
            .then((report) => {
              // Navigate to report page with data
              navigate("/report", { state: { reportData: report } });
            })
            .catch((err) => console.error("Failed to generate report:", err));
        } else if (history.length >= CODING_ROUND_AFTER && !inCodingRound) {
          // Switch to coding round
          setInCodingRound(true);
          setMessages((prev) => [...prev, { type: "ai", text: "Great! Now let's move to the coding challenge." }]);
          
          // Fetch coding problem
          fetch(`${BACKEND_URL}/coding-problem?difficulty=${difficulty}`)
            .then((res) => res.json())
            .then((problem) => {
              setCodingProblem(problem);
              setMessages((prev) => [
                ...prev,
                {
                  type: "coding",
                  text: `📝 Problem: ${problem.title}\n\n${problem.description}\n\nExamples:\n${problem.examples}\n\nConstraints: ${problem.constraints}`,
                },
              ]);
            })
            .catch((err) => {
              console.error("Failed to fetch problem:", err);
              setMessages((prev) => [...prev, { type: "ai", text: "Let's continue with more questions." }]);
            });
        } else {
          // Check if this is a coding question
          const isCoding = data.type && data.type.toLowerCase().includes("coding");
          setIsCodingQuestion(isCoding);
          setCodeSubmitted(false);
          setCodeInput("");

          // Format the question with metadata as structured data
          const questionData = {
            text: data.question || data.nextQuestion || "Question not loaded",
            type: data.type,
            difficulty: data.difficulty,
            timeLimit: data.expectedTime || QUESTION_TIME,
            hints: data.hints || [],
          };

          console.log("[Interview] Question Data (coding):", questionData);

          setMessages((prev) => [
            ...prev,
            { type: "question", data: questionData },
          ]);

          // 🔊 Voice - only speak the question text, not metadata
          if ("speechSynthesis" in window && useVoice) {
            const speech = new SpeechSynthesisUtterance(data.question);
            
            // Make voice more human-like
            const voices = window.speechSynthesis.getVoices();
            const preferredVoice = voices.find(v => v.name.includes("Google UK")) || 
                                 voices.find(v => v.name.includes("Victoria")) ||
                                 voices.find(v => v.name.includes("Samantha")) ||
                                 voices[0];
            
            speech.voice = preferredVoice;
            speech.rate = 0.9; // Slightly slower for clarity
            speech.pitch = 1.1; // Slightly higher pitch for friendliness
            speech.volume = 0.8;
            
            // Start timer AFTER AI finishes speaking
            speech.onend = () => {
              console.log("[Interview] AI finished speaking, starting timer");
              setTimeLeft(QUESTION_TIME);
            };
            
            window.speechSynthesis.speak(speech);
          } else {
            // If voice disabled, set timer immediately
            setTimeLeft(QUESTION_TIME);
          }
        }

        setLoading(false);
      }, 1000);
    } catch (err) {
      console.error(err);
      setLoading(false);
      setTyping(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendAnswer();
    }
  };

  const submitCode = () => {
    if (!codeInput.trim()) return;

    setMessages((prev) => [...prev, { type: "code", text: codeInput }]);
    setCodeInput("");
    setLoading(true);

    fetch(`${BACKEND_URL}/evaluate-code`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        code: codeInput,
        problemTitle: codingProblem?.title || "Coding Problem",
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        const evaluation = `${data.isCorrect ? "✅ Correct!" : "❌ Needs Work"}\n\nFeedback: ${data.feedback}\n\nScore: ${(data.score * 100).toFixed(0)}%`;
        setMessages((prev) => [...prev, { type: "feedback", text: evaluation }]);
        setTotalScore((prev) => prev + data.score);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setMessages((prev) => [...prev, { type: "feedback", text: "Error evaluating code. Please try again." }]);
        setLoading(false);
      });
  };

  // 🎤 VOICE INTERVIEW
  const startVoiceInput = () => {
    if (!("webkitSpeechRecognition" in window) && !("SpeechRecognition" in window)) {
      alert("Voice input not supported in your browser. Try Chrome or Edge.");
      return;
    }

    const SpeechRecognition = window.webkitSpeechRecognition || window.SpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.continuous = true; // Keep listening for longer inputs
    recognition.interimResults = true; // Show partial results
    recognition.lang = "en-US";

    let finalTranscript = "";

    recognition.onstart = () => {
      setIsListening(true);
      setListeningConfidence(0.5);
      setAnswerInput("🎤 Listening...");
      setTyping(true);
    };

    recognition.onresult = (event) => {
      let interimTranscript = "";
      let maxConfidence = 0;

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        const confidence = event.results[i][0].confidence;

        // Track max confidence for visual feedback
        if (confidence > maxConfidence) {
          maxConfidence = confidence;
        }

        if (event.results[i].isFinal) {
          finalTranscript += transcript + " ";
        } else {
          interimTranscript += transcript;
        }
      }

      // Update listening confidence visualization
      setListeningConfidence(Math.max(maxConfidence, 0.3));

      // Show interim results while speaking
      const displayText = finalTranscript + interimTranscript;
      setAnswerInput(displayText || "🎤 Listening...");
    };

    recognition.onend = () => {
      setIsListening(false);
      setListeningConfidence(0);
      if (finalTranscript.trim()) {
        // Auto-submit voice answer immediately using the direct handler
        submitAnswerDirect(finalTranscript.trim());
      } else {
        setTyping(false);
      }
    };

    recognition.onerror = (event) => {
      console.error("Speech recognition error:", event.error);
      // Don't show error for "aborted" errors (user stopped listening)
      if (event.error !== "aborted") {
        setAnswerInput("❌ Error listening. Please try again.");
      }
      setIsListening(false);
      setListeningConfidence(0);
    };

    recognition.start();
    setRecognitionRef(recognition);
  };

  const stopVoiceInput = () => {
    try {
      if (recognitionRef) {
        recognitionRef.abort();
      }
    } catch (err) {
      console.log("Stop listening error (ignored):", err);
    } finally {
      setIsListening(false);
      setListeningConfidence(0);
    }
  };

  return (
    <div
      style={{
        background: "linear-gradient(135deg, #0f172a 0%, #1a0e3a 50%, #020617 100%)",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        color: "#e2e8f0",
        fontFamily: "Inter, sans-serif",
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: "20px",
          textAlign: "center",
          fontWeight: "700",
          fontSize: "24px",
          background: "rgba(255,255,255,0.05)",
          backdropFilter: "blur(10px)",
          borderBottom: "1px solid rgba(99, 102, 241, 0.2)",
          letterSpacing: "0.5px",
          position: "relative",
        }}
      >
        <button
          onClick={() => navigate("/")}
          style={{
            position: "absolute",
            left: "20px",
            top: "50%",
            transform: "translateY(-50%)",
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
          ← Back
        </button>
        ✨ AI Interview Master
      </div>

      {/* Controls Section */}
      <div
        style={{
          padding: "16px",
          display: "flex",
          gap: "12px",
          justifyContent: "center",
          alignItems: "center",
          flexWrap: "wrap",
          background: "rgba(255,255,255,0.02)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <select
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        >
          <option>Google</option>
          <option>Amazon</option>
          <option>Microsoft</option>
          <option>Meta</option>
          <option>Apple</option>
        </select>

        <select
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
        >
          <option value="easy">Easy</option>
          <option value="medium">Medium</option>
          <option value="hard">Hard</option>
        </select>

        <button
          onClick={() => setUseVoice(!useVoice)}
          style={{
            background: useVoice ? "#ef4444" : "rgba(255,255,255,0.1)",
            padding: "8px 16px",
            fontSize: "12px",
          }}
        >
          {useVoice ? "🎤 Voice ON" : "🎙️ Voice OFF"}
        </button>

        <div className="score-badge">
          {company} • {difficulty.toUpperCase()} • Score: {totalScore.toFixed(1)}
        </div>
      </div>

      {/* Chat Messages */}
      <div
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "24px",
          display: "flex",
          flexDirection: "column",
          gap: "12px",
        }}
      >


        {messages.map((msg, i) => {
          if (msg.type === "question" && msg.data) {
            return (
              <div key={i} className="message question-card">
                <div className="question-main">
                  <p className="question-text">{msg.data.text || "Question loading..."}</p>
                </div>
                <div className="question-metadata">
                  {msg.data.type && (
                    <span className="meta-badge type-badge">
                      <span className="emoji">📋</span> {msg.data.type}
                    </span>
                  )}
                  {msg.data.difficulty && (
                    <span className={`meta-badge difficulty-badge difficulty-${msg.data.difficulty.toLowerCase()}`}>
                      <span className="emoji">🎯</span> {msg.data.difficulty}
                    </span>
                  )}
                  <span className="meta-badge time-badge">
                    <span className="emoji">⏱️</span> {msg.data.timeLimit}s
                  </span>
                </div>
                {msg.data.hints && msg.data.hints.length > 0 && (
                  <div className="question-hints">
                    <div className="hints-title">💡 Hints:</div>
                    {msg.data.hints.map((hint, idx) => (
                      <div key={idx} className="hint-item">• {hint}</div>
                    ))}
                  </div>
                )}
              </div>
            );
          }
          return (
            <div key={i} className={`message ${msg.type}`}>
              {msg.text}
            </div>
          );
        })}

        {typing && (
          <div className="typing-indicator">
            <div className="typing-dot"></div>
            <div className="typing-dot"></div>
            <div className="typing-dot"></div>
          </div>
        )}
      </div>

      {/* Timer Section */}
      <div style={{ padding: "16px", background: "rgba(255,255,255,0.02)", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", marginBottom: "8px", fontWeight: "500" }}>
          <span>Time Remaining</span>
          <span style={{ color: timeLeft <= 10 ? "#f43f5e" : "#22d3ee", fontWeight: "600" }}>
            {timeLeft}s
          </span>
        </div>

        <div className="timer-bar">
          <div
            className="timer-fill"
            style={{
              width: `${(timeLeft / QUESTION_TIME) * 100}%`,
              background:
                timeLeft <= 10
                  ? "linear-gradient(90deg, #f43f5e, #fb7185)"
                  : "linear-gradient(90deg, #22d3ee, #6366f1)",
            }}
          />
        </div>
      </div>

      {/* Input Area - Dynamic based on question type */}
      {isCodingQuestion ? (
        <div style={{ display: "flex", flexDirection: "column", padding: "16px", gap: "10px", background: "rgba(255,255,255,0.02)" }}>
          {/* Language Selector */}
          <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            <label style={{ color: "#94a3b8", fontSize: "14px", fontWeight: "500" }}>
              Language:
            </label>
            <select
              value={codeLanguage}
              onChange={(e) => setCodeLanguage(e.target.value)}
              disabled={codeSubmitted || loading}
              style={{
                padding: "8px 12px",
                borderRadius: "6px",
                border: "1px solid rgba(255,255,255,0.12)",
                background: "rgba(99, 102, 241, 0.1)",
                color: "#e2e8f0",
                fontSize: "13px",
                cursor: "pointer",
              }}
            >
              <option value="javascript">JavaScript</option>
              <option value="python">Python</option>
              <option value="java">Java</option>
              <option value="cpp">C++</option>
              <option value="csharp">C#</option>
              <option value="go">Go</option>
              <option value="rust">Rust</option>
              <option value="typescript">TypeScript</option>
            </select>
          </div>

          {/* Code Editor Terminal */}
          <div style={{
            border: "1px solid rgba(99, 102, 241, 0.3)",
            borderRadius: "8px",
            background: "rgba(15, 23, 42, 0.8)",
            padding: "12px",
            fontFamily: "'Courier New', 'Monaco', monospace",
          }}>
            {/* Terminal Header */}
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              marginBottom: "12px",
              paddingBottom: "8px",
              borderBottom: "1px solid rgba(255,255,255,0.1)",
            }}>
              <div style={{
                display: "flex",
                gap: "6px",
              }}>
                <div style={{
                  width: "12px",
                  height: "12px",
                  borderRadius: "50%",
                  background: "#ef4444",
                }}/>
                <div style={{
                  width: "12px",
                  height: "12px",
                  borderRadius: "50%",
                  background: "#f59e0b",
                }}/>
                <div style={{
                  width: "12px",
                  height: "12px",
                  borderRadius: "50%",
                  background: "#10b981",
                }}/>
              </div>
              <span style={{
                color: "#94a3b8",
                fontSize: "12px",
                fontWeight: "500",
                marginLeft: "8px",
              }}>
                💻 Code Editor - {codeLanguage.toUpperCase()}
              </span>
            </div>

            {/* Code Textarea */}
            <textarea
              value={codeInput}
              onChange={(e) => setCodeInput(e.target.value)}
              placeholder={`Write your ${codeLanguage.toUpperCase()} code here...`}
              disabled={codeSubmitted || loading}
              style={{
                width: "100%",
                minHeight: "150px",
                maxHeight: "300px",
                padding: "12px",
                borderRadius: "6px",
                border: "1px solid rgba(255,255,255,0.1)",
                background: "rgba(0, 0, 0, 0.3)",
                color: "#10b981",
                fontSize: "13px",
                fontFamily: "'Courier New', 'Monaco', monospace",
                lineHeight: "1.5",
                resize: "vertical",
                outline: "none",
              }}
            />
          </div>

          {/* Code Stats */}
          <div style={{
            display: "flex",
            gap: "16px",
            fontSize: "12px",
            color: "#94a3b8",
          }}>
            <span>Lines: {codeInput.split('\n').length}</span>
            <span>Characters: {codeInput.length}</span>
          </div>

          {/* Submit Button */}
          <div style={{ display: "flex", gap: "10px" }}>
            <button 
              onClick={submitCode} 
              disabled={loading || codeSubmitted}
              style={{ 
                flex: 1,
                background: codeSubmitted ? "rgba(107, 114, 128, 0.5)" : "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
                color: "white",
                padding: "10px",
                fontWeight: "600",
                cursor: codeSubmitted ? "not-allowed" : "pointer",
              }}
            >
              {loading ? "🔄 Evaluating..." : codeSubmitted ? "✅ Code Submitted" : "▶️ Submit Code"}
            </button>
            {codeSubmitted && (
              <button 
                onClick={() => {
                  setCodeSubmitted(false);
                  setCodeInput("");
                }}
                style={{ 
                  padding: "10px 16px",
                  background: "rgba(255,255,255,0.1)",
                  color: "#94a3b8",
                  border: "1px solid rgba(255,255,255,0.2)",
                  borderRadius: "6px",
                  cursor: "pointer",
                }}
              >
                Reset
              </button>
            )}
          </div>
        </div>
      ) : inCodingRound ? (
        <div style={{ display: "flex", flexDirection: "column", padding: "16px", gap: "10px", background: "rgba(255,255,255,0.02)" }}>
          <textarea
            value={codeInput}
            onChange={(e) => setCodeInput(e.target.value)}
            placeholder="Enter your code here..."
            disabled={loading}
            style={{
              flex: 1,
              minHeight: "120px",
              padding: "12px",
              borderRadius: "8px",
              border: "1px solid rgba(255,255,255,0.12)",
              background: "rgba(255,255,255,0.05)",
              color: "white",
              fontSize: "12px",
              fontFamily: "'Courier New', monospace",
              resize: "vertical",
            }}
          />
          <div style={{ display: "flex", gap: "10px" }}>
            <button onClick={submitCode} disabled={loading} style={{ flex: 1 }}>
              {loading ? "Evaluating..." : "Submit Code"}
            </button>
          </div>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", padding: "16px", gap: "10px", background: "rgba(255,255,255,0.02)" }}>
          {/* Input with listening indicator */}
          <div style={{ position: "relative" }}>
            <input
              type="text"
              value={answerInput}
              onChange={(e) => setAnswerInput(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Type your answer..."
              disabled={loading || isListening}
              style={{
                width: "100%",
                padding: "12px 16px",
                borderRadius: "8px",
                border: isListening ? "2px solid #10b981" : "1px solid rgba(255,255,255,0.12)",
                background: "rgba(255,255,255,0.05)",
                color: "#e2e8f0",
                fontSize: "14px",
                outline: "none",
                boxShadow: isListening ? "0 0 12px rgba(16, 185, 129, 0.3)" : "none",
                transition: "all 0.3s ease",
              }}
            />
            
            {/* Listening confidence bar */}
            {isListening && (
              <div style={{
                position: "absolute",
                bottom: "0",
                left: "0",
                right: "0",
                height: "3px",
                background: "rgba(16, 185, 129, 0.2)",
                borderRadius: "0 0 8px 8px",
                overflow: "hidden",
              }}>
                <div style={{
                  height: "100%",
                  width: `${listeningConfidence * 100}%`,
                  background: "linear-gradient(90deg, #10b981, #34d399)",
                  animation: "pulse 1s ease-in-out infinite",
                  transition: "width 0.2s ease",
                }}/>
              </div>
            )}
          </div>

          {/* Voice buttons */}
          <div style={{ display: "flex", gap: "10px" }}>
            {useVoice && (
              <>
                {!isListening ? (
                  <button
                    onClick={startVoiceInput}
                    disabled={loading}
                    style={{
                      flex: 1,
                      padding: "10px",
                      background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
                      color: "white",
                      border: "none",
                      borderRadius: "6px",
                      cursor: "pointer",
                      fontWeight: "600",
                      transition: "all 0.3s ease",
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.transform = "translateY(-2px)";
                      e.target.style.boxShadow = "0 4px 12px rgba(16, 185, 129, 0.3)";
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = "translateY(0)";
                      e.target.style.boxShadow = "none";
                    }}
                  >
                    🎤 Speak
                  </button>
                ) : (
                  <>
                    <button
                      onClick={stopVoiceInput}
                      style={{
                        flex: 1,
                        padding: "10px",
                        background: "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)",
                        color: "white",
                        border: "none",
                        borderRadius: "6px",
                        cursor: "pointer",
                        fontWeight: "600",
                        animation: "pulse 1s ease-in-out infinite",
                      }}
                    >
                      ⏹️ Stop Listening
                    </button>
                  </>
                )}
              </>
            )}
            
            <button 
              onClick={sendAnswer} 
              disabled={loading || isListening}
              style={{
                flex: useVoice ? 1 : 2,
                padding: "10px",
                background: loading || isListening ? "rgba(107, 114, 128, 0.5)" : "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
                color: "white",
                border: "none",
                borderRadius: "6px",
                cursor: loading || isListening ? "not-allowed" : "pointer",
                fontWeight: "600",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                if (!loading && !isListening) {
                  e.target.style.transform = "translateY(-2px)";
                  e.target.style.boxShadow = "0 4px 12px rgba(99, 102, 241, 0.3)";
                }
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = "translateY(0)";
                e.target.style.boxShadow = "none";
              }}
            >
              {loading ? "Sending..." : "Send"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Interview;