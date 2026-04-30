/* Chapter 11 — Badges & Hats
   Try on different hats; see different views.
*/

const HATS = [
  { id: "steward", name: "Steward", icon: "✦", color: "#a8842e",
    sees: "Cross-circle strategy. The whole organism. The shape of next quarter.",
    decides: "Consents (or doesn't) on Stewardship Council motions. Coordinates leads." },
  { id: "circle", name: "Circle Lead", icon: "◐", color: "#4a7c8a",
    sees: "The circle's purpose, projects, people, and budget. The shape of this circle's quarter.",
    decides: "Defines the circle's project list. Appoints project leads. Brings circle voice to council." },
  { id: "project", name: "Project Lead", icon: "▲", color: "#b8623a",
    sees: "One project, end to end. The team of three: lead, support, safety. The deliverable.",
    decides: "What gets shipped, on what timeline. Who does what." },
  { id: "safety", name: "Safety", icon: "◇", color: "#5c7a4a",
    sees: "Whether the project still aligns with the integrity of the greater vision.",
    decides: "Calls stop. Calls go. Names drift, gently, before it sets." },
  { id: "commoner", name: "Commoner", icon: "○", color: "#d4b04a",
    sees: "The whole bioregion. Gatherings. Projects to fund. The cultural codex you've signed.",
    decides: "Votes for the Wisdom Council. Quadratic-votes the grant pool. Proposes projects." },
];

function ChBadges() {
  const [hat, setHat] = useState(0);
  const h = HATS[hat];
  return (
    <div className="chapter bone">
      <div className="chapter-inner">
        <div style={{ textAlign: "center", maxWidth: 800, margin: "0 auto 50px" }}>
          <Reveal><Eyebrow>Chapter Ten · Roles Without Egos</Eyebrow></Reveal>
          <Reveal delay={1}><h2 style={{ margin: "20px 0 24px" }}>Badges <em>you earn</em>.<br/>Hats <em>you wear</em>.</h2></Reveal>
          <Reveal delay={2}>
            <p className="lede">
              A badge is a permission — proof that you've learned to tie the knot.
              A hat is the role you're inhabiting in this moment.
              The same person carries many badges and changes hats by the hour.
              <strong style={{ fontWeight: 500, fontStyle: "normal" }}> Try one on.</strong>
            </p>
          </Reveal>
        </div>

        <Reveal delay={2}>
          <div style={{ display: "grid", gridTemplateColumns: "minmax(0,360px) 1fr", gap: 60, alignItems: "center", maxWidth: 980, margin: "0 auto" }}>
            {/* avatar */}
            <div style={{ position: "relative", height: 380, display: "grid", placeItems: "center" }}>
              <svg viewBox="0 0 320 380" style={{ width: "100%" }}>
                <ellipse cx="160" cy="350" rx="100" ry="12" fill="#3a352d" opacity="0.12" />
                {/* body */}
                <path d="M100 320 Q 100 220, 160 220 Q 220 220, 220 320 L 220 340 L 100 340 Z" fill="#6b6358" opacity="0.85" />
                {/* head */}
                <circle cx="160" cy="180" r="42" fill="#c9b896" />
                {/* hat */}
                <g style={{ transition: "all 0.5s ease" }}>
                  <ellipse cx="160" cy="148" rx="58" ry="8" fill={h.color} opacity="0.85" />
                  <path d={`M120 148 Q 120 110, 160 105 Q 200 110, 200 148 Z`} fill={h.color} />
                  <text x="160" y="135" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontStyle="italic" fontSize="22" fill="#f7f2e6">{h.icon}</text>
                </g>
                {/* badges on chest */}
                <g>
                  {HATS.map((b, i) => (
                    <g key={b.id} transform={`translate(${130 + (i % 3) * 22} ${260 + Math.floor(i / 3) * 22})`}>
                      <circle r="9" fill={i === hat ? b.color : "#f0e8d8"} stroke={b.color} strokeWidth="1" opacity={i === hat ? 1 : 0.7} />
                      <text textAnchor="middle" y="3" fontSize="9" fontFamily="Cormorant Garamond, serif" fill={i === hat ? "#f7f2e6" : b.color}>{b.icon}</text>
                    </g>
                  ))}
                </g>
              </svg>
              <div style={{ position: "absolute", bottom: -8, left: 0, right: 0, textAlign: "center" }}>
                <div className="hand" style={{ color: "var(--c-ink-mute)" }}>I'm putting on my {h.name.toLowerCase()} hat.</div>
              </div>
            </div>

            {/* hat-specific view */}
            <div>
              <div className="eyebrow" style={{ color: h.color }}>The {h.name}</div>
              <h3 style={{ marginTop: 8, marginBottom: 24, fontStyle: "italic" }}>What I see from here.</h3>

              <div style={{ marginBottom: 24, paddingBottom: 24, borderBottom: "1px solid rgba(58,53,45,0.15)" }}>
                <div className="eyebrow" style={{ marginBottom: 6, color: "var(--c-ink-mute)" }}>Field of view</div>
                <p className="body" style={{ margin: 0 }}>{h.sees}</p>
              </div>
              <div>
                <div className="eyebrow" style={{ marginBottom: 6, color: "var(--c-ink-mute)" }}>What I decide</div>
                <p className="body" style={{ margin: 0 }}>{h.decides}</p>
              </div>

              <div style={{ display: "flex", gap: 8, marginTop: 32, flexWrap: "wrap" }}>
                {HATS.map((b, i) => (
                  <button key={b.id} onClick={() => setHat(i)}
                    style={{
                      padding: "8px 14px", borderRadius: 999,
                      border: i === hat ? `1.5px solid ${b.color}` : "1px solid rgba(58,53,45,0.2)",
                      background: i === hat ? b.color : "transparent",
                      color: i === hat ? "#f7f2e6" : "var(--c-ink-soft)",
                      fontFamily: "var(--sans)", fontSize: 12, letterSpacing: "0.08em",
                      cursor: "pointer", transition: "all 0.3s ease"
                    }}>
                    <span style={{ marginRight: 6, fontFamily: "var(--serif)", fontStyle: "italic" }}>{b.icon}</span>
                    {b.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

Object.assign(window, { ChBadges });
