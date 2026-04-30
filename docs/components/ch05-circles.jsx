/* Chapter 5 — The Five Circles
   Five rotating sigils, hover to expand
*/

const CIRCLES = [
  { id: "admin", name: "Admin · Tech & Systems", lead: "Cameron Ely-Murdock",
    desc: "The operational backbone. Internal systems, websites, tools, the technical platforms that hold the lattice together. Houses the Stewardship Council itself.",
    color: "#4a7c8a", angle: -90 },
  { id: "culture", name: "Culture · Community · Conflict", lead: "Matthew Duffy",
    desc: "The relational fabric. Onboarding, gathering rhythms, conflict mediation, the cultural codex that names the threshold of belonging.",
    color: "#b8623a", angle: -18 },
  { id: "story", name: "Story · Media · Campaign", lead: "Kathleen Rose",
    desc: "The voice that meets the world. Narrative, identity, campaign work, and the pollination of this practice into peer bioregions.",
    color: "#d4b04a", angle: 54 },
  { id: "programs", name: "Programming · Education · Events", lead: "Benjamin Life & Naya",
    desc: "The lived offerings. Solidarity Suppers, Commons Teach-Ins, neighborhood resilience workshops — the curriculum of how the Commons works.",
    color: "#5c7a4a", angle: 126 },
  { id: "finance", name: "Finance · Fundraising", lead: "Jordan \"Josie\" Siegel",
    desc: "Money in, money out. The quarterly budget cycle, contributor compensation, fiscal sponsorship, and the grant pipeline to the Commons.",
    color: "#a8842e", angle: 198 },
];

function CirclesDial() {
  const [active, setActive] = useState(0);
  const R = 180;
  const cx = 240, cy = 240;
  return (
    <div style={{ display: "grid", gridTemplateColumns: "minmax(0,480px) minmax(0,1fr)", gap: 60, alignItems: "center" }}>
      <div style={{ position: "relative" }}>
        <svg viewBox="0 0 480 480" style={{ width: "100%", display: "block" }}>
          <defs>
            <radialGradient id="dial-glow" cx="50%" cy="50%">
              <stop offset="0%" stopColor="#f0e8d8" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#f0e8d8" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx={cx} cy={cy} r="200" fill="url(#dial-glow)" />
          <circle cx={cx} cy={cy} r="140" fill="none" stroke="#a89a7a" strokeWidth="0.8" opacity="0.5" strokeDasharray="2 6" />
          <circle cx={cx} cy={cy} r="60" fill="none" stroke="#a89a7a" strokeWidth="0.8" opacity="0.4" />

          {/* center label */}
          <text x={cx} y={cy - 4} textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontStyle="italic" fontSize="20" fill="#3a352d">
            Stewardship
          </text>
          <text x={cx} y={cy + 16} textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontStyle="italic" fontSize="20" fill="#3a352d">
            Council
          </text>

          {/* spokes & nodes */}
          {CIRCLES.map((c, i) => {
            const rad = (c.angle * Math.PI) / 180;
            const x = cx + Math.cos(rad) * R;
            const y = cy + Math.sin(rad) * R;
            const isActive = i === active;
            return (
              <g key={c.id} style={{ cursor: "pointer" }} onMouseEnter={() => setActive(i)} onClick={() => setActive(i)}>
                <line x1={cx} y1={cy} x2={x} y2={y} stroke={c.color} strokeWidth={isActive ? 1.4 : 0.6} opacity={isActive ? 0.7 : 0.3} />
                <circle cx={x} cy={y} r={isActive ? 28 : 22} fill={c.color} opacity={isActive ? 0.95 : 0.7} style={{ transition: "all 0.4s ease" }} />
                <circle cx={x} cy={y} r={isActive ? 36 : 0} fill="none" stroke={c.color} strokeWidth="1" opacity="0.4" style={{ transition: "all 0.4s ease" }} />
                <text x={x} y={y + 4} textAnchor="middle" fontFamily="Outfit, sans-serif" fontSize="11" fontWeight="500" fill="#f7f2e6">
                  {String(i + 1).padStart(2, "0")}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      <div>
        <div className="eyebrow" style={{ color: CIRCLES[active].color, marginBottom: 12 }}>
          Circle {String(active + 1).padStart(2, "0")} of 05
        </div>
        <h3 style={{ fontStyle: "italic", marginBottom: 8 }}>{CIRCLES[active].name}</h3>
        <div className="hand" style={{ fontSize: 22, color: "var(--c-ink-mute)", marginBottom: 20 }}>
          led by {CIRCLES[active].lead}
        </div>
        <p className="body" style={{ minHeight: 120 }}>{CIRCLES[active].desc}</p>
        <div style={{ display: "flex", gap: 8, marginTop: 24 }}>
          {CIRCLES.map((c, i) => (
            <button key={c.id} onClick={() => setActive(i)}
              style={{
                width: 38, height: 38, borderRadius: "50%",
                border: i === active ? `2px solid ${c.color}` : "1px solid var(--c-ink-mute)",
                background: i === active ? c.color : "transparent",
                color: i === active ? "#f7f2e6" : "var(--c-ink-soft)",
                fontFamily: "Outfit, sans-serif", fontSize: 11, fontWeight: 500,
                cursor: "pointer", transition: "all 0.3s ease"
              }}>
              {String(i + 1).padStart(2, "0")}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function ChCircles() {
  return (
    <div className="chapter paper">
      <div className="chapter-inner">
        <div style={{ textAlign: "center", maxWidth: 760, margin: "0 auto 60px" }}>
          <Reveal><Eyebrow>Chapter Four · The Body of Spirit</Eyebrow></Reveal>
          <Reveal delay={1}><h2 style={{ margin: "20px 0 24px" }}>Five circles, <em>one council</em>.</h2></Reveal>
          <Reveal delay={2}>
            <p className="lede">
              Spirit's work is held by five operating circles — each with a lead,
              each meeting at the center as the Stewardship Council.
              Hover or tap a circle to meet it.
            </p>
          </Reveal>
        </div>
        <Reveal delay={2}><CirclesDial /></Reveal>
      </div>
    </div>
  );
}

Object.assign(window, { ChCircles });
