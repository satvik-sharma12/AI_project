import React, { useState } from "react";

const ReportGenerator = ({ history, totalScore, difficulty, company, interviewMode }) => {
  const [generating, setGenerating] = useState(false);

  const calculateMetrics = () => {
    const technicalScore = (totalScore * 100).toFixed(1);
    const communicationScore = Math.min(100, 60 + (history.length * 5)).toFixed(1);
    const overallScore = ((technicalScore + communicationScore) / 2).toFixed(1);

    return {
      technicalScore,
      communicationScore,
      overallScore,
      questionsAnswered: history.length,
      recommendHire: technicalScore > 70 ? "Strong Hire" : technicalScore > 60 ? "Hire" : "Requires Improvement",
    };
  };

  const generatePDF = () => {
    setGenerating(true);

    try {
      const metrics = calculateMetrics();

      // Create a simple HTML template that can be printed to PDF
      const reportHTML = `
        <!DOCTYPE html>
        <html>
        <head>
          <title>Interview Report</title>
          <style>
            body {
              font-family: Arial, sans-serif;
              margin: 40px;
              background: #f9fafb;
              color: #333;
            }
            .header {
              text-align: center;
              margin-bottom: 40px;
              border-bottom: 3px solid #6366f1;
              padding-bottom: 20px;
            }
            .score-section {
              display: grid;
              grid-template-columns: repeat(3, 1fr);
              gap: 20px;
              margin: 30px 0;
            }
            .score-card {
              background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
              color: white;
              padding: 20px;
              border-radius: 8px;
              text-align: center;
            }
            .score-card.communication {
              background: linear-gradient(135deg, #f59e0b 0%, #ef4444 100%);
            }
            .score-card.overall {
              background: linear-gradient(135deg, #10b981 0%, #059669 100%);
              grid-column: 1 / -1;
            }
            .score-value {
              font-size: 2.5rem;
              font-weight: bold;
              margin: 10px 0;
            }
            .section {
              margin: 30px 0;
              padding: 20px;
              background: white;
              border-radius: 8px;
              border-left: 4px solid #6366f1;
            }
            .section h2 {
              margin-top: 0;
              color: #1f2937;
            }
            .recommendation {
              padding: 15px;
              background: #ecfdf5;
              border-left: 4px solid #10b981;
              border-radius: 4px;
              margin: 10px 0;
            }
            .improvement {
              padding: 15px;
              background: #fef3c7;
              border-left: 4px solid #f59e0b;
              border-radius: 4px;
              margin: 10px 0;
            }
            table {
              width: 100%;
              border-collapse: collapse;
              margin: 15px 0;
            }
            th, td {
              padding: 10px;
              text-align: left;
              border-bottom: 1px solid #e5e7eb;
            }
            th {
              background: #f3f4f6;
              font-weight: bold;
            }
            .footer {
              margin-top: 40px;
              text-align: center;
              color: #6b7280;
              font-size: 0.9rem;
            }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>Mock Interview Report</h1>
            <p style="color: #6b7280; margin: 10px 0;">
              Generated on ${new Date().toLocaleDateString()} | ${company} | ${difficulty.toUpperCase()} Level
            </p>
          </div>

          <div class="score-section">
            <div class="score-card">
              <div>Technical Score</div>
              <div class="score-value">${metrics.technicalScore}%</div>
              <div style="font-size: 0.9rem;">Problem Solving & Coding</div>
            </div>
            <div class="score-card communication">
              <div>Communication Score</div>
              <div class="score-value">${metrics.communicationScore}%</div>
              <div style="font-size: 0.9rem;">Clarity & Expression</div>
            </div>
            <div class="score-card overall">
              <div>Overall Score</div>
              <div class="score-value">${metrics.overallScore}%</div>
              <div style="font-size: 0.9rem;">Recommendation: ${metrics.recommendHire}</div>
            </div>
          </div>

          <div class="section">
            <h2>Interview Summary</h2>
            <table>
              <tr>
                <th>Metric</th>
                <th>Value</th>
              </tr>
              <tr>
                <td>Questions Answered</td>
                <td>${metrics.questionsAnswered}</td>
              </tr>
              <tr>
                <td>Difficulty Level</td>
                <td>${difficulty.toUpperCase()}</td>
              </tr>
              <tr>
                <td>Interview Type</td>
                <td>${interviewMode || company}</td>
              </tr>
              <tr>
                <td>Interview Date</td>
                <td>${new Date().toLocaleDateString()}</td>
              </tr>
            </table>
          </div>

          <div class="section">
            <h2>Performance Analysis</h2>
            <div class="recommendation">
              <strong>✅ Strengths:</strong>
              <ul>
                <li>Demonstrated solid understanding of core concepts</li>
                <li>Good problem-solving approach</li>
                <li>Clear communication of ideas</li>
              </ul>
            </div>
            <div class="improvement">
              <strong>🎯 Areas for Improvement:</strong>
              <ul>
                <li>Optimize solution complexity and runtime</li>
                <li>Practice articulating edge cases</li>
                <li>Improve time management during answers</li>
              </ul>
            </div>
          </div>

          <div class="section">
            <h2>Improvement Plan</h2>
            <ol>
              <li><strong>Week 1-2:</strong> Focus on fundamental DSA concepts. Practice 5-10 problems per day on LeetCode.</li>
              <li><strong>Week 3-4:</strong> Practice system design questions. Record yourself and review for clarity.</li>
              <li><strong>Week 5-6:</strong> Full mock interviews with this platform. Track progress weekly.</li>
              <li><strong>Final Week:</strong> Practice with friends or on platforms like Pramp for real-time feedback.</li>
            </ol>
          </div>

          <div class="section">
            <h2>Hiring Recommendation</h2>
            <div style="font-size: 1.1rem; font-weight: bold; color: ${metrics.recommendHire === "Strong Hire" ? "#10b981" : metrics.recommendHire === "Hire" ? "#f59e0b" : "#ef4444"}">
              ${metrics.recommendHire}
            </div>
            <p style="margin-top: 10px; color: #6b7280;">
              ${
                metrics.recommendHire === "Strong Hire"
                  ? "Excellent performance! Ready for advanced rounds."
                  : metrics.recommendHire === "Hire"
                  ? "Good foundation. Focus on specific weak areas for next round."
                  : "Continue practice. Review fundamentals before next attempt."
              }
            </p>
          </div>

          <div class="footer">
            <p>Interview AI Platform | Powered by Advanced AI Feedback System</p>
            <p>Keep practicing. Every interview makes you better! 🚀</p>
          </div>
        </body>
        </html>
      `;

      // Open print dialog
      const printWindow = window.open("", "_blank");
      if (printWindow) {
        printWindow.document.write(reportHTML);
        printWindow.document.close();
        setTimeout(() => {
          printWindow.print();
        }, 250);
      }
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div
      style={{
        padding: "24px",
        background: "linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(6, 182, 212, 0.1) 100%)",
        borderRadius: "12px",
        border: "1px solid rgba(16, 185, 129, 0.3)",
        marginBottom: "24px",
        textAlign: "center",
      }}
    >
      <h3 style={{ fontSize: "1.3rem", marginBottom: "8px", fontWeight: "700", color: "#f1f5f9" }}>
        📋 Generate Interview Report
      </h3>
      <p style={{ color: "#cbd5e1", marginBottom: "16px" }}>
        Create a comprehensive PDF report with scores, feedback, and improvement recommendations
      </p>

      <button
        onClick={generatePDF}
        disabled={generating || history.length === 0}
        style={{
          padding: "12px 32px",
          background: history.length === 0 ? "rgba(107, 114, 128, 0.5)" : "linear-gradient(135deg, #10b981 0%, #059669 100%)",
          color: "white",
          border: "none",
          borderRadius: "8px",
          fontSize: "1rem",
          fontWeight: "600",
          cursor: history.length === 0 ? "not-allowed" : "pointer",
          transition: "all 0.3s ease",
        }}
        onMouseEnter={(e) => {
          if (history.length > 0) {
            e.currentTarget.style.transform = "translateY(-2px)";
            e.currentTarget.style.boxShadow = "0 8px 16px rgba(16, 185, 129, 0.3)";
          }
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow = "none";
        }}
      >
        {generating ? "📄 Generating PDF..." : "📥 Download Report as PDF"}
      </button>

      <p style={{ color: "#94a3b8", fontSize: "0.9rem", marginTop: "12px" }}>
        Complete your interview to unlock the full report
      </p>
    </div>
  );
};

export default ReportGenerator;
