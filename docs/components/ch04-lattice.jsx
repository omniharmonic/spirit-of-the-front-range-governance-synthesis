/* Chapter 4 — The Lattice
   Mycelial network animation. Threads grow under soil,
   blooms emerge as Commons projects.
*/

function LatticeWeb({ progress }) {
  // 12 nodes in organic positions, edges between near-neighbors
  const nodes = useMemo(() => {
    const seed = [
      [0.18, 0.30], [0.32, 0.55], [0.10, 0.72],
      [0.38, 0.20], [0.50, 0.45], [0.46, 0.78],
      [0.62, 0.32], [0.72, 0.58], [0.66, 0.85],
      [0.86, 0.42], [0.92, 0.70], [0.78, 0.18],
    ];
    return seed.map(([x, y], i) => ({ x: x * 900, y: y * 460, i }));
  }, []);
  const edges = useMemo(() => {
    const out = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        const d = Math.hypot(dx, dy);
        if (d < 220) out.push({ a: i, b: j, d });
      }
    }
    return out;
  }, [nodes]);

  const grow = Math.min(1, progress * 1.3);
  const bloom = Math.max(0, Math.min(1, (progress - 0.45) * 2));

  return (
    <svg viewBox="0 0 900 480" style={{ width: "100%", display: "block" }}>
      <defs>
        <linearGradient id="soil" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3a352d" />
          <stop offset="60%" stopColor="#2a2520" />
          <stop offset="100%" stopColor="#1f1c18" />
        </linearGradient>
        <radialGradient id="bloom-grad" cx="50%" cy="50%">
          <stop offset="0%" stopColor="#d4b04a" stopOpacity="1" />
          <stop offset="60%" stopColor="#d99770" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#d99770" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="900" height="480" fill="url(#soil)" />

      {/* hairline grid for soil texture */}
      <g stroke="#4a3f33" strokeWidth="0.3" opacity="0.4">
        {Array.from({ length: 18 }).map((_, i) => (
          <line key={`h${i}`} x1="0" x2="900" y1={i * 28} y2={i * 28 + 6} />
        ))}
      </g>

      {/* edges — mycelial threads */}
      <g stroke="#a8a878" strokeWidth="1" fill="none" strokeLinecap="round" opacity="0.85">
        {edges.map((e, i) => {
          const A = nodes[e.a], B = nodes[e.b];
          const mx = (A.x + B.x) / 2 + (Math.sin(i) * 12);
          const my = (A.y + B.y) / 2 + (Math.cos(i) * 12);
          const len = e.d;
          const startAt = (i / edges.length) * 0.6;
          const local = Math.max(0, Math.min(1, (grow - startAt) * 3));
          return (
            <path key={i}
              d={`M ${A.x} ${A.y} Q ${mx} ${my} ${B.x} ${B.y}`}
              pathLength="1"
              strokeDasharray="1"
              strokeDashoffset={1 - local}
              opacity={0.35 + local * 0.4}
            />
          );
        })}
      </g>

      {/* nodes */}
      <g>
        {nodes.map((n, i) => {
          const local = Math.max(0, Math.min(1, (grow - i * 0.04) * 4));
          return (
            <g key={i} opacity={local}>
              <circle cx={n.x} cy={n.y} r={3.5} fill="#d4b04a" />
              <circle cx={n.x} cy={n.y} r={6 + Math.sin(i) * 1.5} fill="none" stroke="#d4b04a" strokeWidth="0.6" opacity="0.5" />
            </g>
          );
        })}
      </g>

      {/* blooms — commons projects emerging from selected nodes */}
      <g>
        {[0, 3, 5, 8, 10].map((idx, k) => {
          const n = nodes[idx];
          const local = Math.max(0, Math.min(1, (bloom - k * 0.12) * 3));
          if (local <= 0) return null;
          return (
            <g key={k} transform={`translate(${n.x} ${n.y - 18 * local})`} opacity={local}>
              <line x1="0" y1={18 * local} x2="0" y2="0" stroke="#5c7a4a" strokeWidth="1.2" />
              <circle cx="0" cy="-2" r={6 * local} fill="url(#bloom-grad)" />
              <circle cx="0" cy="-2" r={2.2 * local} fill="#f0e8d8" />
            </g>
          );
        })}
      </g>

      {/* surface line */}
      <line x1="0" y1="40" x2="900" y2="40" stroke="#5a4a3a" strokeWidth="0.8" opacity="0.6" strokeDasharray="2 4" />
      <text x="20" y="32" fontFamily="Outfit, sans-serif" fontSize="9" letterSpacing="3" fill="#a89a7a" opacity="0.7">SURFACE · WHERE THE COMMONS BLOOMS</text>
      <text x="20" y="470" fontFamily="Outfit, sans-serif" fontSize="9" letterSpacing="3" fill="#a89a7a" opacity="0.7">UNDERGROUND · WHERE SPIRIT WEAVES</text>
    </svg>
  );
}

function ChLattice() {
  const ref = useRef(null);
  const p = useElementProgress(ref);
  return (
    <div ref={ref} className="chapter dark" style={{ background: "#1a1814" }}>
      <div className="chapter-inner">
        <div style={{ textAlign: "center", maxWidth: 800, margin: "0 auto 50px" }}>
          <Reveal><Eyebrow>Chapter Three · The Operating Metaphor</Eyebrow></Reveal>
          <Reveal delay={1}>
            <h2 style={{ margin: "20px 0 24px" }}>Spirit is the <em>lattice</em>.</h2>
          </Reveal>
          <Reveal delay={2}>
            <p className="lede" style={{ maxWidth: 680, margin: "0 auto" }}>
              Beneath the soil, mycelial threads weave a quiet infrastructure —
              the minimum scaffolding that makes the bloom possible.
              The bloom is the Commons. The threads are Spirit.
            </p>
          </Reveal>
        </div>

        <Reveal delay={2}>
          <div style={{ borderRadius: 12, overflow: "hidden", boxShadow: "0 30px 80px rgba(0,0,0,0.5)" }}>
            <LatticeWeb progress={p} />
          </div>
        </Reveal>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 32, marginTop: 60, maxWidth: 1080, margin: "60px auto 0" }}>
          <Reveal delay={3}>
            <div className="body" style={{ borderTop: "1px solid rgba(212, 176, 74, 0.4)", paddingTop: 16 }}>
              <div className="eyebrow" style={{ color: "var(--c-aspen)", marginBottom: 8 }}>Enable</div>
              Make easier the things that already want to happen.
            </div>
          </Reveal>
          <Reveal delay={4}>
            <div className="body" style={{ borderTop: "1px solid rgba(212, 176, 74, 0.4)", paddingTop: 16 }}>
              <div className="eyebrow" style={{ color: "var(--c-aspen)", marginBottom: 8 }}>Provide, don't perform</div>
              Hold the calendar, the platform, the email list — not the activity itself.
            </div>
          </Reveal>
          <Reveal delay={5}>
            <div className="body" style={{ borderTop: "1px solid rgba(212, 176, 74, 0.4)", paddingTop: 16 }}>
              <div className="eyebrow" style={{ color: "var(--c-aspen)", marginBottom: 8 }}>Down-regulate</div>
              As little ops as possible. The work is the relationships.
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { ChLattice });
