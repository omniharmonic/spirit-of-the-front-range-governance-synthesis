/* Chapter 6 — Spirit's Tiers
   Four-tier topographic org chart. Hover/click each tier to expand.
*/

const TIERS = [
  { id: "board", name: "The Board", role: "Legal compliance",
    detail: "Quarterly check-in. Bylaws, officers, fiduciary oversight. Appoints stewards. Perfunctory by design — the work happens elsewhere.",
    elev: "alpine ridge" },
  { id: "stewards", name: "Stewardship Council", role: "Strategy · vision · operations",
    detail: "The mother circle. Stewards plus circle leads. Decisions by consent. Holds the whole. Appoints the circle leads.",
    elev: "high meadow" },
  { id: "circles", name: "Circle Leads", role: "Circle-scope decisions",
    detail: "Each lead names purpose, project list, and rhythm. Sits on the Stewardship Council. Appoints project leads.",
    elev: "the foothills" },
  { id: "projects", name: "Project Leads", role: "Lead · Support · Safety",
    detail: "Three roles per project: a lead who drives, a support who assists, and a safety who guards alignment with the greater vision.",
    elev: "the plains where the work lives" },
];

function TopoChart() {
  const [active, setActive] = useState(1);
  return (
    <div style={{ position: "relative", width: "100%", maxWidth: 1080, margin: "0 auto" }}>
      <svg viewBox="0 0 1080 540" style={{ width: "100%", display: "block" }}>
        <defs>
          <linearGradient id="topo-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f0e8d8" />
            <stop offset="100%" stopColor="#e0d5b8" />
          </linearGradient>
        </defs>
        <rect width="1080" height="540" fill="url(#topo-sky)" />

        {/* layered topography */}
        {[
          { y: 90,  c: "#8a8478", h: 60 },
          { y: 200, c: "#9a9180", h: 80 },
          { y: 320, c: "#b8a888", h: 90 },
          { y: 440, c: "#c9b896", h: 100 },
        ].map((layer, i) => {
          const isActive = active === i;
          return (
            <g key={i} onClick={() => setActive(i)} style={{ cursor: "pointer" }}>
              <path
                d={`M0 ${layer.y + 20} 
                    Q 100 ${layer.y - 10}, 200 ${layer.y + 5}
                    T 400 ${layer.y - 5}
                    T 600 ${layer.y + 10}
                    T 800 ${layer.y - 8}
                    T 1080 ${layer.y + 5}
                    L 1080 ${layer.y + layer.h}
                    L 0 ${layer.y + layer.h} Z`}
                fill={layer.c}
                opacity={isActive ? 1 : 0.85}
                style={{ transition: "all 0.4s ease" }}
              />
              {/* hairline contour */}
              <path
                d={`M0 ${layer.y + 30} Q 100 ${layer.y}, 200 ${layer.y + 15}
                    T 400 ${layer.y + 5} T 600 ${layer.y + 20} T 800 ${layer.y + 2} T 1080 ${layer.y + 15}`}
                fill="none" stroke="#3a352d" strokeWidth="0.6" opacity={isActive ? 0.5 : 0.25}
              />
              {/* tier label */}
              <text x="40" y={layer.y + 50}
                fontFamily="Cormorant Garamond, serif" fontStyle="italic" fontSize={isActive ? 26 : 22}
                fill={isActive ? "#1f2420" : "#3a352d"} opacity={isActive ? 1 : 0.7}
                style={{ transition: "all 0.4s ease" }}>
                {TIERS[i].name}
              </text>
              <text x="40" y={layer.y + 70}
                fontFamily="Outfit, sans-serif" fontSize="10" letterSpacing="3" fill="#1f2420" opacity={isActive ? 0.7 : 0.45}>
                {TIERS[i].role.toUpperCase()}
              </text>

              {/* small circle marker */}
              <circle cx={920 + Math.sin(i) * 30} cy={layer.y + 30} r={isActive ? 8 : 5}
                fill="#a8842e" stroke="#f0e8d8" strokeWidth="2"
                style={{ transition: "all 0.4s ease" }} />
            </g>
          );
        })}

        {/* downward appoint arrows */}
        <g stroke="#3a352d" strokeWidth="1" opacity="0.4" fill="none" markerEnd="url(#arrow)">
          <defs>
            <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M0 0 L8 5 L0 10 z" fill="#3a352d" opacity="0.6" />
            </marker>
          </defs>
          <path d="M970 145 L970 215" />
          <path d="M970 265 L970 335" />
          <path d="M970 385 L970 455" />
        </g>
      </svg>

      {/* expanded detail card */}
      <div style={{
        marginTop: 28,
        background: "var(--c-bg-bone)",
        border: "1px solid rgba(58,53,45,0.15)",
        borderRadius: 6, padding: "24px 28px",
        display: "grid", gridTemplateColumns: "auto 1fr", gap: 28, alignItems: "center"
      }}>
        <div>
          <div className="eyebrow" style={{ color: "var(--c-aspen-deep)" }}>Tier {String(active + 1).padStart(2, "0")}</div>
          <div style={{ fontFamily: "var(--serif)", fontStyle: "italic", fontSize: 24, marginTop: 6 }}>{TIERS[active].name}</div>
          <div className="hand" style={{ fontSize: 20, color: "var(--c-ink-mute)" }}>{TIERS[active].elev}</div>
        </div>
        <p className="body" style={{ margin: 0 }}>{TIERS[active].detail}</p>
      </div>
    </div>
  );
}

function ChTiers() {
  return (
    <div className="chapter cream">
      <div className="chapter-inner">
        <div style={{ textAlign: "center", maxWidth: 760, margin: "0 auto 50px" }}>
          <Reveal><Eyebrow>Chapter Five · The Topography</Eyebrow></Reveal>
          <Reveal delay={1}><h2 style={{ margin: "20px 0 24px" }}>From the ridge<br/><em>down to the plains</em>.</h2></Reveal>
          <Reveal delay={2}>
            <p className="lede">
              Spirit organizes itself in four nested tiers — each appointed from above,
              each more rooted in the work below. Click a layer to descend.
            </p>
          </Reveal>
        </div>
        <Reveal delay={2}><TopoChart /></Reveal>
      </div>
    </div>
  );
}

Object.assign(window, { ChTiers });
