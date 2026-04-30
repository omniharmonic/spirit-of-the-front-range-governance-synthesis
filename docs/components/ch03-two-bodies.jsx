/* Chapter 3 — Two Bodies, One Vision
   Spirit and Commons as twin presences side-by-side
*/

function TwinOrbs() {
  return (
    <svg viewBox="0 0 700 360" style={{ width: "100%", maxWidth: 780, margin: "0 auto", display: "block" }}>
      <defs>
        <radialGradient id="spirit-orb" cx="50%" cy="40%">
          <stop offset="0%" stopColor="#d4b04a" stopOpacity="0.95" />
          <stop offset="60%" stopColor="#a8842e" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#a8842e" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="commons-orb" cx="50%" cy="40%">
          <stop offset="0%" stopColor="#8a9a82" stopOpacity="0.95" />
          <stop offset="60%" stopColor="#5c7a4a" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#5c7a4a" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* connecting weave — slow undulating threads */}
      <g stroke="#6b6358" strokeWidth="0.8" fill="none" opacity="0.5">
        <path d="M250 180 Q 350 150, 450 180" />
        <path d="M250 180 Q 350 210, 450 180" />
        <path d="M250 180 Q 350 130, 450 180" opacity="0.5" />
        <path d="M250 180 Q 350 230, 450 180" opacity="0.5" />
      </g>

      <g>
        <circle cx="220" cy="180" r="120" fill="url(#spirit-orb)" />
        <circle cx="220" cy="180" r="58" fill="none" stroke="#a8842e" strokeWidth="1" opacity="0.6" />
        <text x="220" y="178" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontStyle="italic" fontSize="32" fill="#3a352d">Spirit</text>
        <text x="220" y="200" textAnchor="middle" fontFamily="Outfit, sans-serif" fontSize="10" letterSpacing="3" fill="#3a352d" opacity="0.7">THE LATTICE</text>
      </g>
      <g>
        <circle cx="480" cy="180" r="120" fill="url(#commons-orb)" />
        <circle cx="480" cy="180" r="58" fill="none" stroke="#5c7a4a" strokeWidth="1" opacity="0.6" />
        <text x="480" y="178" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontStyle="italic" fontSize="32" fill="#3a352d">Commons</text>
        <text x="480" y="200" textAnchor="middle" fontFamily="Outfit, sans-serif" fontSize="10" letterSpacing="3" fill="#3a352d" opacity="0.7">THE BODY</text>
      </g>

      {/* labels under */}
      <g fontFamily="Outfit, sans-serif" fontSize="11" fill="#4a504a" textAnchor="middle">
        <text x="220" y="332">501(c)(3) · capital · infrastructure</text>
        <text x="480" y="332">commoners · gatherings · culture</text>
      </g>
    </svg>
  );
}

function ChTwoBodies() {
  return (
    <div className="chapter bone">
      <div className="chapter-inner">
        <div style={{ textAlign: "center", maxWidth: 760, margin: "0 auto 60px" }}>
          <Reveal><Eyebrow>Chapter Two · The Architecture</Eyebrow></Reveal>
          <Reveal delay={1}>
            <h2 style={{ margin: "20px 0 24px" }}>
              Two bodies. <em>One vision.</em>
            </h2>
          </Reveal>
          <Reveal delay={2}>
            <p className="lede">
              The work is held by two distinct bodies, woven together by shared purpose
              and the explicit refusal to collapse into one.
            </p>
          </Reveal>
        </div>

        <Reveal delay={2}><TwinOrbs /></Reveal>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, marginTop: 60, maxWidth: 980, margin: "60px auto 0" }}>
          <Reveal delay={3}>
            <div>
              <div className="eyebrow" style={{ color: "var(--c-aspen-deep)" }}>Spirit · the institution</div>
              <h3 style={{ margin: "12px 0 16px", fontStyle: "italic" }}>The vehicle that meets the world.</h3>
              <p className="body">
                A 501(c)(3) nonprofit. It holds capital, employment, fiduciary capacity,
                technical infrastructure — <em>the things only an organization can do</em>.
              </p>
            </div>
          </Reveal>
          <Reveal delay={4}>
            <div>
              <div className="eyebrow" style={{ color: "var(--c-moss-deep)" }}>The Commons · the social body</div>
              <h3 style={{ margin: "12px 0 16px", fontStyle: "italic" }}>The bioregion in relation.</h3>
              <p className="body">
                Self-organizing. Bioregional. Made of commoners who have signed
                the membership agreement — <em>the things people in relationships do organically</em>.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { ChTwoBodies });
