import { C, F, glass } from "../tokens.js";
import { useI18n } from "../i18n.jsx";
import Reveal from "./Reveal.jsx";

const STEPS = [
  { id: "brief", nr: "01" },
  { id: "design", nr: "02" },
  { id: "build", nr: "03" },
  { id: "launch", nr: "04" },
];

export default function Process() {
  const { t } = useI18n();

  return (
    <section style={{ padding: "100px 24px", maxWidth: 1180, margin: "0 auto" }}>
      <Reveal>
        <p className="ark-eyebrow" style={{ color: C.accentText, marginBottom: 14 }}>{t.process.eyebrow}</p>
        <h2 style={{ fontFamily: F.display, fontSize: "clamp(1.9rem, 4vw, 2.9rem)", fontWeight: 700, letterSpacing: "-0.02em", margin: 0, maxWidth: 640, color: C.text }}>
          {t.process.heading}
        </h2>
      </Reveal>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 20,
          marginTop: 48,
        }}
      >
        {STEPS.map(({ id, nr }, idx) => {
          const s = t.process.steps[id];
          return (
            <Reveal key={id} delay={0.06 * idx}>
              <div style={{ ...glass, borderRadius: 18, padding: "28px 24px", height: "100%", position: "relative" }}>
                <div
                  style={{
                    fontFamily: F.mono,
                    fontSize: "0.8rem",
                    fontWeight: 600,
                    color: C.accentText,
                    width: 40,
                    height: 40,
                    borderRadius: 12,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: C.accentBg,
                    border: `1px solid ${C.accentBorder}`,
                    marginBottom: 20,
                  }}
                >
                  {nr}
                </div>
                <h3 style={{ fontFamily: F.display, fontSize: "1.14rem", fontWeight: 700, margin: "0 0 10px", color: C.text }}>{s.title}</h3>
                <p style={{ color: C.gray, lineHeight: 1.6, margin: 0, fontSize: "0.92rem" }}>{s.desc}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
