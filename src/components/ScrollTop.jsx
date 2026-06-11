import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";
import { C } from "../tokens.js";
import { useCursor } from "../cursor.js";

export default function ScrollTop() {
  const { cIn, cOut } = useCursor();
  const [show, setShow] = useState(false);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      ticking = false;
      const scrolled = window.scrollY + window.innerHeight;
      const docH = document.documentElement.scrollHeight;
      // Appear once near the end of the page.
      setShow(scrolled > docH - 500);
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <button
      onClick={toTop}
      onMouseEnter={cIn}
      onMouseLeave={cOut}
      aria-label="Înapoi sus"
      style={{
        position: "fixed",
        right: 24,
        bottom: 24,
        zIndex: 200,
        width: 48,
        height: 48,
        borderRadius: 999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        color: C.text,
        background: C.glassBg,
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        border: `1px solid ${C.glassBorder}`,
        boxShadow: "0 8px 24px var(--card-shadow)",
        opacity: show ? 1 : 0,
        transform: show ? "translateY(0)" : "translateY(16px)",
        pointerEvents: show ? "auto" : "none",
        transition: "opacity .3s ease, transform .3s ease, background .2s, border-color .2s",
      }}
      onMouseOver={(e) => { e.currentTarget.style.background = C.hover; e.currentTarget.style.borderColor = C.borderStrong; }}
      onMouseOut={(e) => { e.currentTarget.style.background = C.glassBg; e.currentTarget.style.borderColor = C.glassBorder; }}
    >
      <ArrowUp size={20} strokeWidth={2} />
    </button>
  );
}
