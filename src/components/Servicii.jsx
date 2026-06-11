import { Globe, ShoppingBag, LayoutDashboard } from "lucide-react";
import { C, F, glass } from "../tokens.js";
import { useCursor } from "../cursor.js";
import { useI18n } from "../i18n.jsx";
import Reveal from "./Reveal.jsx";

// Structural only — strings resolved by id from i18n.
const ITEMS = [
  { id: "site", Icon: Globe, priceFrom: 150, popular: false },
  { id: "shop", Icon: ShoppingBag, priceFrom: 300, popular: true },
  { id: "app", Icon: LayoutDashboard, priceFrom: null, popular: false },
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

export default function Servicii() {
  const { cIn, cOut } = useCursor();
  const { t } = useI18n();

  return (
    <section id="servicii" style={{ padding: "100px 24px", maxWidth: 1180, margin: "0 auto" }}>
      <Reveal>
        <p className="ark-eyebrow" style={{ color: C.accentText, marginBottom: 14 }}>{t.servicii.eyebrow}</p>
        <h2 style={{ fontFamily: F.display, fontSize: "clamp(1.9rem, 4vw, 2.9rem)", fontWeight: 700, letterSpacing: "-0.02em", margin: 0, maxWidth: 680, color: C.text }}>
          {t.servicii.heading}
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
          const s = t.servicii.items[it.id];
          return (
            <Reveal key={it.id} delay={0.06}>
              <div
                onMouseEnter={(e) => { cIn(); cardEnter(e); }}
                onMouseLeave={(e) => { cOut(); cardLeave(e); }}
                style={{
                  ...glass,
                  position: "relative",
                  borderRadius: 18,
                  padding: "30px 28px",
                  height: "100%",
                  transition: "transform .3s, box-shadow .3s, border-color .3s",
                }}
              >
                {it.popular && (
                  <span
                    style={{
                      position: "absolute",
                      top: 24,
                      right: 24,
                      fontFamily: F.mono,
                      fontSize: "0.68rem",
                      fontWeight: 600,
                      color: C.accentText,
                      padding: "4px 11px",
                      borderRadius: 999,
                      border: `1px solid ${C.accentBorder}`,
                      background: C.accentBg,
                    }}
                  >
                    {t.servicii.popular}
                  </span>
                )}
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: 46,
                    height: 46,
                    borderRadius: 13,
                    background: C.accentBg,
                    border: `1px solid ${C.accentBorder}`,
                    marginBottom: 22,
                  }}
                >
                  <it.Icon size={22} color={C.accentText} strokeWidth={1.7} />
                </div>
                <h3 style={{ fontFamily: F.display, fontSize: "1.3rem", fontWeight: 700, margin: 0, letterSpacing: "-0.01em", color: C.text }}>{s.title}</h3>
                <p style={{ color: C.gray, lineHeight: 1.6, margin: "14px 0 26px", fontSize: "0.96rem" }}>{s.desc}</p>
                <div style={{ fontFamily: F.mono, fontSize: "1.05rem", fontWeight: 600, color: C.text }}>
                  {it.priceFrom == null ? (
                    t.servicii.onRequest
                  ) : (
                    <>
                      <span style={{ color: C.gray, fontWeight: 500 }}>{t.servicii.from} </span>{it.priceFrom}€
                    </>
                  )}
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>

      <Reveal delay={0.08}>
        <p style={{ textAlign: "center", color: C.gray, fontSize: "0.85rem", marginTop: 30 }}>
          {t.servicii.note}
        </p>
      </Reveal>
    </section>
  );
}
