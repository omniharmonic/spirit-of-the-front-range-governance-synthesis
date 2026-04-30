/* Chapter 2 — The Bioregion
   What is a bioregion. Watershed map. Sense of place.
*/

function WatershedMap({ progress }) {
  // Animated stylized watershed: peaks at top, river branching downward
  const flow = Math.min(1, progress * 1.5);
  return (
    <svg viewBox="0 0 600 420" style={{ width: "100%", maxWidth: 720, margin: "0 auto", display: "block" }}>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f0e8d8" />
          <stop offset="100%" stopColor="#e8dcc4" />
        </linearGradient>
        <linearGradient id="river" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7da6b3" />
          <stop offset="100%" stopColor="#4a7c8a" />
        </linearGradient>
      </defs>
      <rect width="600" height="420" fill="url(#sky)" />
      {/* far peaks */}
      <path d="M0 200 L80 110 L130 150 L190 90 L260 140 L330 80 L410 130 L480 100 L560 140 L600 120 L600 240 L0 240 Z" fill="#8a8478" opacity="0.55" />
      {/* mid peaks */}
      <path d="M0 240 L60 180 L120 220 L180 160 L260 210 L340 170 L420 220 L500 180 L600 230 L600 280 L0 280 Z" fill="#6b6358" opacity="0.7" />
      {/* foothills */}
      <path d="M0 280 L100 250 L200 280 L300 255 L400 285 L500 260 L600 280 L600 340 L0 340 Z" fill="#a89a7a" opacity="0.7" />
      {/* plains */}
      <rect y="340" width="600" height="80" fill="#c9b896" />

      {/* river system — emerges with progress */}
      <g stroke="url(#river)" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity={flow}>
        <path d="M300 90 Q 290 130, 295 170 T 280 240 Q 270 280, 240 320 T 180 400" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - flow}/>
        <path d="M295 170 Q 320 200, 350 230 T 410 290 Q 440 320, 470 380" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - flow}/>
        <path d="M280 240 Q 250 270, 230 300 T 180 360" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - flow}/>
        <path d="M350 230 Q 370 260, 390 280" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - flow}/>
      </g>

      {/* labels */}
      <g fontFamily="Cormorant Garamond, serif" fontStyle="italic" fill="#4a504a" fontSize="14" opacity={Math.min(1, flow * 1.3)}>
        <text x="300" y="60" textAnchor="middle">peaks</text>
        <text x="120" y="270" textAnchor="middle" opacity="0.85">foothills</text>
        <text x="300" y="380" textAnchor="middle" opacity="0.85">the plains, our home</text>
      </g>
      {/* dots — communities */}
      <g fill="#b8623a" opacity={flow}>
        <circle cx="180" cy="395" r="3.5" />
        <circle cx="240" cy="390" r="3" />
        <circle cx="300" cy="398" r="4" />
        <circle cx="360" cy="392" r="3" />
        <circle cx="430" cy="396" r="3.5" />
      </g>
    </svg>
  );
}

function ChBioregion() {
  const ref = useRef(null);
  const p = useElementProgress(ref);
  return (
    <div ref={ref} className="chapter cream">
      <div className="chapter-inner" style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,1.1fr)", gap: 80, alignItems: "center" }}>
        <div>
          <Reveal><Eyebrow>Chapter One · A Place</Eyebrow></Reveal>
          <Reveal delay={1}>
            <h2 style={{ margin: "20px 0 28px" }}>
              We drink from <em>one aquifer</em>.<br/>
              The mountain air knows<br/>nothing of county lines.
            </h2>
          </Reveal>
          <Reveal delay={2}>
            <p className="body" style={{ marginBottom: 18 }}>
              The most meaningful unit of collective life isn't the county or the state.
              It is the <strong style={{ color: "var(--c-moss-deep)", fontWeight: 500 }}>bioregion</strong> —
              the living landscape we share, defined by watershed, ecology, and the
              human and other-than-human communities nested within.
            </p>
            <p className="body">
              Here on the Front Range of the Rocky Mountains, the corridor where
              peak meets plain, a coalition has been weaving itself into a body
              capable of caring for what it shares.
            </p>
          </Reveal>
          <Reveal delay={3}>
            <div className="hand" style={{ marginTop: 36, color: "var(--c-cedar)" }}>We care for what we share.</div>
          </Reveal>
        </div>
        <Reveal delay={2}>
          <WatershedMap progress={p} />
        </Reveal>
      </div>
    </div>
  );
}

Object.assign(window, { ChBioregion });
