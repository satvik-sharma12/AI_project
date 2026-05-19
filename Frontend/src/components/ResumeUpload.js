import React, { useState, useEffect } from "react";

const ResumeUpload = ({ onResumeProcessed }) => {
  const [uploading, setUploading] = useState(false);
  const [extractedData, setExtractedData] = useState(null);
  const [error, setError] = useState("");
  const [fileName, setFileName] = useState("");

  // Load saved resume data from localStorage on component mount
  useEffect(() => {
    const savedResume = localStorage.getItem("resumeData");
    if (savedResume) {
      try {
        setExtractedData(JSON.parse(savedResume));
      } catch (err) {
        console.error("Error loading saved resume:", err);
      }
    }
  }, []);

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError("");
    setFileName(file.name);

    try {
      let text = "";

      // Handle different file types
      if (file.type === "application/pdf" || file.name.endsWith(".pdf")) {
        text = await extractTextFromPDF(file);
      } else if (file.type.includes("word") || file.name.endsWith(".docx")) {
        text = await extractTextFromDOCX(file);
      } else {
        // Plain text file
        text = await file.text();
      }

      if (!text || text.trim().length === 0) {
        throw new Error("Could not extract text from file");
      }

      // Extract information
      const extracted = {
        fileName: file.name,
        uploadedAt: new Date().toLocaleString(),
        skills: extractSkills(text),
        projects: extractProjects(text),
        experience: extractExperience(text),
        techStack: extractTechStack(text),
        education: extractEducation(text),
        summary: text.substring(0, 300),
      };

      setExtractedData(extracted);
      localStorage.setItem("resumeData", JSON.stringify(extracted));
      if (onResumeProcessed) onResumeProcessed(extracted);
    } catch (err) {
      setError(`Failed to process resume: ${err.message}. Try a plain text file or ensure PDF is valid.`);
      console.error("Resume upload error:", err);
    } finally {
      setUploading(false);
    }
  };

  const extractTextFromPDF = async (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = async (e) => {
        try {
          const data = new Uint8Array(e.target.result);
          // Try to extract text from PDF using a simple method
          const text = data.map((b) => String.fromCharCode(b)).join("");
          
          // Extract readable text (basic approach)
          const readableText = text
            .match(/BT[\s\S]*?ET/g)
            ?.join(" ")
            .replace(/[<>()[\]{}%]/g, " ")
            .replace(/\s+/g, " ")
            .trim() || text.substring(0, 2000);

          if (readableText.length > 50) {
            resolve(readableText);
          } else {
            reject(new Error("PDF appears to be empty or unreadable"));
          }
        } catch (err) {
          reject(err);
        }
      };
      reader.onerror = () => reject(new Error("Failed to read file"));
      reader.readAsArrayBuffer(file);
    });
  };

  const extractTextFromDOCX = async (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = async (e) => {
        try {
          const data = new Uint8Array(e.target.result);
          const text = data.map((b) => String.fromCharCode(b)).join("");
          
          // Extract text from DOCX (it's a ZIP file)
          const wordTextMatch = text.match(/<w:t[^>]*>([^<]+)<\/w:t>/g);
          const extracted = wordTextMatch
            ? wordTextMatch
                .map((m) => m.replace(/<[^>]+>/g, ""))
                .join(" ")
                .trim()
            : text.substring(0, 2000);

          if (extracted.length > 50) {
            resolve(extracted);
          } else {
            reject(new Error("DOCX appears to be empty or unreadable"));
          }
        } catch (err) {
          reject(err);
        }
      };
      reader.onerror = () => reject(new Error("Failed to read file"));
      reader.readAsArrayBuffer(file);
    });
  };

  const extractSkills = (text) => {
    const skillKeywords = [
      "Communication",
      "Leadership",
      "Problem Solving",
      "Project Management",
      "Teamwork",
      "Critical Thinking",
      "Data Analysis",
      "Public Speaking",
      "Time Management",
      "Negotiation",
    ];

    const programmingSkills = [
      "JavaScript",
      "React",
      "Node.js",
      "Python",
      "Java",
      "TypeScript",
      "Go",
      "Rust",
      "PHP",
      "Ruby",
      "SQL",
      "MongoDB",
      "PostgreSQL",
      "AWS",
      "Docker",
      "Kubernetes",
      "Git",
      "GraphQL",
      "REST API",
    ];

    const allKeywords = [...skillKeywords, ...programmingSkills];
    const found = allKeywords.filter((skill) => {
      try {
        // Escape special regex characters
        const escaped = skill.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        return new RegExp(`\\b${escaped}\\b`, "i").test(text);
      } catch {
        return text.toLowerCase().includes(skill.toLowerCase());
      }
    });

    return [...new Set(found)].slice(0, 12);
  };

  const extractTechStack = (text) => {
    const techKeywords = [
      "React",
      "Node",
      "Python",
      "Java",
      "AWS",
      "MongoDB",
      "PostgreSQL",
      "Vue",
      "Angular",
      "TypeScript",
      "Docker",
      "Kubernetes",
      "GraphQL",
      "REST",
      "SQL",
      "NoSQL",
      "Go",
      "Rust",
      "PHP",
      "Express",
      "FastAPI",
      "Spring",
      "Django",
      "Firebase",
      "GCP",
      "Azure",
      "Jenkins",
    ];
    
    const found = techKeywords.filter((tech) => {
      try {
        // Escape special regex characters
        const escaped = tech.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        return new RegExp(`\\b${escaped}\\b`, "i").test(text);
      } catch {
        return text.toLowerCase().includes(tech.toLowerCase());
      }
    });
    return [...new Set(found)];
  };

  const extractProjects = (text) => {
    try {
      const projectMatch = text.match(/projects?[:\s]+(.*?)(?=skills|experience|education|$)/i);
      if (!projectMatch) return [];
      return projectMatch[1]
        .split(/[\n;]/)
        .map((p) => p.trim())
        .filter((p) => p.length > 10)
        .slice(0, 5);
    } catch {
      return [];
    }
  };

  const extractExperience = (text) => {
    try {
      const expMatch = text.match(/(?:work\s)?experience[:\s]+(.*?)(?=projects|skills|education|$)/i);
      if (!expMatch) return [];
      return expMatch[1]
        .split(/[\n;]/)
        .map((e) => e.trim())
        .filter((e) => e.length > 10)
        .slice(0, 3);
    } catch {
      return [];
    }
  };

  const extractEducation = (text) => {
    try {
      const eduMatch = text.match(/education[:\s]+(.*?)(?=experience|projects|skills|$)/i);
      if (!eduMatch) return [];
      return eduMatch[1]
        .split(/[\n;]/)
        .map((e) => e.trim())
        .filter((e) => e.length > 5)
        .slice(0, 3);
    } catch {
      return [];
    }
  };

  return (
    <div
      style={{
        padding: "24px",
        background: "linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%)",
        borderRadius: "12px",
        border: "1px solid rgba(99, 102, 241, 0.3)",
        marginBottom: "24px",
      }}
    >
      <h3 style={{ fontSize: "1.3rem", marginBottom: "16px", fontWeight: "700", color: "#f1f5f9" }}>
        📄 Personalize Your Interview
      </h3>

      <p style={{ color: "#cbd5e1", marginBottom: "16px", lineHeight: "1.6" }}>
        Upload your resume to get personalized questions based on your skills, projects, and experience.
      </p>

      <div
        style={{
          position: "relative",
          border: "2px dashed rgba(99, 102, 241, 0.5)",
          borderRadius: "8px",
          padding: "32px",
          textAlign: "center",
          background: "rgba(99, 102, 241, 0.05)",
          cursor: "pointer",
          transition: "all 0.3s ease",
          marginBottom: "16px",
        }}
        onDragOver={(e) => {
          e.preventDefault();
          e.currentTarget.style.background = "rgba(99, 102, 241, 0.15)";
        }}
        onDragLeave={(e) => {
          e.currentTarget.style.background = "rgba(99, 102, 241, 0.05)";
        }}
        onDrop={(e) => {
          e.preventDefault();
          e.currentTarget.style.background = "rgba(99, 102, 241, 0.05)";
          const file = e.dataTransfer.files?.[0];
          if (file) {
            const input = document.createElement("input");
            input.type = "file";
            Object.defineProperty(input, "files", { value: e.dataTransfer.files });
            handleFileUpload({ target: input });
          }
        }}
      >
        <input
          type="file"
          onChange={handleFileUpload}
          disabled={uploading}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            opacity: 0,
            cursor: uploading ? "not-allowed" : "pointer",
          }}
          accept=".pdf,.txt,.doc,.docx"
        />
        <div style={{ pointerEvents: "none" }}>
          {uploading ? (
            <>
              <div style={{ fontSize: "2rem", marginBottom: "8px" }}>⏳</div>
              <div style={{ color: "#cbd5e1", fontWeight: "600" }}>Processing your resume...</div>
            </>
          ) : (
            <>
              <div style={{ fontSize: "2rem", marginBottom: "8px" }}>📤</div>
              <div style={{ color: "#cbd5e1", fontWeight: "600" }}>Drag resume here or click to upload</div>
              <div style={{ color: "#94a3b8", fontSize: "0.9rem", marginTop: "8px" }}>Supports PDF, TXT, DOC, DOCX</div>
            </>
          )}
        </div>
      </div>

      {error && (
        <div style={{ background: "rgba(239, 68, 68, 0.1)", border: "1px solid rgba(239, 68, 68, 0.5)", padding: "12px", borderRadius: "6px", color: "#fca5a5", marginBottom: "16px" }}>
          {error}
        </div>
      )}

      {extractedData && (
        <div style={{ background: "rgba(255,255,255,0.05)", padding: "20px", borderRadius: "8px", color: "#cbd5e1" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
            <h4 style={{ marginBottom: 0, color: "#f1f5f9", fontSize: "1.1rem" }}>✅ Resume Processed</h4>
            <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
              <span style={{ fontSize: "0.85rem", color: "#94a3b8" }}>{extractedData.fileName}</span>
              <button
                onClick={() => {
                  localStorage.removeItem("resumeData");
                  setExtractedData(null);
                  setFileName("");
                }}
                style={{
                  padding: "6px 12px",
                  fontSize: "0.85rem",
                  background: "rgba(239, 68, 68, 0.2)",
                  color: "#fca5a5",
                  border: "1px solid rgba(239, 68, 68, 0.4)",
                  borderRadius: "4px",
                  cursor: "pointer",
                  fontWeight: "500",
                  transition: "all 0.2s ease",
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.background = "rgba(239, 68, 68, 0.3)";
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.background = "rgba(239, 68, 68, 0.2)";
                }}
              >
                Clear & Upload New
              </button>
            </div>
          </div>

          {extractedData.education.length > 0 && (
            <div style={{ marginBottom: "16px" }}>
              <strong style={{ color: "#cbd5e1", display: "block", marginBottom: "8px" }}>🎓 Education:</strong>
              {extractedData.education.map((edu, idx) => (
                <div key={idx} style={{ fontSize: "0.9rem", marginBottom: "4px", color: "#cbd5e1" }}>
                  • {edu}
                </div>
              ))}
            </div>
          )}

          {extractedData.experience.length > 0 && (
            <div style={{ marginBottom: "16px" }}>
              <strong style={{ color: "#cbd5e1", display: "block", marginBottom: "8px" }}>💼 Experience:</strong>
              {extractedData.experience.map((exp, idx) => (
                <div key={idx} style={{ fontSize: "0.9rem", marginBottom: "4px", color: "#cbd5e1" }}>
                  • {exp}
                </div>
              ))}
            </div>
          )}

          {extractedData.techStack.length > 0 && (
            <div style={{ marginBottom: "16px" }}>
              <strong style={{ color: "#cbd5e1", display: "block", marginBottom: "8px" }}>⚙️ Tech Stack:</strong>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {extractedData.techStack.map((tech) => (
                  <span
                    key={tech}
                    style={{
                      background: "linear-gradient(135deg, rgba(99, 102, 241, 0.3), rgba(139, 92, 246, 0.2))",
                      padding: "6px 12px",
                      borderRadius: "6px",
                      fontSize: "0.85rem",
                      border: "1px solid rgba(99, 102, 241, 0.3)",
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}

          {extractedData.skills.length > 0 && (
            <div style={{ marginBottom: "16px" }}>
              <strong style={{ color: "#cbd5e1", display: "block", marginBottom: "8px" }}>🎯 Skills:</strong>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {extractedData.skills.map((skill) => (
                  <span
                    key={skill}
                    style={{
                      background: "rgba(34, 197, 94, 0.15)",
                      padding: "4px 10px",
                      borderRadius: "4px",
                      fontSize: "0.85rem",
                      border: "1px solid rgba(34, 197, 94, 0.3)",
                      color: "#86efac",
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {extractedData.projects.length > 0 && (
            <div style={{ marginBottom: "16px" }}>
              <strong style={{ color: "#cbd5e1", display: "block", marginBottom: "8px" }}>🚀 Projects:</strong>
              {extractedData.projects.map((project, idx) => (
                <div key={idx} style={{ fontSize: "0.9rem", marginBottom: "4px", color: "#cbd5e1" }}>
                  • {project}
                </div>
              ))}
            </div>
          )}

          <p style={{ fontSize: "0.85rem", color: "#94a3b8", marginTop: "16px", paddingTop: "16px", borderTop: "1px solid rgba(255,255,255,0.1)" }}>
            ✨ Your interview will now include personalized questions based on your skills, projects, and experience!
          </p>
        </div>
      )}
    </div>
  );
};

export default ResumeUpload;
