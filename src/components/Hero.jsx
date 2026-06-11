import { useState, useEffect } from "react";
import { C, F } from "../tokens.js";
import { useCursor } from "../cursor.js";
import { useI18n } from "../i18n.jsx";
import Reveal from "./Reveal.jsx";

export default function Hero() {
  const { cIn, cOut } = useCursor();
  const { t, lang } = useI18n();
  const [typed, setTyped] = useState("");

  // Typing effect — restarts on language change, fully cancellable so the
  // old-language chain can't race the new one.
  useEffect(() => {
    const txt = t.hero.title;
    let i = 0;
    let cancelled = false;
    let inner;
    setTyped("");
    const start = setTimeout(() => {
      const run = () => {
        if (cancelled) return;
        if (i <= txt.length) {
          setTyped(txt.slice(0, i++));
          inner = setTimeout(run, 52 + Math.random() * 26);
        }
      };
      run();
    }, 400);
    return () => {
      cancelled = true;
      clearTimeout(start);
      clearTimeout(inner);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  const btnBase = {
    textDecoration: "none",
    fontSize: "0.98rem",
    fontWeight: 500,
    padding: "14px 28px",
    borderRadius: 999,
    transition: "background .2s, border-color .2s",
  };

  return (
    <section
      id="hero"
      style={{ position: "relative", padding: "120px 24px 90px", minHeight: "86vh", display: "flex", alignItems: "center" }}
    >
      <div style={{ position: "relative", maxWidth: 920, margin: "0 auto", textAlign: "center", zIndex: 1 }}>
        <Reveal>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 9,
              padding: "8px 16px",
              borderRadius: 999,
              background: C.glassBg,
              backdropFilter: "blur(16px)",
              WebkitBackdropFilter: "blur(16px)",
              border: `1px solid ${C.glassBorder}`,
              fontSize: "0.85rem",
              color: C.gray,
              marginBottom: 36,
            }}
          >
            <span
              className="ark-pdot"
              style={{ width: 6, height: 6, borderRadius: "50%", background: C.accent, boxShadow: `0 0 8px ${C.accent}` }}
            />
            {t.hero.badge}
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <h1
            style={{
              fontFamily: F.display,
              fontSize: "clamp(2.4rem, 6vw, 4.8rem)",
              fontWeight: 700,
              lineHeight: 1.04,
              letterSpacing: "-0.03em",
              margin: 0,
              minHeight: "1.1em",
              color: C.text,
            }}
          >
            {typed}
            <span
              className="ark-blink"
              style={{ display: "inline-block", width: 3, height: "0.82em", background: C.text, marginLeft: 4, verticalAlign: "text-bottom" }}
            />
          </h1>
        </Reveal>

        <Reveal delay={0.16}>
          <p style={{ fontSize: "clamp(1rem, 2vw, 1.2rem)", color: C.gray, maxWidth: 580, margin: "28px auto 0", lineHeight: 1.6 }}>
            {t.hero.subtitle}
          </p>
        </Reveal>

        <Reveal delay={0.24}>
          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap", marginTop: 40 }}>
            <a
              href="#contact"
              onMouseEnter={cIn}
              onMouseLeave={cOut}
              style={{ ...btnBase, background: C.btnBg, color: C.btnText }}
              onMouseOver={(e) => (e.currentTarget.style.background = C.btnHover)}
              onMouseOut={(e) => (e.currentTarget.style.background = C.btnBg)}
            >
              {t.hero.ctaPrimary}
            </a>
            <a
              href="#proiecte"
              onMouseEnter={cIn}
              onMouseLeave={cOut}
              style={{ ...btnBase, color: C.text, border: `1px solid ${C.btnBorder}` }}
              onMouseOver={(e) => (e.currentTarget.style.background = C.hover)}
              onMouseOut={(e) => (e.currentTarget.style.background = "transparent")}
            >
              {t.hero.ctaSecondary}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
