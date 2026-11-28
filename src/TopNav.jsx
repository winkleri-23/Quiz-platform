import { useEffect } from "react";

// =============================================================================
// DECODED SECURITY — SHARED TOP NAVIGATION BAR
// Matches the Gumroad site nav so the two properties feel like one brand.
// Dark background (Decoded Security black), white brand, muted links, red
// "Subscribe" pill. Sticky to the top of every category/hub page.
// =============================================================================

const COLORS = {
  red: "#e64833",
  black: "#0d0d10",
  white: "#f6f4ef",
  border: "rgba(255,255,255,0.08)",
  muted: "#c9c6cd",
  mutedHover: "#ffffff",
};

const BASE = "https://decodedsecurity.gumroad.com";
const QUIZ_HOME = "/";
const SUBSCRIBE_URL = "https://www.decodedsecurity.com/subscribe";

const LINKS = [
  { label: "Home", href: `${BASE}/`, external: true },
  { label: "Start Here", href: `${BASE}/start-here`, external: true },
  { label: "About", href: `${BASE}/about`, external: true },
  { label: "Newsletter", href: `${BASE}/newsletter`, external: true },
  { label: "Tools", href: QUIZ_HOME, external: false },
  { label: "All Resources", href: `${BASE}/resources`, external: true },
];

export default function TopNav() {
  // Load the two fonts Gumroad site uses: Archivo for the brand, IBM Plex Sans for the links.
  // IBM Plex Mono is already loaded by every page so we don't re-load it.
  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Archivo:wght@700;800&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap";
    document.head.appendChild(link);
    return () => { try { document.head.removeChild(link); } catch (e) {} };
  }, []);

  const displayFont = "'Archivo', system-ui, sans-serif";
  const sansFont = "'IBM Plex Sans', system-ui, -apple-system, Segoe UI, Roboto, sans-serif";

  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 20,
        background: COLORS.black,
        borderBottom: `1px solid ${COLORS.border}`,
        marginLeft: -16,
        marginRight: -16,
        marginTop: -24,
        marginBottom: 24,
      }}
    >
      <div
        style={{
          maxWidth: 1080,
          margin: "0 auto",
          padding: "12px 22px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "8px 16px",
          flexWrap: "wrap",
        }}
      >
        <a
          href={`${BASE}/`}
          style={{
            fontFamily: displayFont,
            fontWeight: 800,
            color: COLORS.white,
            textDecoration: "none",
            fontSize: "1.02rem",
            letterSpacing: "-0.01em",
          }}
        >
          Decoded Security
        </a>

        <div style={{ display: "flex", alignItems: "center", gap: 2, flexWrap: "wrap" }}>
          {LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
              style={{
                color: COLORS.muted,
                textDecoration: "none",
                fontFamily: sansFont,
                fontWeight: 500,
                fontSize: "14.5px",
                padding: "8px 12px",
                borderRadius: 8,
                transition: "all 150ms",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = COLORS.mutedHover;
                e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.06)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = COLORS.muted;
                e.currentTarget.style.backgroundColor = "transparent";
              }}
            >
              {link.label}
            </a>
          ))}
          <a
            href={SUBSCRIBE_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: COLORS.red,
              color: "#ffffff",
              fontWeight: 700,
              textDecoration: "none",
              fontFamily: sansFont,
              fontSize: "14.5px",
              padding: "8px 14px",
              borderRadius: 8,
              marginLeft: 4,
              transition: "filter 150ms",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.filter = "brightness(1.08)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.filter = "brightness(1)"; }}
          >
            Subscribe
          </a>
        </div>
      </div>
    </nav>
  );
}
