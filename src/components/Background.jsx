import { useEffect, useRef } from "react";
import { useTheme } from "../theme.jsx";

const COLORS = {
  dark: { dot: "rgba(255,255,255,0.55)", lineRGB: "255, 255, 255", lineAlpha: 0.12, opacity: "0.34" },
  light: { dot: "rgba(0,0,0,0.5)", lineRGB: "0, 0, 0", lineAlpha: 0.13, opacity: "0.5" },
};

// Full-viewport animated background, mounted once behind all content.
// position:fixed + z-index:-1 → spans the whole page as you scroll.
export default function Background() {
  const { theme } = useTheme();
  const canvasRef = useRef(null);
  const colorsRef = useRef(COLORS[theme === "light" ? "light" : "dark"]);

  // Colors update without tearing down the animation, so toggling theme
  // recolors particles in place instead of reshuffling their positions.
  useEffect(() => {
    colorsRef.current = COLORS[theme === "light" ? "light" : "dark"];
    if (canvasRef.current) canvasRef.current.style.opacity = colorsRef.current.opacity;
  }, [theme]);

  // Animation loop — seeded once, never torn down on theme change.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let raf;
    let w, h;
    const N = 54;
    const parts = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < N; i++) {
      parts.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
      });
    }

    const draw = () => {
      const { dot, lineRGB, lineAlpha } = colorsRef.current;
      ctx.clearRect(0, 0, w, h);

      ctx.fillStyle = dot;
      for (const p of parts) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h;
        if (p.y > h) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.3, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = 0; i < N; i++) {
        for (let j = i + 1; j < N; j++) {
          const dx = parts[i].x - parts[j].x;
          const dy = parts[i].y - parts[j].y;
          const dist = Math.hypot(dx, dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(parts[i].x, parts[i].y);
            ctx.lineTo(parts[j].x, parts[j].y);
            ctx.strokeStyle = `rgba(${lineRGB}, ${lineAlpha * (1 - dist / 120)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div aria-hidden style={{ position: "fixed", inset: 0, zIndex: -1, pointerEvents: "none", overflow: "hidden" }}>
      {/* static dot grid — CSS, no per-frame cost */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.5,
          backgroundImage: "radial-gradient(var(--grid-dot) 0.9px, transparent 0.9px)",
          backgroundSize: "38px 38px",
        }}
      />
      {/* ambient glow blobs */}
      <div
        className="ark-glow"
        style={{ position: "absolute", top: "-6%", left: "6%", width: 520, height: 520, borderRadius: "50%", background: "var(--glow-1)", filter: "blur(100px)" }}
      />
      <div
        className="ark-glow"
        style={{ position: "absolute", top: "40%", right: "4%", width: 460, height: 460, borderRadius: "50%", background: "var(--glow-2)", filter: "blur(100px)", animationDelay: "-7s" }}
      />
      <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, opacity: 0.34 }} />
    </div>
  );
}
