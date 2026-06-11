import { C, F } from "../tokens.js";
import { useI18n } from "../i18n.jsx";
import Reveal from "./Reveal.jsx";

const ITEMS = [{ id: "delivery" }, { id: "reply" }, { id: "support" }];

export default function Stats() {
  const { t } = useI18n();

  return (
    <section style={{ padding: "20px 24px 40px", maxWidth: 1180, margin: "0 auto" }}>
      <Reveal>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 1,
            background: C.glassBorder,
            border: `1px solid ${C.glassBorder}`,
            borderRadius: 18,
            overflow: "hidden",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
          }}
        >
          {ITEMS.map((s) => {
            const st = t.stats.items[s.id];
            return (
              <div key={s.id} style={{ background: C.glassBg, padding: "30px 20px", textAlign: "center" }}>
                <div style={{ fontFamily: F.display, fontSize: "clamp(1.9rem, 4vw, 2.6rem)", fontWeight: 800, color: C.text, letterSpacing: "-0.02em", lineHeight: 1 }}>
                  {st.value}
                </div>
                <div style={{ fontFamily: F.mono, color: C.gray, fontSize: "0.74rem", marginTop: 10, letterSpacing: "0.03em" }}>
                  {st.label}
                </div>
              </div>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}
