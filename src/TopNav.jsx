import { useEffect } from "react";

// =============================================================================
// DECODED SECURITY — SHARED TOP NAVIGATION BAR
// Navigates the quiz platform's own categories. All links stay on this site.
// Visual style borrowed from the Gumroad site for brand consistency.
// =============================================================================

const COLORS = {
  red: "#e64833",
  black: "#0d0d10",
  white: "#f6f4ef",
  border: "rgba(255,255,255,0.08)",
  muted: "#c9c6cd",
  mutedHover: "#ffffff",
};

// All links point to pages inside the quiz platform.
const LINKS = [
  { label: "Home", href: "/" },
  { label: "Diagnostics", href: "/diagnostics" },
  { label: "CISSP", href: "/cissp" },
  { label: "Articles", href: "/articles" },
  { label: "Tools", href: "/tools" },
  { label: "Flashcards", href: "/flashcards" },
  { label: "Guest", href: "/guest" },
];

export default function TopNav() {
  // Load the fonts the Gumroad site uses, for visual consistency:
  // Archivo (display) for the brand, IBM Plex Sans for the link labels.
  // IBM Plex Mono is already loaded by every page.
  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Archivo:wght@700;800&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap";
    document.head.appendChild(link);
    return () => { try { document.head.removeChild(link); } catch (e) {} };
  }, []);

  const displayFont = "'Archivo', system-ui, sans-serif";
  const sansFont = "'IBM Plex Sans', system-ui, -apple-system, Segoe UI, Roboto, sans-serif";

  // Detect current path so the active link is highlighted.
  const currentPath = typeof window !== "undefined"
    ? window.location.pathname.replace(/\/$/, "") || "/"
    : "/";

  const isActive = (href) => {
    if (href === "/") return currentPath === "/";
    return currentPath === href || currentPath.startsWith(href + "/");
  };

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
          href="/"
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
          {LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <a
                key={link.label}
                href={link.href}
                style={{
                  color: active ? COLORS.white : COLORS.muted,
                  textDecoration: "none",
                  fontFamily: sansFont,
                  fontWeight: active ? 700 : 500,
                  fontSize: "14.5px",
                  padding: "8px 12px",
                  borderRadius: 8,
                  backgroundColor: active ? "rgba(230, 72, 51, 0.15)" : "transparent",
                  transition: "all 150ms",
                }}
                onMouseEnter={(e) => {
                  if (!active) {
                    e.currentTarget.style.color = COLORS.mutedHover;
                    e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.06)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!active) {
                    e.currentTarget.style.color = COLORS.muted;
                    e.currentTarget.style.backgroundColor = "transparent";
                  }
                }}
              >
                {link.label}
              </a>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
