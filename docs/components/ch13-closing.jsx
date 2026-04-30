/* Chapter 13 — Closing
   Aspen grove. Institutional submission. The invitation.
*/

const CLOSING_BG = "https://images.squarespace-cdn.com/content/v1/68684551c648ad40d73bfcea/061774a6-e030-4a99-b9c0-ba0fb3498979/A7C05316.jpg?format=2500w";

function AspenGrove() {
  const trunks = useMemo(() => {
    return Array.from({ length: 9 }).map((_, i) => ({
      x: 60 + i * 95 + (Math.sin(i * 1.3) * 18),
      h: 380 + Math.sin(i * 0.7) * 30,
      w: 14 + (i % 3) * 3,
      delay: i * 0.15,
    }));
  }, []);
  return (
    <svg viewBox="0 0 900 460" style={{ width: "100%", maxWidth: 920, margin: "0 auto", display: "block" }}>
      <defs>
        <linearGradient id="aspen-trunk" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#d8cdb6" />
          <stop offset="50%" stopColor="#f0e8d8" />
          <stop offset="100%" stopColor="#a89a7a" />
        </linearGradient>
      </defs>
      {/* shared root system underneath */}
      <g stroke="#a8842e" strokeWidth="1" fill="none" opacity="0.5">
        {trunks.map((t, i) => trunks.slice(i + 1).map((u, j) => (
          <path key={`${i}-${j}`} d={`M ${t.x + t.w / 2} 440 Q ${(t.x + u.x) / 2} ${455 + (i % 2) * 8}, ${u.x + u.w / 2} 440`} opacity={0.4 - j * 0.05} />
        )))}
      </g>
      <line x1="0" y1="440" x2="900" y2="440" stroke="#5a4a3a" strokeWidth="0.6" opacity="0.5" strokeDasharray="2 4" />

      {trunks.map((t, i) => (
        <g key={i}>
          <rect x={t.x} y={440 - t.h} width={t.w} height={t.h} fill="url(#aspen-trunk)" />
          {/* aspen eyes */}
          {Array.from({ length: 5 }).map((_, j) => (
            <ellipse key={j} cx={t.x + t.w / 2} cy={440 - t.h * 0.2 - j * (t.h * 0.16)} rx={t.w * 0.35} ry={2.5} fill="#3a352d" opacity="0.55" />
          ))}
          {/* gold canopy */}
          <circle cx={t.x + t.w / 2} cy={440 - t.h} r={28 + (i % 3) * 6} fill="#d4b04a" opacity="0.6" />
          <circle cx={t.x + t.w / 2 - 12} cy={440 - t.h - 10} r={20} fill="#c8a040" opacity="0.55" />
          <circle cx={t.x + t.w / 2 + 14} cy={440 - t.h - 6} r={22} fill="#e0c060" opacity="0.5" />
        </g>
      ))}
    </svg>
  );
}

function ChClosing() {
  const ref = useRef(null);
  const p = useElementProgress(ref);
  return (
    <div ref={ref} className="chapter dark" style={{ background: "#1a1814", paddingBottom: "12vh" }}>
      <div className="photo-bg" style={{
        backgroundImage: `url(${CLOSING_BG})`,
        opacity: 0.35,
        transform: `translateY(${p * -40}px)`
      }} />
      <div className="chapter-inner" style={{ textAlign: "center", maxWidth: 880 }}>
        <Reveal><Eyebrow style={{ color: "rgba(247,242,230,0.65)" }}>Coda · The Practice</Eyebrow></Reveal>
        <Reveal delay={1}>
          <h2 style={{ margin: "20px 0 28px", color: "#f7f2e6" }}>
            Institutional <em>submission</em>.
          </h2>
        </Reveal>
        <Reveal delay={2}>
          <p className="lede" style={{ color: "rgba(247,242,230,0.88)", maxWidth: 720, margin: "0 auto 36px" }}>
            The deliberate practice of transferring responsibility from Spirit
            to the Commons, as fast as the Commons can absorb it. Of building
            an institution whose central ambition is to become unnecessary.
          </p>
        </Reveal>

        <Reveal delay={3}>
          <div style={{ margin: "60px 0 40px", filter: "drop-shadow(0 30px 50px rgba(0,0,0,0.4))" }}>
            <AspenGrove />
          </div>
        </Reveal>

        <Reveal delay={3}>
          <p className="body" style={{ maxWidth: 680, margin: "0 auto 32px", color: "rgba(247,242,230,0.78)" }}>
            An aspen grove looks like many trees. Underneath, it is one organism —
            a single root system that sends up trunks where the light is good.
            Spirit and the Commons share that posture. One body, many trunks.
            One practice, many hands.
          </p>
        </Reveal>

        <Reveal delay={4}>
          <div className="divider-leaf" style={{ color: "rgba(247,242,230,0.4)", margin: "60px auto" }}>
            <Glyph.Aspen style={{ width: 24, height: 24 }} />
          </div>
        </Reveal>

        <Reveal delay={4}>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <a href="https://www.spiritofthefrontrange.org/" target="_blank" rel="noopener" style={ctaStyle("#d4b04a")}>
              Spirit of the Front Range →
            </a>
            <a href="https://www.frontrangecommons.org/" target="_blank" rel="noopener" style={ctaStyle("#8a9a82")}>
              Front Range Commons →
            </a>
          </div>
        </Reveal>

        <Reveal delay={5}>
          <div style={{ marginTop: 80, fontFamily: "var(--sans)", fontSize: 11, letterSpacing: "0.32em", textTransform: "uppercase", color: "rgba(247,242,230,0.4)" }}>
            We care for what we share.
          </div>
          <div style={{ marginTop: 12, fontFamily: "var(--sans)", fontSize: 10, letterSpacing: "0.16em", color: "rgba(247,242,230,0.3)" }}>
            Living spec · April 29, 2026 · drafted in the room
          </div>
        </Reveal>
      </div>
    </div>
  );
}

function ctaStyle(color) {
  return {
    fontFamily: "var(--sans)", fontSize: 12, letterSpacing: "0.24em", textTransform: "uppercase",
    color: "#1a1814", background: color,
    padding: "16px 28px", borderRadius: 999, textDecoration: "none",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
    boxShadow: `0 12px 30px ${color}40`,
    display: "inline-block",
  };
}

Object.assign(window, { ChClosing });
