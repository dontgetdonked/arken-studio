import { Zap, DollarSign, Shield, Code2 } from "lucide-react";
import { C, F, glass } from "../tokens.js";
import { useCursor } from "../cursor.js";
import { useI18n } from "../i18n.jsx";
import Reveal from "./Reveal.jsx";

const ITEMS = [
  { id: "speed", nr: "01", Icon: Zap },
  { id: "price", nr: "02", Icon: DollarSign },
  { id: "support", nr: "03", Icon: Shield },
  { id: "tech", nr: "04", Icon: Code2 },
];

function cardEnter(e) {
  e.currentTarget.style.transform = "translateY(-5px)";
  e.currentTarget.style.boxShadow = "0 24px 48px var(--card-shadow), 0 0 0 1px var(--card-ring)";
  e.currentTarget.style.borderColor = "var(--border-strong)";
}
function cardLeave(e) {
  e.currentTarget.style.transform = "translateY(0)";
  e.currentTarget.style.boxShadow = "none";
  e.currentTarget.style.borderColor = "var(--glass-border)";
}

export default function DeceNoi() {
  const { cIn, cOut } = useCursor();
  const { t } = useI18n();

  return (
    <section id="dece-noi" style={{ padding: "100px 24px", maxWidth: 1180, margin: "0 auto" }}>
      <Reveal>
        <p className="ark-eyebrow" style={{ color: C.accentText, marginBottom: 14 }}>{t.deceNoi.eyebrow}</p>
        <h2 style={{ fontFamily: F.display, fontSize: "clamp(1.9rem, 4vw, 2.9rem)", fontWeight: 700, letterSpacing: "-0.02em", margin: 0, maxWidth: 640, color: C.text }}>
          {t.deceNoi.heading}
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
        {ITEMS.map(({ id, nr, Icon }) => {
          const c = t.deceNoi.items[id];
          return (
            <Reveal key={id} delay={0.06}>
              <div
                onMouseEnter={(e) => { cIn(); cardEnter(e); }}
                onMouseLeave={(e) => { cOut(); cardLeave(e); }}
                style={{
                  ...glass,
                  borderRadius: 18,
                  padding: "28px 24px",
                  height: "100%",
                  transition: "transform .3s, box-shadow .3s, border-color .3s",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 22 }}>
                  <Icon size={22} color={C.accentText} strokeWidth={1.7} />
                  <span style={{ fontFamily: F.mono, color: C.grayDim, fontSize: "0.92rem", fontWeight: 600 }}>{nr}</span>
                </div>
                <h3 style={{ fontFamily: F.display, fontSize: "1.14rem", fontWeight: 700, margin: "0 0 10px", color: C.text }}>{c.title}</h3>
                <p style={{ color: C.gray, lineHeight: 1.6, margin: 0, fontSize: "0.92rem" }}>{c.desc}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
