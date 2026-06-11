import { C, F, glass } from "../tokens.js";
import { useCursor } from "../cursor.js";
import { useI18n } from "../i18n.jsx";
import Reveal from "./Reveal.jsx";

// Brand names + gradients/emoji are data; tag/desc come from i18n by id.
const ITEMS = [
  { id: "barber", name: "Monarch Barbershop", emoji: "💈", gradient: "linear-gradient(135deg, #0f0f0f, #1a1a2e, #0f3460)" },
  { id: "bistro", name: "Bistro Lumina", emoji: "🍽️", gradient: "linear-gradient(135deg, #0a0a0a, #1a0a1a, #4a1a3a)" },
  { id: "dental", name: "DentaCare Clinic", emoji: "🏥", gradient: "linear-gradient(135deg, #0a0f0a, #0a1f0a, #1a3a1a)" },
  { id: "flowdesk", name: "FlowDesk CRM", emoji: "🤖", gradient: "linear-gradient(135deg, #0a0a12, #141430, #2a1a4a)" },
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

export default function Proiecte() {
  const { cIn, cOut } = useCursor();
  const { t } = useI18n();

  return (
    <section id="proiecte" style={{ padding: "100px 24px", maxWidth: 1180, margin: "0 auto" }}>
      <Reveal>
        <p className="ark-eyebrow" style={{ color: C.accentText, marginBottom: 14 }}>{t.proiecte.eyebrow}</p>
        <h2 style={{ fontFamily: F.display, fontSize: "clamp(1.9rem, 4vw, 2.9rem)", fontWeight: 700, letterSpacing: "-0.02em", margin: 0, maxWidth: 640, color: C.text }}>
          {t.proiecte.heading}
        </h2>
      </Reveal>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 20,
          marginTop: 48,
        }}
      >
        {ITEMS.map((it) => {
          const p = t.proiecte.items[it.id];
          return (
            <Reveal key={it.id} delay={0.06}>
              <div
                onMouseEnter={(e) => { cIn(); cardEnter(e); }}
                onMouseLeave={(e) => { cOut(); cardLeave(e); }}
                style={{
                  ...glass,
                  borderRadius: 18,
                  overflow: "hidden",
                  height: "100%",
                  transition: "transform .3s, box-shadow .3s, border-color .3s",
                }}
              >
                {/* Thumbnail (intentionally dark preview, both themes) */}
                <div
                  style={{
                    height: 190,
                    background: it.gradient,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    position: "relative",
                  }}
                >
                  <span style={{ fontSize: "3.2rem" }}>{it.emoji}</span>
                  <span
                    className="ark-eyebrow"
                    style={{ position: "absolute", bottom: 14, right: 16, fontSize: "0.66rem", color: "rgba(255,255,255,0.5)" }}
                  >
                    {t.proiecte.preview}
                  </span>
                </div>

                {/* Body */}
                <div style={{ padding: "24px 24px 28px" }}>
                  <span style={{ fontFamily: F.mono, color: C.gray, fontSize: "0.76rem", letterSpacing: "0.04em" }}>{p.tag}</span>
                  <h3 style={{ fontFamily: F.display, fontSize: "1.22rem", fontWeight: 700, margin: "8px 0 10px", letterSpacing: "-0.01em", color: C.text }}>{it.name}</h3>
                  <p style={{ color: C.gray, lineHeight: 1.6, margin: "0 0 20px", fontSize: "0.92rem" }}>{p.desc}</p>
                  <a
                    href="#contact"
                    onMouseEnter={cIn}
                    onMouseLeave={cOut}
                    style={{ color: C.accentText, textDecoration: "none", fontSize: "0.9rem", fontWeight: 600 }}
                  >
                    {t.proiecte.contact}
                  </a>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
