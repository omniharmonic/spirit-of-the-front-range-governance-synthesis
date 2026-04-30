/* Chapter 7 — The Wisdom Council
   The Commons' twin tree: commoners → wisdom council → common stewards.
   Bottom-up flow.
*/

function CommonsTree() {
  return (
    <svg viewBox="0 0 720 520" style={{ width: "100%", maxWidth: 760, margin: "0 auto", display: "block" }}>
      <defs>
        <radialGradient id="wisdom-glow" cx="50%" cy="50%">
          <stop offset="0%" stopColor="#d4b04a" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#d4b04a" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* commoners — lots of small dots at the base */}
      <g>
        {Array.from({ length: 36 }).map((_, i) => {
          const cols = 12, x = 80 + (i % cols) * 50, y = 440 + Math.floor(i / cols) * 28;
          const off = (Math.sin(i * 1.7) * 8);
          return <circle key={i} cx={x + off} cy={y} r="4" fill="#5c7a4a" opacity={0.5 + (i % 4) * 0.12} />;
        })}
      </g>
      <text x="360" y="510" textAnchor="middle" fontFamily="Outfit, sans-serif" fontSize="11" letterSpacing="3" fill="#3a352d" opacity="0.7">COMMONERS · the bioregion in relation</text>

      {/* upward arrows from commoners */}
      <g stroke="#5c7a4a" strokeWidth="1" fill="none" opacity="0.5">
        <path d="M180 430 Q 250 360, 290 290" />
        <path d="M280 430 Q 310 360, 330 290" />
        <path d="M360 430 L 360 290" />
        <path d="M440 430 Q 410 360, 390 290" />
        <path d="M540 430 Q 470 360, 430 290" />
      </g>
      <text x="540" y="395" fontFamily="Cormorant Garamond, serif" fontStyle="italic" fontSize="13" fill="#3a352d" opacity="0.65">elect ↑</text>

      {/* wisdom council */}
      <ellipse cx="360" cy="240" rx="180" ry="60" fill="url(#wisdom-glow)" />
      <ellipse cx="360" cy="240" rx="120" ry="40" fill="#f7f2e6" stroke="#a8842e" strokeWidth="1.4" />
      <text x="360" y="232" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontStyle="italic" fontSize="22" fill="#3a352d">Wisdom Council</text>
      <text x="360" y="252" textAnchor="middle" fontFamily="Outfit, sans-serif" fontSize="9" letterSpacing="3" fill="#3a352d" opacity="0.65">WISDOM CARRIERS · ELDERS · INDIGENOUS LEADERS</text>

      {/* downward to common stewards */}
      <g stroke="#a8842e" strokeWidth="1" fill="none" opacity="0.6">
        <path d="M280 280 Q 240 110, 200 80" markerEnd="url(#down-arr)" />
        <path d="M360 280 L 360 80" markerEnd="url(#down-arr)" />
        <path d="M440 280 Q 480 110, 520 80" markerEnd="url(#down-arr)" />
      </g>
      <defs>
        <marker id="down-arr" viewBox="0 0 10 10" refX="5" refY="2" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 8 L5 2 L10 8 z" fill="#a8842e" opacity="0.7" />
        </marker>
      </defs>
      <text x="500" y="180" fontFamily="Cormorant Garamond, serif" fontStyle="italic" fontSize="13" fill="#3a352d" opacity="0.65">champion ↓</text>

      {/* common stewards */}
      <g>
        {[200, 360, 520].map((cx, i) => (
          <g key={i}>
            <circle cx={cx} cy="50" r="26" fill="#d4b04a" opacity="0.95" />
            <circle cx={cx} cy="50" r="32" fill="none" stroke="#a8842e" strokeWidth="0.8" opacity="0.5" />
            <text x={cx} y={54} textAnchor="middle" fontFamily="Outfit, sans-serif" fontSize="10" fontWeight="500" fill="#3a352d">CS</text>
          </g>
        ))}
      </g>
      <text x="360" y="20" textAnchor="middle" fontFamily="Outfit, sans-serif" fontSize="11" letterSpacing="3" fill="#3a352d" opacity="0.7">COMMON STEWARDS · the operational hands</text>
    </svg>
  );
}

function ChWisdom() {
  return (
    <div className="chapter bone">
      <div className="chapter-inner">
        <div style={{ textAlign: "center", maxWidth: 780, margin: "0 auto 50px" }}>
          <Reveal><Eyebrow>Chapter Six · The Commons Mirror</Eyebrow></Reveal>
          <Reveal delay={1}><h2 style={{ margin: "20px 0 24px" }}>The Commons<br/><em>governs itself</em>.</h2></Reveal>
          <Reveal delay={2}>
            <p className="lede">
              Where Spirit appoints from above, the Commons elects from below.
              Commoners choose a Wisdom Council of elders and wisdom carriers.
              The Wisdom Council, in turn, names its champions — the Common Stewards
              — to carry the work to the ground.
            </p>
          </Reveal>
        </div>
        <Reveal delay={2}><CommonsTree /></Reveal>
        <Reveal delay={3}>
          <div style={{ maxWidth: 720, margin: "48px auto 0", textAlign: "center" }}>
            <p className="body">
              The Wisdom Council holds <em>two accountabilities</em>: it advises
              the Common Stewards inside the Commons, and it holds Spirit
              answerable for the lattice work it has promised to do.
            </p>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

Object.assign(window, { ChWisdom });
