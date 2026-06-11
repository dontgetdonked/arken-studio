// All colors resolve through CSS variables (see index.css) so dark/light
// theming cascades automatically — no per-component color logic.
export const C = {
  bg: "var(--bg)",
  s1: "var(--s1)",
  s2: "var(--s2)",
  text: "var(--text)",
  white: "var(--text)", // kept for back-compat; "white" == primary text
  gray: "var(--gray)",
  grayDim: "var(--gray-dim)",

  border: "var(--border)",
  borderStrong: "var(--border-strong)",
  hover: "var(--hover)",

  glassBg: "var(--glass-bg)",
  glassBorder: "var(--glass-border)",

  navBg: "var(--nav-bg)",
  navDropdownBg: "var(--nav-dropdown-bg)",

  cardShadow: "var(--card-shadow)",
  cardRing: "var(--card-ring)",

  gridDot: "var(--grid-dot)",

  btnBg: "var(--btn-bg)",
  btnText: "var(--btn-text)",
  btnHover: "var(--btn-hover)",
  btnBorder: "var(--btn-border)",

  accent: "var(--accent)",
  accentText: "var(--accent-text)",
  accentBg: "var(--accent-bg)",
  accentBorder: "var(--accent-border)",
  accentGlow: "var(--accent-glow)",
};

export const glass = {
  background: C.glassBg,
  backdropFilter: "blur(16px)",
  WebkitBackdropFilter: "blur(16px)",
  border: `1px solid ${C.glassBorder}`,
};

export const F = {
  display: "var(--font-display)",
  body: "var(--font-body)",
  mono: "var(--font-mono)",
};
