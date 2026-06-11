import { C, F, glass } from "../tokens.js";
import { useCursor } from "../cursor.js";
import { useI18n } from "../i18n.jsx";
import Reveal from "./Reveal.jsx";

export default function Cta() {
  const { cIn, cOut } = useCursor();
  const { t } = useI18n();

  return (
    <section style={{ padding: "40px 24px 60px", maxWidth: 1180, margin: "0 auto" }}>
      <Reveal>
        <div
          style={{
            ...glass,
            position: "relative",
            borderRadius: 24,
            padding: "56px 40px",
            textAlign: "center",
            overflow: "hidden",
          }}
        >
          <div
            aria-hidden
            className="ark-glow"
            style={{
              position: "absolute",
              top: "-50%",
              left: "50%",
              transform: "translateX(-50%)",
              width: 460,
              height: 460,
              borderRadius: "50%",
              background: "var(--accent-glow)",
              filter: "blur(90px)",
              pointerEvents: "none",
            }}
          />
          <div style={{ position: "relative" }}>
            <h2 style={{ fontFamily: F.display, fontSize: "clamp(1.8rem, 4vw, 2.6rem)", fontWeight: 700, letterSpacing: "-0.02em", margin: 0, color: C.text, maxWidth: 600, marginInline: "auto" }}>
              {t.cta.heading}
            </h2>
            <p style={{ color: C.gray, lineHeight: 1.6, margin: "18px auto 32px", maxWidth: 440, fontSize: "1.02rem" }}>
              {t.cta.text}
            </p>
            <a
              href="#contact"
              onMouseEnter={cIn}
              onMouseLeave={cOut}
              style={{
                display: "inline-block",
                textDecoration: "none",
                fontSize: "1rem",
                fontWeight: 600,
                padding: "15px 34px",
                borderRadius: 999,
                background: C.btnBg,
                color: C.btnText,
                transition: "background .2s",
              }}
              onMouseOver={(e) => (e.currentTarget.style.background = C.btnHover)}
              onMouseOut={(e) => (e.currentTarget.style.background = C.btnBg)}
            >
              {t.cta.button}
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
