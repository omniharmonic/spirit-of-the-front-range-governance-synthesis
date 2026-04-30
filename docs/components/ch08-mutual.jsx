/* Chapter 8 — Mutual Accountability
   Two councils in dialogue. Side-by-side, breathing.
*/

function ChMutual() {
  return (
    <div className="chapter cream">
      <div className="chapter-inner">
        <div style={{ textAlign: "center", maxWidth: 800, margin: "0 auto 60px" }}>
          <Reveal><Eyebrow>Chapter Seven · The Conversation</Eyebrow></Reveal>
          <Reveal delay={1}>
            <h2 style={{ margin: "20px 0 24px" }}>
              Two councils. <em>In conversation.</em>
            </h2>
          </Reveal>
          <Reveal delay={2}>
            <p className="lede">
              Spirit cannot quietly become the Commons' boss.
              The structure prevents it: each body holds the other accountable,
              gently, openly, in a relationship of mutual care.
            </p>
          </Reveal>
        </div>

        <Reveal delay={2}>
          <div style={{ position: "relative", maxWidth: 1000, margin: "0 auto" }}>
            <svg viewBox="0 0 1000 360" style={{ width: "100%", display: "block" }}>
              <defs>
                <radialGradient id="m-spirit" cx="50%" cy="50%">
                  <stop offset="0%" stopColor="#d4b04a" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#d4b04a" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="m-commons" cx="50%" cy="50%">
                  <stop offset="0%" stopColor="#5c7a4a" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#5c7a4a" stopOpacity="0" />
                </radialGradient>
              </defs>

              <ellipse cx="240" cy="180" rx="200" ry="130" fill="url(#m-spirit)" />
              <ellipse cx="760" cy="180" rx="200" ry="130" fill="url(#m-commons)" />

              <circle cx="240" cy="180" r="85" fill="#f7f2e6" stroke="#a8842e" strokeWidth="1.4" />
              <text x="240" y="170" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontStyle="italic" fontSize="22" fill="#3a352d">Stewardship</text>
              <text x="240" y="194" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontStyle="italic" fontSize="22" fill="#3a352d">Council</text>
              <text x="240" y="218" textAnchor="middle" fontFamily="Outfit, sans-serif" fontSize="9" letterSpacing="3" fill="#3a352d" opacity="0.6">SPIRIT</text>

              <circle cx="760" cy="180" r="85" fill="#f7f2e6" stroke="#5c7a4a" strokeWidth="1.4" />
              <text x="760" y="170" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontStyle="italic" fontSize="22" fill="#3a352d">Wisdom</text>
              <text x="760" y="194" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontStyle="italic" fontSize="22" fill="#3a352d">Council</text>
              <text x="760" y="218" textAnchor="middle" fontFamily="Outfit, sans-serif" fontSize="9" letterSpacing="3" fill="#3a352d" opacity="0.6">COMMONS</text>

              {/* dialogue threads */}
              <g fill="none" strokeWidth="1.2" strokeLinecap="round">
                <path d="M325 150 Q 500 100, 675 150" stroke="#a8842e" opacity="0.6">
                  <animate attributeName="stroke-dasharray" values="0 400;200 200;400 0" dur="6s" repeatCount="indefinite" />
                </path>
                <path d="M325 210 Q 500 260, 675 210" stroke="#5c7a4a" opacity="0.6">
                  <animate attributeName="stroke-dasharray" values="400 0;200 200;0 400" dur="6s" repeatCount="indefinite" />
                </path>
              </g>
              <text x="500" y="100" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontStyle="italic" fontSize="14" fill="#a8842e">→ operational support →</text>
              <text x="500" y="280" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontStyle="italic" fontSize="14" fill="#5c7a4a">← accountability ←</text>
            </svg>
          </div>
        </Reveal>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, maxWidth: 980, margin: "60px auto 0" }}>
          <Reveal delay={3}>
            <div>
              <div className="eyebrow" style={{ color: "var(--c-aspen-deep)" }}>What Spirit gives</div>
              <p className="body" style={{ marginTop: 12 }}>
                Financial mechanics, legal questions, technical infrastructure.
                The boring, important work of running an organization in the
                world as it is.
              </p>
            </div>
          </Reveal>
          <Reveal delay={4}>
            <div>
              <div className="eyebrow" style={{ color: "var(--c-moss-deep)" }}>What the Commons gives</div>
              <p className="body" style={{ marginTop: 12 }}>
                The check on Spirit's reach. <em>Are you being a useful lattice?</em>
                <em> Are you over-reaching? Under-providing?</em> The Wisdom Council
                holds the line.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { ChMutual });
