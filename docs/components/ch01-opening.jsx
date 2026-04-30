/* Chapter 1 — Opening
   Hero photo, title fades in, alpenglow horizon
*/

const HERO_BG = "https://images.squarespace-cdn.com/content/v1/68684551c648ad40d73bfcea/de79228d-2b27-42cf-9567-996547955732/A7C08595-5.jpg?format=2500w";

function ChOpening() {
  const ref = useRef(null);
  const p = useElementProgress(ref);
  return (
    <div ref={ref} className="chapter dark" style={{ minHeight: "108vh" }}>
      <div className="photo-bg" style={{
        backgroundImage: `url(${HERO_BG})`,
        transform: `translateY(${p * -60}px) scale(${1 + p * 0.08})`,
        filter: `saturate(0.78) contrast(0.95) brightness(${0.85 - p * 0.2})`
      }} />
      <div className="chapter-inner" style={{ textAlign: "center", color: "#f7f2e6", maxWidth: 980 }}>
        <Reveal>
          <div className="eyebrow" style={{ color: "rgba(247,242,230,0.7)", marginBottom: 28 }}>April 29, 2026 · Living Spec</div>
        </Reveal>
        <Reveal delay={1}>
          <h1 style={{ marginBottom: 28 }}>
            We belong<br/>to more places<br/>than we have <em>names</em> for.
          </h1>
        </Reveal>
        <Reveal delay={2}>
          <p className="lede" style={{ color: "rgba(247,242,230,0.85)", maxWidth: 620, margin: "0 auto" }}>
            What follows is a map of how a small group of stewards,
            on the eastern flank of the Rockies, learned to govern themselves
            so that the bioregion they love could begin governing itself.
          </p>
        </Reveal>
        <Reveal delay={3}>
          <div style={{ marginTop: 80, opacity: 0.6 }}>
            <div className="eyebrow" style={{ color: "rgba(247,242,230,0.6)" }}>Scroll to begin</div>
            <svg width="22" height="40" viewBox="0 0 22 40" fill="none" style={{ margin: "16px auto 0", display: "block" }}>
              <rect x="1" y="1" width="20" height="38" rx="10" stroke="rgba(247,242,230,0.6)" />
              <circle cx="11" cy="12" r="3" fill="rgba(247,242,230,0.8)">
                <animate attributeName="cy" values="12;24;12" dur="2s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="1;0.2;1" dur="2s" repeatCount="indefinite" />
              </circle>
            </svg>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

Object.assign(window, { ChOpening });
