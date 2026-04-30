/* ==================================================
   Atoms — small reusable building blocks
   ================================================== */

const { useState, useEffect, useRef, useMemo, useCallback } = React;

// IntersectionObserver-driven reveal hook
function useReveal(threshold = 0.18) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setSeen(true);
        obs.disconnect();
      }
    }, { threshold });
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, seen];
}

// Reveal wrapper element
function Reveal({ children, delay = 0, as: Tag = "div", className = "", ...rest }) {
  const [ref, seen] = useReveal();
  const cls = `reveal ${seen ? "in" : ""} ${delay ? `delay-${delay}` : ""} ${className}`.trim();
  return <Tag ref={ref} className={cls} {...rest}>{children}</Tag>;
}

// Eyebrow label with hairline
function Eyebrow({ children, className = "" }) {
  return <div className={`eyebrow ${className}`}>{children}</div>;
}

// Scroll progress hook (0..1 across the doc)
function useScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    function onScroll() {
      const h = document.documentElement;
      const total = h.scrollHeight - h.clientHeight;
      setP(total > 0 ? h.scrollTop / total : 0);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return p;
}

// Per-element scroll progress (0..1 as element traverses viewport)
function useElementProgress(ref) {
  const [p, setP] = useState(0);
  useEffect(() => {
    if (!ref.current) return;
    function onScroll() {
      const r = ref.current.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when top hits bottom of viewport, 1 when bottom hits top
      const total = r.height + vh;
      if (!total || !Number.isFinite(total)) { setP(0); return; }
      const past = vh - r.top;
      const next = past / total;
      setP(Number.isFinite(next) ? Math.max(0, Math.min(1, next)) : 0);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [ref]);
  return p;
}

// SVG glyphs — stylized, hand-feel
const Glyph = {
  Mountain: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M2 20 L8 8 L12 14 L16 6 L22 20 Z" />
      <path d="M7 11 L9 9 L11 11" opacity="0.5" />
    </svg>
  ),
  Leaf: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M4 20 C4 12, 12 4, 20 4 C20 12, 12 20, 4 20 Z" />
      <path d="M4 20 L20 4" opacity="0.5" />
    </svg>
  ),
  Drop: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 3 C12 3, 5 11, 5 16 a7 7 0 0 0 14 0 C19 11, 12 3, 12 3 Z" />
    </svg>
  ),
  Spiral: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 20 a8 8 0 1 1 8 -8 a6 6 0 1 1 -6 6 a4 4 0 1 1 4 -4 a2 2 0 1 1 -2 2" />
    </svg>
  ),
  Circle: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" {...props}>
      <circle cx="12" cy="12" r="9" />
    </svg>
  ),
  Sun: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" {...props}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2 v3 M12 19 v3 M2 12 h3 M19 12 h3 M5 5 l2 2 M17 17 l2 2 M5 19 l2 -2 M17 7 l2 -2" />
    </svg>
  ),
  Aspen: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" {...props}>
      <path d="M6 22 L6 6 M12 22 L12 4 M18 22 L18 7" />
      <ellipse cx="6" cy="9" rx="0.6" ry="2" fill="currentColor" opacity="0.4" />
      <ellipse cx="12" cy="7" rx="0.6" ry="2" fill="currentColor" opacity="0.4" />
      <ellipse cx="18" cy="10" rx="0.6" ry="2" fill="currentColor" opacity="0.4" />
    </svg>
  ),
  Mycelium: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" {...props}>
      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
      <path d="M12 12 L4 6 M12 12 L20 6 M12 12 L4 18 M12 12 L20 18 M12 12 L12 3 M12 12 L12 21" opacity="0.7" />
      <circle cx="4" cy="6" r="1" fill="currentColor" opacity="0.6" />
      <circle cx="20" cy="6" r="1" fill="currentColor" opacity="0.6" />
      <circle cx="4" cy="18" r="1" fill="currentColor" opacity="0.6" />
      <circle cx="20" cy="18" r="1" fill="currentColor" opacity="0.6" />
      <circle cx="12" cy="3" r="1" fill="currentColor" opacity="0.6" />
      <circle cx="12" cy="21" r="1" fill="currentColor" opacity="0.6" />
    </svg>
  )
};

// Hand-drawn-feeling underline
function Underline({ children }) {
  return (
    <span style={{ position: "relative", display: "inline-block" }}>
      {children}
      <svg style={{ position: "absolute", left: 0, right: 0, bottom: -6, width: "100%", height: 8 }} viewBox="0 0 200 8" preserveAspectRatio="none">
        <path d="M2 5 Q 50 2, 100 4 T 198 4" stroke="currentColor" strokeWidth="1.2" fill="none" opacity="0.55" strokeLinecap="round" />
      </svg>
    </span>
  );
}

Object.assign(window, { useReveal, Reveal, Eyebrow, useScrollProgress, useElementProgress, Glyph, Underline });
