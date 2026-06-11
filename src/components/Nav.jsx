import { useState, useEffect } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";
import { C, F } from "../tokens.js";
import { useCursor } from "../cursor.js";
import { useTheme } from "../theme.jsx";
import { useI18n, LANGS } from "../i18n.jsx";

function ThemeToggle({ onHover, onLeave }) {
  const { theme, toggle } = useTheme();
  return (
    <button
      onClick={toggle}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      aria-label={theme === "dark" ? "Light mode" : "Dark mode"}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: 38,
        height: 38,
        borderRadius: 999,
        background: "transparent",
        border: `1px solid ${C.border}`,
        color: C.text,
        cursor: "pointer",
        transition: "background .2s, border-color .2s",
      }}
      onMouseOver={(e) => { e.currentTarget.style.background = C.hover; e.currentTarget.style.borderColor = C.borderStrong; }}
      onMouseOut={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.borderColor = C.border; }}
    >
      {theme === "dark" ? <Sun size={17} strokeWidth={1.8} /> : <Moon size={17} strokeWidth={1.8} />}
    </button>
  );
}

function LangSwitcher() {
  const { lang, setLang } = useI18n();
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 2,
        padding: 3,
        borderRadius: 999,
        border: `1px solid ${C.border}`,
        fontFamily: F.mono,
      }}
    >
      {LANGS.map((l) => {
        const active = l === lang;
        return (
          <button
            key={l}
            onClick={() => setLang(l)}
            aria-pressed={active}
            style={{
              padding: "5px 9px",
              borderRadius: 999,
              border: "none",
              cursor: "pointer",
              fontSize: "0.7rem",
              fontWeight: 600,
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              background: active ? C.accentBg : "transparent",
              color: active ? C.accentText : C.gray,
              transition: "background .2s, color .2s",
            }}
          >
            {l}
          </button>
        );
      })}
    </div>
  );
}

export default function Nav() {
  const { cIn, cOut } = useCursor();
  const { theme } = useTheme();
  const { t } = useI18n();
  const [open, setOpen] = useState(false);

  const LINKS = [
    { label: t.nav.services, href: "#servicii" },
    { label: t.nav.projects, href: "#proiecte" },
    { label: t.nav.why, href: "#dece-noi" },
  ];

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const Brand = (
    <a
      href="#"
      onMouseEnter={cIn}
      onMouseLeave={cOut}
      aria-label="Arken Studio"
      style={{ display: "inline-flex", alignItems: "center", textDecoration: "none" }}
    >
      <img
        src={theme === "light" ? "/logo-light.png" : "/logo-dark.png"}
        alt="Arken Studio"
        style={{ height: 26, width: "auto", display: "block" }}
      />
    </a>
  );

  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 100,
        background: C.navBg,
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderBottom: `1px solid ${C.border}`,
      }}
    >
      <div
        style={{
          maxWidth: 1180,
          margin: "0 auto",
          padding: "14px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {Brand}

        {/* Desktop */}
        <div className="ark-nav-desktop" style={{ display: "flex", alignItems: "center", gap: 24 }}>
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onMouseEnter={cIn}
              onMouseLeave={cOut}
              style={{ color: C.gray, textDecoration: "none", fontSize: "0.92rem", transition: "color .2s" }}
              onMouseOver={(e) => (e.currentTarget.style.color = C.text)}
              onMouseOut={(e) => (e.currentTarget.style.color = C.gray)}
            >
              {l.label}
            </a>
          ))}
          <LangSwitcher />
          <ThemeToggle onHover={cIn} onLeave={cOut} />
          <a
            href="#contact"
            onMouseEnter={cIn}
            onMouseLeave={cOut}
            style={{
              color: C.text,
              textDecoration: "none",
              fontSize: "0.92rem",
              padding: "9px 18px",
              borderRadius: 999,
              border: `1px solid ${C.btnBorder}`,
              transition: "background .2s",
            }}
            onMouseOver={(e) => (e.currentTarget.style.background = C.hover)}
            onMouseOut={(e) => (e.currentTarget.style.background = "transparent")}
          >
            {t.nav.talk}
          </a>
        </div>

        {/* Mobile controls */}
        <div className="ark-nav-burger" style={{ display: "none", alignItems: "center", gap: 10 }}>
          <LangSwitcher />
          <ThemeToggle onHover={() => {}} onLeave={() => {}} />
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
            style={{ background: "none", border: "none", color: C.text, cursor: "pointer", padding: 4 }}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {open && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 4,
            padding: "8px 24px 20px",
            background: C.navDropdownBg,
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            borderBottom: `1px solid ${C.border}`,
          }}
        >
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              style={{ color: C.gray, textDecoration: "none", fontSize: "1rem", padding: "12px 0" }}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            style={{
              color: C.text,
              textDecoration: "none",
              fontSize: "1rem",
              padding: "12px 18px",
              marginTop: 8,
              borderRadius: 999,
              textAlign: "center",
              border: `1px solid ${C.btnBorder}`,
            }}
          >
            {t.nav.talk}
          </a>
        </div>
      )}

      <style>{`
        @media (max-width: 767px) {
          .ark-nav-desktop { display: none !important; }
          .ark-nav-burger  { display: flex !important; }
        }
      `}</style>
    </nav>
  );
}
