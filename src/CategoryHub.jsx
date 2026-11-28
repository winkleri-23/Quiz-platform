import { useEffect } from "react";
import { track } from "@vercel/analytics/react";
import TopNav from "./TopNav.jsx";

// =============================================================================
// DECODED SECURITY — CATEGORY HUB (Homepage)
// First-time visitors land here. Priority order:
//   1. Hero that explains WHAT this platform is in one line.
//   2. Three persona doors so people self-route in 5 seconds.
//   3. Full category grid for browsers who want to see everything.
//   4. Flashcards promo + newsletter capture.
// =============================================================================

const COLORS = {
  red: "#e64833",
  black: "#000000",
  white: "#FFFFFF",
  border: "#2a2a2a",
  muted: "#888888",
  mutedLight: "#bbbbbb",
};

const SUBSCRIBE_URL = "https://www.decodedsecurity.com/subscribe";

// Three self-routing "doors" at the top of the page. Each matches a visitor
// mental state they can recognise themselves in.
const DOORS = [
  {
    id: "beginner",
    tag: "NEW TO CYBERSECURITY",
    title: "Find the path that fits you",
    blurb: "A 2-minute diagnostic tells you which cybersecurity role suits your background, and gives you a personalized reading list.",
    cta: "Take the Path Finder →",
    href: "/diagnostics",
  },
  {
    id: "cert",
    tag: "GOING FOR A CERTIFICATION",
    title: "Prep for CISSP, CC, or Security+",
    blurb: "Domain-by-domain quizzes with instant explanations. Every wrong answer links to the article that teaches the concept.",
    cta: "Open the CISSP track →",
    href: "/cissp",
    hot: true,
  },
  {
    id: "practice",
    tag: "ALREADY LEARNING",
    title: "Practice with real tools",
    blurb: "16 hands-on tools: subnet calculator, phishing simulator, PKI sandbox, port scanner, and more. Type real inputs, see real results.",
    cta: "Browse the tools →",
    href: "/tools",
  },
];

// Full category grid (kept from the prior homepage so nothing hides).
const CATEGORIES = [
  {
    id: "diagnostics",
    href: "/diagnostics",
    num: "01",
    title: (c) => <>Find your <span style={{ color: c.red }}>direction</span></>,
    blurb: "Two 60-second diagnostics. Study path and career direction, with a personalized reading list at the end.",
    meta: "STUDY PATH · DIRECTION FINDER · CC READINESS",
  },
  {
    id: "cissp",
    href: "/cissp",
    num: "02",
    title: (c) => <>Prepare for <span style={{ color: c.red }}>CISSP</span></>,
    blurb: "Knowledge quizzes by CISSP domain. Every wrong answer links back to the article that covers it.",
    meta: "8 DOMAINS · INSTANT FEEDBACK",
  },
  {
    id: "articles",
    href: "/articles",
    num: "03",
    title: (c) => <><span style={{ color: c.red }}>Article</span> quizzes</>,
    blurb: "Every quiz pairs one-for-one with a Decoded Security article. Read it, prove it stuck.",
    meta: "10 QUIZZES LIVE · NEW ONE PER ARTICLE",
  },
  {
    id: "tools",
    href: "/tools",
    num: "04",
    title: (c) => <><span style={{ color: c.red }}>Tools</span> and simulators</>,
    blurb: "Subnet calculator, spoof-check, URL trace, PKI sandbox, port scanner, phishing simulator, and more.",
    meta: "16 TOOLS LIVE · NEW ONE PER ARTICLE",
  },
  {
    id: "guest",
    href: "/guest",
    num: "05",
    title: (c) => <><span style={{ color: c.red }}>Special guest</span> content</>,
    blurb: "Guest quizzes from other cybersecurity creators I trust. Fresh perspectives, same standards.",
    meta: "1 GUEST QUIZ LIVE",
  },
];

export default function CategoryHub() {
  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Archivo:wght@700;800&family=IBM+Plex+Mono:wght@300;400;500;600;700&family=IBM+Plex+Sans:wght@400;500;600&display=swap";
    document.head.appendChild(link);
    return () => {
      try { document.head.removeChild(link); } catch (e) {}
    };
  }, []);

  const fontStack = "'IBM Plex Mono', ui-monospace, Menlo, monospace";
  const displayFont = "'Archivo', system-ui, sans-serif";
  const sansFont = "'IBM Plex Sans', system-ui, sans-serif";

  const handlePick = (category) => track("category_picked", { category });
  const handleDoor = (door) => track("hub_door_picked", { door });
  const handleCta = (cta) => track("hub_cta_picked", { cta });

  // ---------------- Reusable category card styles ----------------
  const categoryCard = {
    display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 12,
    minHeight: 200,
    border: `1px solid ${COLORS.border}`,
    padding: 20,
    textDecoration: "none",
    color: COLORS.white,
    transition: "all 180ms ease-out",
    backgroundColor: "transparent",
  };
  const cardHover = (e) => {
    e.currentTarget.style.borderColor = COLORS.red;
    e.currentTarget.style.backgroundColor = "rgba(230, 72, 51, 0.05)";
    e.currentTarget.style.transform = "translateY(-2px)";
  };
  const cardUnhover = (e) => {
    e.currentTarget.style.borderColor = COLORS.border;
    e.currentTarget.style.backgroundColor = "transparent";
    e.currentTarget.style.transform = "translateY(0)";
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: COLORS.black,
        color: COLORS.white,
        fontFamily: fontStack,
        padding: "24px 16px",
        backgroundImage: `radial-gradient(circle at 20% 0%, rgba(230, 72, 51, 0.1), transparent 55%), radial-gradient(circle at 80% 30%, rgba(230, 72, 51, 0.06), transparent 50%)`,
      }}
    >
      <TopNav />
      <div style={{ maxWidth: 1080, margin: "0 auto" }}>

        {/* ============================================================
            HERO — what this platform IS, in one line, plus two CTAs
            ============================================================ */}
        <section style={{ animation: "fadeIn 500ms ease-out", padding: "40px 0 48px", borderBottom: `1px solid ${COLORS.border}`, marginBottom: 48 }}>
          <div style={{ fontSize: 11, color: COLORS.red, letterSpacing: 3, marginBottom: 20, fontFamily: fontStack }}>
            &gt; DECODED_SECURITY // INTERACTIVE PLATFORM
          </div>
          <h1 style={{
            fontFamily: displayFont,
            fontSize: "clamp(36px, 6.5vw, 64px)",
            fontWeight: 800,
            lineHeight: 1.02,
            marginBottom: 20,
            letterSpacing: -1.2,
            maxWidth: 900,
          }}>
            Learn cybersecurity by <span style={{ color: COLORS.red }}>doing it.</span>
          </h1>
          <p style={{
            fontFamily: sansFont,
            fontSize: "clamp(16px, 2.2vw, 20px)",
            lineHeight: 1.5,
            color: COLORS.mutedLight,
            marginBottom: 32,
            maxWidth: 720,
          }}>
            Not another course. Not another checklist.{" "}
            <strong style={{ color: COLORS.white, fontWeight: 600 }}>16 interactive tools, 10 article quizzes, and 2 diagnostics</strong>{" "}
            built to make cybersecurity concepts stick. Free. No account. Runs in your browser.
          </p>

          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 28 }}>
            <a href="/diagnostics" onClick={() => handleCta("hero_primary")}
              style={{
                display: "inline-block",
                fontFamily: sansFont, fontSize: 15, fontWeight: 700, letterSpacing: 0.5,
                color: COLORS.white, backgroundColor: COLORS.red,
                textDecoration: "none", padding: "14px 24px", borderRadius: 8,
                transition: "filter 150ms",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.filter = "brightness(1.1)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.filter = "brightness(1)"; }}
            >
              Not sure where to start? Take the quiz →
            </a>
            <a href="/tools" onClick={() => handleCta("hero_secondary")}
              style={{
                display: "inline-block",
                fontFamily: sansFont, fontSize: 15, fontWeight: 600, letterSpacing: 0.5,
                color: COLORS.white, backgroundColor: "transparent",
                textDecoration: "none", padding: "14px 24px", borderRadius: 8,
                border: `1px solid ${COLORS.border}`,
                transition: "all 150ms",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = COLORS.white; e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.03)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = COLORS.border; e.currentTarget.style.backgroundColor = "transparent"; }}
            >
              Browse all tools →
            </a>
          </div>

          <div style={{ fontFamily: fontStack, fontSize: 12, color: COLORS.muted, letterSpacing: 1, lineHeight: 1.7 }}>
            Built by a Cybersecurity Manager · Companion to the 1,500+ reader Decoded Security newsletter · Everything free
          </div>
        </section>

        {/* ============================================================
            THREE DOORS — pick the one that describes you
            ============================================================ */}
        <section style={{ marginBottom: 56 }}>
          <div style={{ fontSize: 11, color: COLORS.red, letterSpacing: 3, marginBottom: 10, fontFamily: fontStack }}>
            &gt; WHERE ARE YOU RIGHT NOW?
          </div>
          <h2 style={{
            fontFamily: displayFont,
            fontSize: "clamp(22px, 3.5vw, 32px)",
            fontWeight: 700,
            lineHeight: 1.1,
            marginBottom: 24,
            letterSpacing: -0.5,
          }}>
            Pick the one that sounds like you.
          </h2>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 14,
          }}>
            {DOORS.map((door) => (
              <a key={door.id} href={door.href} onClick={() => handleDoor(door.id)}
                style={{
                  display: "flex", flexDirection: "column",
                  padding: 24,
                  border: `1px solid ${door.hot ? COLORS.red : COLORS.border}`,
                  borderTop: `3px solid ${door.hot ? COLORS.red : COLORS.white}`,
                  backgroundColor: door.hot ? "rgba(230, 72, 51, 0.04)" : "transparent",
                  textDecoration: "none", color: COLORS.white,
                  transition: "all 180ms",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "rgba(230, 72, 51, 0.08)";
                  e.currentTarget.style.borderColor = COLORS.red;
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = door.hot ? "rgba(230, 72, 51, 0.04)" : "transparent";
                  e.currentTarget.style.borderColor = door.hot ? COLORS.red : COLORS.border;
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div style={{ fontFamily: fontStack, fontSize: 10, color: COLORS.red, letterSpacing: 2, marginBottom: 12, fontWeight: 600 }}>
                  {door.tag}
                </div>
                <h3 style={{
                  fontFamily: displayFont, fontSize: 20, fontWeight: 700,
                  lineHeight: 1.2, marginBottom: 12, letterSpacing: -0.3,
                }}>
                  {door.title}
                </h3>
                <p style={{
                  fontFamily: sansFont, fontSize: 14,
                  color: COLORS.mutedLight, lineHeight: 1.55,
                  marginBottom: 20, flex: 1,
                }}>
                  {door.blurb}
                </p>
                <div style={{
                  fontFamily: sansFont, fontSize: 14, fontWeight: 600,
                  color: COLORS.red, letterSpacing: 0.3,
                }}>
                  {door.cta}
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* ============================================================
            FULL CATEGORY GRID — the "browse everything" view
            ============================================================ */}
        <section style={{ marginBottom: 56 }}>
          <div style={{ fontSize: 11, color: COLORS.red, letterSpacing: 3, marginBottom: 10, fontFamily: fontStack }}>
            &gt; BROWSE BY CATEGORY
          </div>
          <h2 style={{
            fontFamily: displayFont,
            fontSize: "clamp(22px, 3.5vw, 32px)",
            fontWeight: 700,
            lineHeight: 1.1,
            marginBottom: 24,
            letterSpacing: -0.5,
          }}>
            Everything on the platform.
          </h2>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 12,
          }}>
            {CATEGORIES.map((cat) => (
              <a key={cat.id} href={cat.href} onClick={() => handlePick(cat.id)}
                style={categoryCard} onMouseEnter={cardHover} onMouseLeave={cardUnhover}
              >
                <div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
                    <div style={{ fontSize: 10, color: COLORS.red, letterSpacing: 2.5 }}>CATEGORY_{cat.num}</div>
                    <div style={{ fontSize: 16, color: COLORS.red }}>→</div>
                  </div>
                  <h3 style={{ fontSize: 22, fontWeight: 700, lineHeight: 1.2, marginBottom: 10, letterSpacing: -0.4 }}>
                    {cat.title(COLORS)}
                  </h3>
                  <p style={{ fontSize: 13, color: COLORS.mutedLight, lineHeight: 1.5, margin: 0 }}>
                    {cat.blurb}
                  </p>
                </div>
                <div style={{ fontSize: 10, color: COLORS.muted, letterSpacing: 1.2, lineHeight: 1.5 }}>
                  {cat.meta}
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* ============================================================
            FLASHCARDS PROMO — compact single link
            ============================================================ */}
        <a href="/flashcards"
          onClick={() => track("flashcards_promo_clicked")}
          style={{
            display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16,
            border: `1px solid ${COLORS.border}`, borderLeft: `2px solid ${COLORS.red}`,
            padding: "20px 24px", marginBottom: 40,
            backgroundColor: "rgba(230, 72, 51, 0.04)",
            textDecoration: "none", color: COLORS.white,
            flexWrap: "wrap",
            transition: "all 150ms",
          }}
          onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = "rgba(230, 72, 51, 0.08)"; e.currentTarget.style.borderColor = COLORS.red; }}
          onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = "rgba(230, 72, 51, 0.04)"; e.currentTarget.style.borderColor = COLORS.border; }}
        >
          <div style={{ flex: "1 1 320px" }}>
            <div style={{ fontSize: 10, color: COLORS.red, letterSpacing: 2, marginBottom: 6 }}>QUICK STUDY</div>
            <div style={{ fontSize: 17, fontWeight: 700, marginBottom: 4, lineHeight: 1.3 }}>
              20 cybersecurity flashcards, the essentials every beginner needs cold.
            </div>
            <div style={{ fontSize: 12, color: COLORS.muted, lineHeight: 1.5 }}>
              CIA, AAA, encryption, SIEM, incident response, and 15 more. Five minutes.
            </div>
          </div>
          <div style={{
            fontSize: 12, fontWeight: 600, letterSpacing: 1.5, color: COLORS.white,
            backgroundColor: COLORS.red, padding: "10px 18px",
            whiteSpace: "nowrap",
          }}>
            OPEN FLASHCARDS →
          </div>
        </a>

        {/* ============================================================
            NEWSLETTER CTA
            ============================================================ */}
        <div style={{
          border: `1px solid ${COLORS.red}`,
          backgroundColor: "rgba(230, 72, 51, 0.05)",
          padding: 28, marginBottom: 32,
        }}>
          <div style={{ fontSize: 11, color: COLORS.red, letterSpacing: 3, marginBottom: 10 }}>THE SOURCE</div>
          <div style={{
            fontFamily: displayFont, fontSize: 24, fontWeight: 700,
            marginBottom: 10, lineHeight: 1.2, letterSpacing: -0.4,
          }}>
            Everything here is built around the Decoded Security newsletter.
          </div>
          <p style={{ fontFamily: sansFont, fontSize: 15, color: COLORS.mutedLight, marginBottom: 20, lineHeight: 1.55, maxWidth: 640 }}>
            Free weekly cybersecurity breakdowns. AI security, secure coding, exam prep, and the fundamentals nobody explains clearly. 1,500+ readers.
          </p>
          <a
            href={SUBSCRIBE_URL}
            target="_blank" rel="noopener noreferrer"
            onClick={() => track("subscribe_clicked", { source: "hub_cta" })}
            style={{
              display: "inline-block", fontFamily: sansFont, fontSize: 14, fontWeight: 700,
              letterSpacing: 0.5, color: COLORS.white, backgroundColor: COLORS.red,
              textDecoration: "none", padding: "13px 24px", borderRadius: 8,
            }}
          >
            Subscribe, it's free →
          </a>
        </div>

        <footer style={{ marginTop: 32, paddingTop: 20, borderTop: `1px solid ${COLORS.border}`, fontSize: 11, color: COLORS.muted, letterSpacing: 1.5, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
          <div>DECODED_SECURITY // INTERACTIVE_PLATFORM_v7</div>
          <div>BUILT FOR PEOPLE WHO LEARN BY DOING</div>
        </footer>
      </div>

      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </div>
  );
}
