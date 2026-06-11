import { Send } from "lucide-react";
import { C, F, glass } from "../tokens.js";
import { useCursor } from "../cursor.js";
import { useI18n } from "../i18n.jsx";
import Reveal from "./Reveal.jsx";

const LINKS = [
  { Icon: Send, label: "Telegram", handle: "@arkenstudio", href: "https://t.me/arkenstudio" },
];

function rowEnter(e) {
  e.currentTarget.style.background = "var(--hover)";
  e.currentTarget.style.borderColor = "var(--border-strong)";
}
function rowLeave(e) {
  e.currentTarget.style.background = "transparent";
  e.currentTarget.style.borderColor = "var(--glass-border)";
}

export default function Contact() {
  const { cIn, cOut } = useCursor();
  const { t } = useI18n();

  return (
    <section id="contact" style={{ padding: "100px 24px" }}>
      <Reveal>
        <div
          style={{
            ...glass,
            position: "relative",
            maxWidth: 560,
            margin: "0 auto",
            borderRadius: 24,
            padding: "48px 40px",
            textAlign: "center",
            overflow: "hidden",
          }}
        >
          <div
            aria-hidden
            className="ark-glow"
            style={{
              position: "absolute",
              top: "-40%",
              left: "50%",
              transform: "translateX(-50%)",
              width: 360,
              height: 360,
              borderRadius: "50%",
              background: "var(--accent-glow)",
              filter: "blur(80px)",
              pointerEvents: "none",
            }}
          />
          <div style={{ position: "relative" }}>
            <div style={{ fontSize: "2.4rem", marginBottom: 18 }}>✉️</div>
            <h2 style={{ fontFamily: F.display, fontSize: "clamp(1.6rem, 3.5vw, 2.3rem)", fontWeight: 700, letterSpacing: "-0.02em", margin: 0, color: C.text }}>
              {t.contact.heading}
            </h2>
            <p style={{ color: C.gray, lineHeight: 1.6, margin: "16px auto 36px", maxWidth: 420, fontSize: "1rem" }}>
              {t.contact.text}
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {LINKS.map(({ Icon, label, handle, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={(e) => { cIn(); rowEnter(e); }}
                  onMouseLeave={(e) => { cOut(); rowLeave(e); }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    padding: "16px 20px",
                    borderRadius: 14,
                    textDecoration: "none",
                    color: C.text,
                    background: "transparent",
                    border: `1px solid ${C.glassBorder}`,
                    transition: "background .2s, border-color .2s",
                  }}
                >
                  <Icon size={20} strokeWidth={1.7} color={C.accentText} />
                  <span style={{ fontSize: "0.96rem" }}>
                    {label} · <span style={{ fontFamily: F.mono, color: C.gray }}>{handle}</span>
                  </span>
                  <span style={{ marginLeft: "auto", color: C.gray }}>→</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
