import { useRef, useEffect } from "react";

export default function Reveal({ children, delay = 0, style: xStyle = {}, className = "" }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.opacity = "1";
          el.style.transform = "none";
          obs.disconnect();
        }
      },
      { threshold: 0.07, rootMargin: "0px 0px -40px 0px" }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: 0,
        transform: "translateY(26px)",
        transition: `opacity 0.62s ease ${delay}s, transform 0.62s ease ${delay}s`,
        ...xStyle,
      }}
    >
      {children}
    </div>
  );
}
