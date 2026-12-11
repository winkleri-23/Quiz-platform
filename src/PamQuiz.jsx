import { useState, useEffect } from "react";
import { track } from "@vercel/analytics/react";

// =============================================================================
// DECODED SECURITY — PRIVILEGED ACCESS MANAGEMENT (ARTICLE QUIZ)
// 8 questions covering the 6 PAM building blocks: discovery, least privilege,
// just-in-time access, vaulting and rotation, separate admin accounts, and
// session monitoring. Plus the CISSP Domain 5 traps: least privilege vs need
// to know, privilege creep, and the "reduce privilege beats add tech" mindset.
// =============================================================================

const COLORS = {
  red: "#e64833",
  green: "#3ab676",
  black: "#000000",
  white: "#FFFFFF",
  border: "#2a2a2a",
  muted: "#888888",
};

const BASE_URL = "https://www.decodedsecurity.com/p/";
const SUBSCRIBE_URL = "https://www.decodedsecurity.com/subscribe";

const SOURCE_ARTICLE = {
  title: "Privileged Access Management (PAM) Explained",
  slug: "privileged-access-management-explained",
};

const QUIZ = {
  title: "Privileged Access Management",
  subtitle: "The 8 PAM questions every interviewer, security manager, and CISSP exam will throw at you. Includes the trap most beginners fail: what PAM actually is.",
  certs: "CC  ·  CISSP D5  ·  SECURITY+",
  questions: [
    {
      q: "A vendor pitches their product as \"the complete Privileged Access Management solution.\" What is the correct interpretation?",
      options: [
        "A single software product can be a complete PAM solution if it covers vaulting, session recording, and MFA.",
        "PAM is first a set of decisions about who gets privileged access, when, and for how long. The tool enforces those decisions, but cannot replace them.",
        "PAM is a software category, so any mature product that calls itself PAM is a complete solution.",
        "PAM is about replacing admin passwords with SSH keys, so a vault alone is enough.",
      ],
      correct: 1,
      explanation: "A tool without the right rules is just an expensive password manager. PAM starts with decisions: who gets power, for which task, for how long, with what oversight. The product only enforces those decisions. Buying a tool and skipping the policy work is one of the most common PAM failures.",
    },
    {
      q: "Which of the following is NOT considered privileged access?",
      options: [
        "A service account that an application uses to connect to the production database.",
        "A standard user reading email and browsing the company intranet.",
        "An API key hardcoded in a deployment script.",
        "A break-glass account kept in a sealed envelope for emergency access.",
      ],
      correct: 1,
      explanation: "Privileged access is any access that lets you do more than a normal user. Service accounts, API keys, and break-glass accounts all qualify. Regular email and intranet use does not. PAM failures often happen because teams only protect the obvious admin accounts and miss the service accounts and keys hidden in code.",
    },
    {
      q: "A new security manager asks: \"Before we buy a PAM tool, what is the single most important thing we need?\" What is the best answer?",
      options: [
        "Multi-factor authentication for every admin account.",
        "A complete inventory of every privileged account, service account, API key, and shared credential across the environment.",
        "An approved budget and an executive sponsor.",
        "A written PAM policy signed by leadership.",
      ],
      correct: 1,
      explanation: "Discovery is the first PAM building block for a reason. You cannot protect what you do not know exists. MFA, policy, and budget all matter, but applying them to half of the privileged accounts leaves the other half wide open. The accounts you forget are the ones attackers find.",
    },
    {
      q: "A finance analyst has clearance to read the finance system's reports. She asks for access to the Q4 earnings report she is not working on, \"just to learn.\" Which principle best justifies denying her request?",
      options: [
        "Least privilege.",
        "Need to know.",
        "Separation of duties.",
        "Accountability.",
      ],
      correct: 1,
      explanation: "Least privilege limits which rights you have. Need to know limits which data you access even when your rights would allow it. She has the clearance, but she has no business reason to open that specific report. The CISSP exam frequently tests this distinction, and candidates who treat the two as synonyms lose points.",
    },
    {
      q: "Your senior database administrator holds standing DBA rights 24/7, but actually uses them for about two hours per week. Why is this a risk even if he is fully trusted?",
      options: [
        "Trusted administrators eventually make mistakes during long sessions.",
        "His account is a target 24/7 — an attacker who steals it inherits all of his privilege, all the time, not only during the hours he actually works.",
        "Database administrators should not hold admin rights at all.",
        "Standing access produces too many audit log entries to review.",
      ],
      correct: 1,
      explanation: "This is the whole point of just-in-time access. The problem is not the admin's behavior; it is the window of opportunity. If his rights are active 24/7, a stolen credential is useful 24/7. JIT shrinks that window to the hours when the task is actually being performed, so a stolen credential expires almost as fast as it is stolen.",
    },
    {
      q: "Your IT director uses the same account for daily email, web browsing, and domain administration. He clicks a phishing link. Which control would most directly have broken the attack chain?",
      options: [
        "Better email filtering to block the phishing message.",
        "Endpoint detection and response on his workstation.",
        "A separate admin account used only for privileged tasks, never for email or browsing.",
        "Mandatory annual security awareness training.",
      ],
      correct: 2,
      explanation: "Filtering, EDR, and training reduce the chance of being phished. A separate admin account changes the outcome if phishing succeeds. The phished everyday account would have no admin rights to hand over. This is one of the simplest and most effective PAM controls, and one of the most commonly skipped.",
    },
    {
      q: "Your PAM tool records every privileged session. A senior admin complains about privacy and asks to be given rights to delete recordings of his own sessions. What is the right response?",
      options: [
        "Grant him exception rights — senior administrators need to be trusted.",
        "Allow deletion only if his direct manager approves each request.",
        "Refuse: the administrators who are recorded must not be able to delete their own recordings, or there is no accountability.",
        "Keep recording, but only review the footage after an incident has already occurred.",
      ],
      correct: 2,
      explanation: "The whole point of monitoring privileged accounts is accountability. If an admin can delete the recordings of their own actions, they are not really being monitored. Separation of duties applies to the log pipeline itself: the people recorded and the people who can modify or delete the recordings must be different.",
    },
    {
      q: "CISSP question: After an incident involving a former employee who had accumulated excessive access rights over several years, which is the BEST long-term response?",
      options: [
        "Install a new SIEM to detect excessive access patterns in real time.",
        "Deploy a second authentication factor on every admin account in the environment.",
        "Implement regular access reviews and remove privileges that are no longer needed, to prevent privilege creep.",
        "Hire a third-party auditor to assess the environment annually.",
      ],
      correct: 2,
      explanation: "The root cause is privilege creep: access accumulated and was never removed. The best answer addresses the cause, not the symptom. On the CISSP, when the problem is excessive privilege, the best answer almost always reduces or controls privilege rather than adding another layer of technology on top.",
    },
  ],
};

export default function PamQuiz() {
  const [stage, setStage] = useState("welcome");
  const [currentQ, setCurrentQ] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState(null);
  const [answers, setAnswers] = useState([]);

  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@300;400;500;600;700&display=swap";
    document.head.appendChild(link);
    return () => { try { document.head.removeChild(link); } catch (e) {} };
  }, []);

  const fontStack = "'IBM Plex Mono', ui-monospace, Menlo, monospace";
  const totalQ = QUIZ.questions.length;
  const articleUrl = `${BASE_URL}${SOURCE_ARTICLE.slug}`;

  const startQuiz = () => {
    track("quiz_started", { quiz: "article_pam" });
    setStage("question");
    setCurrentQ(0);
    setSelectedIdx(null);
    setAnswers([]);
  };

  const handleAnswer = (idx) => {
    if (selectedIdx !== null) return;
    const correct = QUIZ.questions[currentQ].correct;
    track("question_answered", {
      quiz: "article_pam",
      question: currentQ + 1,
      answer: idx,
      correct: idx === correct,
    });
    setSelectedIdx(idx);
  };

  const handleNext = () => {
    const newAnswers = [...answers, selectedIdx];
    if (currentQ + 1 < totalQ) {
      setAnswers(newAnswers);
      setCurrentQ(currentQ + 1);
      setSelectedIdx(null);
    } else {
      setAnswers(newAnswers);
      const score = newAnswers.filter((a, i) => a === QUIZ.questions[i].correct).length;
      track("quiz_completed", { quiz: "article_pam", score, total: totalQ });
      setStage("result");
    }
  };

  const restart = () => {
    track("quiz_restarted", { quiz: "article_pam" });
    setStage("welcome");
    setCurrentQ(0);
    setSelectedIdx(null);
    setAnswers([]);
  };

  const progress = (currentQ / totalQ) * 100;
  const score = answers.filter((a, i) => a === QUIZ.questions[i].correct).length;
  const missed = answers.map((a, i) => ({ idx: i, correct: a === QUIZ.questions[i].correct })).filter((x) => !x.correct);

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: COLORS.black,
        color: COLORS.white,
        fontFamily: fontStack,
        padding: "24px 16px",
        backgroundImage: `radial-gradient(circle at 20% 0%, rgba(230, 72, 51, 0.08), transparent 50%), radial-gradient(circle at 80% 100%, rgba(230, 72, 51, 0.05), transparent 50%)`,
      }}
    >
      <div style={{ maxWidth: 720, margin: "0 auto" }}>
        <header style={{ marginBottom: 40, display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 10, height: 10, backgroundColor: COLORS.red, borderRadius: "50%", boxShadow: `0 0 12px ${COLORS.red}` }} />
            <div style={{ fontSize: 12, letterSpacing: 2, color: COLORS.muted }}>DECODED_SECURITY // ARTICLE QUIZ</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <a href="/articles" style={{ fontSize: 11, letterSpacing: 1.5, color: COLORS.muted, textDecoration: "none", borderBottom: `1px solid ${COLORS.border}`, paddingBottom: 2 }}
              onMouseEnter={(e) => { e.currentTarget.style.color = COLORS.red; e.currentTarget.style.borderBottomColor = COLORS.red; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = COLORS.muted; e.currentTarget.style.borderBottomColor = COLORS.border; }}
            >
              ← QUIZ MENU
            </a>
            {stage === "question" && (
              <div style={{ fontSize: 11, color: COLORS.muted, letterSpacing: 1.5 }}>
                {String(currentQ + 1).padStart(2, "0")} / {String(totalQ).padStart(2, "0")}
              </div>
            )}
          </div>
        </header>

        {stage === "question" && (
          <div style={{ height: 2, backgroundColor: COLORS.border, marginBottom: 48, overflow: "hidden" }}>
            <div style={{ height: "100%", width: `${progress}%`, backgroundColor: COLORS.red, transition: "width 400ms ease-out" }} />
          </div>
        )}

        {stage === "welcome" && (
          <div style={{ animation: "fadeIn 600ms ease-out" }}>
            <div style={{ fontSize: 11, color: COLORS.red, letterSpacing: 3, marginBottom: 24 }}>&gt; ARTICLE QUIZ</div>
            <h1 style={{ fontSize: "clamp(32px, 5vw, 48px)", fontWeight: 700, lineHeight: 1.1, marginBottom: 18, letterSpacing: -1 }}>{QUIZ.title}</h1>
            <p style={{ fontSize: 16, lineHeight: 1.6, color: "#cccccc", marginBottom: 16, maxWidth: 600 }}>{QUIZ.subtitle}</p>
            <div style={{ fontSize: 11, color: COLORS.muted, letterSpacing: 2, marginBottom: 32 }}>MAPS TO: {QUIZ.certs}</div>

            <a href={articleUrl} target="_blank" rel="noopener noreferrer"
              onClick={() => track("source_article_clicked", { quiz: "article_pam", from: "welcome" })}
              style={{
                display: "block", borderLeft: `2px solid ${COLORS.red}`, paddingLeft: 16,
                marginBottom: 40, maxWidth: 560, textDecoration: "none", color: COLORS.white,
                transition: "all 150ms ease-out",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.paddingLeft = "20px"; e.currentTarget.style.backgroundColor = "rgba(230, 72, 51, 0.04)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.paddingLeft = "16px"; e.currentTarget.style.backgroundColor = "transparent"; }}
            >
              <div style={{ fontSize: 11, color: COLORS.red, letterSpacing: 2, marginBottom: 6 }}>BASED ON THE ARTICLE</div>
              <div style={{ fontSize: 15, fontWeight: 600, lineHeight: 1.4 }}>{SOURCE_ARTICLE.title} <span style={{ color: COLORS.red }}>↗</span></div>
              <div style={{ fontSize: 12, color: COLORS.muted, marginTop: 4, letterSpacing: 0.5 }}>Read it first. Then come back and see if the least-privilege-vs-need-to-know and "PAM is not a product" traps catch you.</div>
            </a>

            <div style={{ display: "flex", gap: 32, marginBottom: 48, flexWrap: "wrap", fontSize: 13, color: COLORS.muted }}>
              <div><span style={{ color: COLORS.red }}>{String(totalQ).padStart(2, "0")}</span> questions</div>
              <div><span style={{ color: COLORS.red }}>~5min</span> to complete</div>
              <div><span style={{ color: COLORS.red }}>Free</span></div>
            </div>

            <button onClick={startQuiz}
              style={{
                fontFamily: fontStack, fontSize: 15, fontWeight: 600, letterSpacing: 1.5,
                color: COLORS.white, backgroundColor: COLORS.red, border: "none",
                padding: "18px 36px", cursor: "pointer", transition: "transform 150ms, box-shadow 150ms",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = `0 8px 24px rgba(230, 72, 51, 0.3)`; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
            >
              START THE QUIZ →
            </button>
          </div>
        )}

        {stage === "question" && (
          <div key={currentQ} style={{ animation: "fadeIn 300ms ease-out" }}>
            <div style={{ fontSize: 11, color: COLORS.red, letterSpacing: 3, marginBottom: 16 }}>QUESTION_{String(currentQ + 1).padStart(2, "0")}</div>
            <h2 style={{ fontSize: "clamp(22px, 3.5vw, 28px)", fontWeight: 600, lineHeight: 1.3, marginBottom: 28, letterSpacing: -0.3 }}>{QUIZ.questions[currentQ].q}</h2>

            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 28 }}>
              {QUIZ.questions[currentQ].options.map((opt, idx) => {
                const correctIdx = QUIZ.questions[currentQ].correct;
                const isAnswered = selectedIdx !== null;
                const isSelected = selectedIdx === idx;
                const isCorrect = idx === correctIdx;
                let borderColor = COLORS.border;
                let bgColor = "transparent";
                let letterColor = COLORS.red;
                if (isAnswered) {
                  if (isCorrect) { borderColor = COLORS.green; bgColor = "rgba(58, 182, 118, 0.08)"; letterColor = COLORS.green; }
                  else if (isSelected) { borderColor = COLORS.red; bgColor = "rgba(230, 72, 51, 0.08)"; }
                }
                return (
                  <button key={idx} onClick={() => handleAnswer(idx)} disabled={isAnswered}
                    style={{
                      fontFamily: fontStack, fontSize: 15, color: COLORS.white,
                      backgroundColor: bgColor, border: `1px solid ${borderColor}`,
                      padding: "16px 18px", textAlign: "left",
                      cursor: isAnswered ? "default" : "pointer",
                      transition: "all 150ms ease-out",
                      display: "flex", alignItems: "center", gap: 14, lineHeight: 1.4,
                    }}
                    onMouseEnter={(e) => { if (!isAnswered) { e.currentTarget.style.borderColor = COLORS.red; e.currentTarget.style.backgroundColor = "rgba(230, 72, 51, 0.06)"; } }}
                    onMouseLeave={(e) => { if (!isAnswered) { e.currentTarget.style.borderColor = COLORS.border; e.currentTarget.style.backgroundColor = "transparent"; } }}
                  >
                    <span style={{ color: letterColor, fontSize: 12, fontWeight: 600, minWidth: 14 }}>{String.fromCharCode(65 + idx)}</span>
                    <span style={{ flex: 1 }}>{opt}</span>
                    {isAnswered && isCorrect && <span style={{ color: COLORS.green, fontSize: 16 }}>✓</span>}
                    {isAnswered && isSelected && !isCorrect && <span style={{ color: COLORS.red, fontSize: 16 }}>✗</span>}
                  </button>
                );
              })}
            </div>

            {selectedIdx !== null && (
              <div style={{ animation: "fadeIn 300ms ease-out" }}>
                <div style={{ borderLeft: `2px solid ${selectedIdx === QUIZ.questions[currentQ].correct ? COLORS.green : COLORS.red}`, paddingLeft: 18, marginBottom: 24 }}>
                  <div style={{ fontSize: 11, color: selectedIdx === QUIZ.questions[currentQ].correct ? COLORS.green : COLORS.red, letterSpacing: 2, marginBottom: 8 }}>
                    {selectedIdx === QUIZ.questions[currentQ].correct ? "CORRECT ✓" : "NOT QUITE"}
                  </div>
                  <p style={{ fontSize: 15, lineHeight: 1.55, color: "#dddddd", margin: 0 }}>{QUIZ.questions[currentQ].explanation}</p>
                </div>

                <a href={articleUrl} target="_blank" rel="noopener noreferrer"
                  onClick={() => track("article_clicked", { quiz: "article_pam", question: currentQ + 1 })}
                  style={{
                    display: "block", padding: "16px 18px", border: `1px solid ${COLORS.border}`,
                    textDecoration: "none", color: COLORS.white, marginBottom: 28,
                    transition: "all 150ms",
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = COLORS.red; e.currentTarget.style.backgroundColor = "rgba(230, 72, 51, 0.04)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = COLORS.border; e.currentTarget.style.backgroundColor = "transparent"; }}
                >
                  <div style={{ fontSize: 11, color: COLORS.red, letterSpacing: 2, marginBottom: 4 }}>REVISIT THIS SECTION</div>
                  <div style={{ fontSize: 14, fontWeight: 500, lineHeight: 1.4 }}>{SOURCE_ARTICLE.title} <span style={{ color: COLORS.red }}>↗</span></div>
                </a>

                <button onClick={handleNext}
                  style={{
                    fontFamily: fontStack, fontSize: 14, fontWeight: 600, letterSpacing: 1.5,
                    color: COLORS.white, backgroundColor: COLORS.red, border: "none",
                    padding: "14px 28px", cursor: "pointer",
                    transition: "transform 150ms, box-shadow 150ms",
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = `0 8px 24px rgba(230, 72, 51, 0.3)`; }}
                  onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
                >
                  {currentQ + 1 < totalQ ? "NEXT QUESTION →" : "SEE MY SCORE →"}
                </button>
              </div>
            )}
          </div>
        )}

        {stage === "result" && (
          <div style={{ animation: "fadeIn 700ms ease-out" }}>
            <div style={{ fontSize: 11, color: COLORS.red, letterSpacing: 3, marginBottom: 16 }}>&gt; QUIZ COMPLETE</div>
            <div style={{ fontSize: 12, color: COLORS.muted, letterSpacing: 2, marginBottom: 12 }}>YOUR SCORE:</div>
            <h1 style={{ fontSize: "clamp(48px, 8vw, 80px)", fontWeight: 700, lineHeight: 1.05, marginBottom: 8, letterSpacing: -2 }}>
              <span style={{ color: COLORS.red }}>{score}</span>
              <span style={{ color: COLORS.muted, fontSize: "0.55em", marginLeft: 8 }}>/ {totalQ}</span>
            </h1>
            <p style={{ fontSize: 16, lineHeight: 1.55, color: "#cccccc", marginBottom: 36, maxWidth: 560 }}>
              {score === totalQ && "Perfect. You would handle PAM questions in any security interview or the CISSP Domain 5 exam cleanly."}
              {score >= totalQ - 1 && score < totalQ && "Almost perfect. The one that slipped is worth re-reading before exam day."}
              {score >= totalQ * 0.7 && score < totalQ - 1 && "Solid. You have the shape of PAM. Patch the gaps below and retake."}
              {score >= totalQ * 0.5 && score < totalQ * 0.7 && "Mixed. Least privilege vs need to know, and \"PAM is not a product,\" are where most people stumble. Re-read those sections, then retake."}
              {score < totalQ * 0.5 && "Worth re-reading the article end to end. PAM comes up in almost every security management interview, and it is heavy on CISSP Domain 5. The details matter."}
            </p>

            {/* COMMENT YOUR SCORE — drives engagement on the Substack article */}
            <div style={{ border: `1px solid ${COLORS.red}`, backgroundColor: "rgba(230, 72, 51, 0.04)", padding: 24, marginBottom: 32 }}>
              <div style={{ fontSize: 11, color: COLORS.red, letterSpacing: 3, marginBottom: 10 }}>SHARE YOUR SCORE</div>
              <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 8, lineHeight: 1.3 }}>
                Comment {score}/{totalQ} under the article.
              </div>
              <p style={{ fontSize: 13, color: "#cccccc", marginBottom: 16, lineHeight: 1.55 }}>
                Compare your score with other readers. See which PAM concepts tripped them up. Ask questions if any answer surprised you.
              </p>
              <a href={`${articleUrl}/comments`} target="_blank" rel="noopener noreferrer"
                onClick={() => track("comment_score_clicked", { quiz: "article_pam", score, total: totalQ })}
                style={{
                  display: "inline-block", fontFamily: fontStack, fontSize: 14, fontWeight: 600,
                  letterSpacing: 1.5, color: COLORS.white, backgroundColor: COLORS.red,
                  textDecoration: "none", padding: "14px 28px",
                  transition: "transform 150ms, box-shadow 150ms",
                }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = `0 8px 24px rgba(230, 72, 51, 0.3)`; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
              >
                COMMENT YOUR SCORE ↗
              </a>
            </div>

            {missed.length > 0 && (
              <div style={{ marginBottom: 40 }}>
                <div style={{ fontSize: 11, color: COLORS.red, letterSpacing: 3, marginBottom: 16 }}>&gt; REVISIT THE ARTICLE</div>
                <p style={{ fontSize: 13, color: COLORS.muted, marginBottom: 20, lineHeight: 1.5 }}>
                  {missed.length === 1 ? "One question slipped" : `${missed.length} questions slipped`}. The article walks through each of these.
                </p>
                <a href={articleUrl} target="_blank" rel="noopener noreferrer"
                  onClick={() => track("revisit_article_clicked", { quiz: "article_pam" })}
                  style={{
                    display: "block", padding: "20px 22px",
                    border: `1px solid ${COLORS.red}`, backgroundColor: "rgba(230, 72, 51, 0.04)",
                    textDecoration: "none", color: COLORS.white, transition: "all 150ms",
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = "rgba(230, 72, 51, 0.08)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = "rgba(230, 72, 51, 0.04)"; }}
                >
                  <div style={{ fontSize: 11, color: COLORS.red, letterSpacing: 2, marginBottom: 6 }}>READ THE SOURCE</div>
                  <div style={{ fontSize: 17, fontWeight: 600, lineHeight: 1.3 }}>{SOURCE_ARTICLE.title} <span style={{ color: COLORS.red }}>↗</span></div>
                  <div style={{ fontSize: 12, color: COLORS.muted, marginTop: 6, letterSpacing: 0.5 }}>Then come back and retake the quiz.</div>
                </a>
              </div>
            )}

            {/* PRIVILEGE CREEP SIMULATOR cross-promo */}
            <div style={{ border: `1px solid ${COLORS.red}`, backgroundColor: "rgba(230,72,51,0.04)", padding: 24, marginBottom: 20 }}>
              <div style={{ fontSize: 11, color: COLORS.red, letterSpacing: 3, marginBottom: 10 }}>NOW SEE IT LIVE</div>
              <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 8, lineHeight: 1.3 }}>Try the Privilege Creep Simulator</div>
              <p style={{ fontSize: 13, color: "#cccccc", marginBottom: 14, lineHeight: 1.55 }}>
                Watch an employee move through your company for five years. Skip too many access reviews and the year-five audit will find you. Everything the article says about privilege creep, made visible.
              </p>
              <a href="/tools/privilege-creep"
                onClick={() => track("cross_promo_clicked", { from: "article_pam", to: "privilege_creep" })}
                style={{
                  display: "inline-block", fontFamily: fontStack, fontSize: 13, fontWeight: 600,
                  letterSpacing: 1.5, color: COLORS.white, backgroundColor: COLORS.red,
                  textDecoration: "none", padding: "12px 22px",
                }}
              >
                OPEN THE SIMULATOR →
              </a>
            </div>

            <div style={{ border: `1px solid ${COLORS.border}`, padding: 28, marginBottom: 32 }}>
              <div style={{ fontSize: 11, color: COLORS.muted, letterSpacing: 3, marginBottom: 12 }}>NEWSLETTER</div>
              <div style={{ fontSize: 20, fontWeight: 700, marginBottom: 10, lineHeight: 1.2 }}>Get one practical breakdown like this every week.</div>
              <p style={{ fontSize: 14, color: "#bbbbbb", marginBottom: 20, lineHeight: 1.5 }}>1,880+ readers preparing for CC, CISSP, and Security+. No fluff.</p>
              <a href={SUBSCRIBE_URL} target="_blank" rel="noopener noreferrer"
                onClick={() => track("subscribe_clicked", { quiz: "article_pam" })}
                style={{
                  display: "inline-block", fontFamily: fontStack, fontSize: 14, fontWeight: 600,
                  letterSpacing: 1.5, color: COLORS.white, backgroundColor: COLORS.red,
                  textDecoration: "none", padding: "14px 28px",
                }}
              >
                SUBSCRIBE →
              </a>
            </div>

            <button onClick={restart}
              style={{
                fontFamily: fontStack, fontSize: 12, color: COLORS.muted,
                backgroundColor: "transparent", border: "none",
                padding: "8px 0", cursor: "pointer", letterSpacing: 1.5,
              }}
              onMouseEnter={(e) => { e.currentTarget.style.color = COLORS.red; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = COLORS.muted; }}
            >
              ↻ RESTART QUIZ
            </button>
          </div>
        )}

        <footer style={{ marginTop: 80, paddingTop: 24, borderTop: `1px solid ${COLORS.border}`, fontSize: 11, color: COLORS.muted, letterSpacing: 1.5, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
          <div>DECODED_SECURITY // ARTICLE_QUIZ_v1</div>
          <div>PRIVILEGED ACCESS MANAGEMENT · CISSP D5</div>
        </footer>
      </div>

      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
        button:focus-visible, a:focus-visible { outline: 2px solid ${COLORS.red}; outline-offset: 2px; }
      `}</style>
    </div>
  );
}
