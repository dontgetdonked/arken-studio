import { useRef, useEffect } from "react";
import { CursorContext } from "./cursor.js";
import { ThemeProvider } from "./theme.jsx";
import { I18nProvider } from "./i18n.jsx";
import Background from "./components/Background.jsx";
import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import Stats from "./components/Stats.jsx";
import Servicii from "./components/Servicii.jsx";
import Process from "./components/Process.jsx";
import DeceNoi from "./components/DeceNoi.jsx";
import Proiecte from "./components/Proiecte.jsx";
import Cta from "./components/Cta.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import ScrollTop from "./components/ScrollTop.jsx";

export default function App() {
  const cursorRef = useRef(null);

  useEffect(() => {
    const mv = (e) => {
      if (cursorRef.current) {
        cursorRef.current.style.left = e.clientX + "px";
        cursorRef.current.style.top = e.clientY + "px";
      }
    };
    window.addEventListener("mousemove", mv, { passive: true });
    return () => window.removeEventListener("mousemove", mv);
  }, []);

  const cIn = () => {
    const el = cursorRef.current;
    if (!el) return;
    el.style.width = "28px";
    el.style.height = "28px";
    el.style.background = "rgba(255,255,255,0.12)";
    el.style.border = "1px solid rgba(255,255,255,0.4)";
  };
  const cOut = () => {
    const el = cursorRef.current;
    if (!el) return;
    el.style.width = "10px";
    el.style.height = "10px";
    el.style.background = "#fff";
    el.style.border = "none";
  };

  return (
    <ThemeProvider>
      <I18nProvider>
        <CursorContext.Provider value={{ cIn, cOut }}>
          <div
            id="ark-cursor"
            ref={cursorRef}
            style={{
              position: "fixed",
              pointerEvents: "none",
              zIndex: 9999,
              borderRadius: "50%",
              background: "#fff",
              width: "10px",
              height: "10px",
              transform: "translate(-50%,-50%)",
              mixBlendMode: "difference",
              transition: "width .16s, height .16s, background .16s",
              left: "-100px",
              top: "-100px",
            }}
          />
          {/* Transparent wrapper — Background (fixed, z-index:-1) must show through */}
          <div style={{ position: "relative", minHeight: "100vh", overflowX: "hidden" }}>
            <Background />
            <Nav />
            <main>
              <Hero />
              <Stats />
              <Servicii />
              <Process />
              <DeceNoi />
              <Proiecte />
              <Cta />
              <Contact />
            </main>
            <Footer />
            <ScrollTop />
          </div>
        </CursorContext.Provider>
      </I18nProvider>
    </ThemeProvider>
  );
}
