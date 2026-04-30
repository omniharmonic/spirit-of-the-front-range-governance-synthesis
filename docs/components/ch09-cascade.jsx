/* Chapter 9 — The Funding Cascade
   Interactive: drag tier thresholds, watch water flow through tiers
*/

function ChCascade() {
  const [raised, setRaised] = useState(750); // total $k raised, slider
  // tier thresholds (cumulative, $k)
  const t1 = 500, t2 = 650;
  const ops = Math.min(raised, t1);
  const stipends = Math.max(0, Math.min(raised - t1, t2 - t1));
  const grants = Math.max(0, raised - t2);

  const fmt = (n) => `$${n.toLocaleString()}k`;
  const pct = (n) => raised > 0 ? Math.round((n / raised) * 100) : 0;

  function Vessel({ label, sub, amount, max, color, order }) {
    const fill = max > 0 ? Math.min(1, amount / max) : 0;
    return (
      <div style={{ textAlign: "center" }}>
        <div className="eyebrow" style={{ color, marginBottom: 8 }}>Tier {order}</div>
        <div style={{ fontFamily: "var(--serif)", fontStyle: "italic", fontSize: 22, marginBottom: 4 }}>{label}</div>
        <div className="hand" style={{ fontSize: 18, color: "var(--c-ink-mute)", marginBottom: 12 }}>{sub}</div>
        <svg viewBox="0 0 160 200" style={{ width: 160, height: 200 }}>
          <defs>
            <linearGradient id={`vessel-${order}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity="0.85" />
              <stop offset="100%" stopColor={color} stopOpacity="0.55" />
            </linearGradient>
            <clipPath id={`clip-${order}`}>
              <path d="M30 20 L130 20 L120 180 Q 80 195, 40 180 Z" />
            </clipPath>
          </defs>
          {/* vessel outline */}
          <path d="M30 20 L130 20 L120 180 Q 80 195, 40 180 Z" fill="#f0e8d8" stroke="#6b6358" strokeWidth="1.2" />
          {/* fill */}
          <g clipPath={`url(#clip-${order})`}>
            <rect x="20" y={20 + (1 - fill) * 175} width="120" height={fill * 175} fill={`url(#vessel-${order})`}
              style={{ transition: "all 0.6s ease" }} />
            {/* gentle ripple */}
            <ellipse cx="80" cy={20 + (1 - fill) * 175} rx="50" ry="3" fill={color} opacity="0.6" style={{ transition: "all 0.6s ease" }} />
          </g>
          {/* rim */}
          <ellipse cx="80" cy="20" rx="50" ry="6" fill="none" stroke="#6b6358" strokeWidth="1.2" />
        </svg>
        <div style={{ marginTop: 10, fontFamily: "var(--sans)", fontSize: 22, fontWeight: 300, color }}>{fmt(amount)}</div>
        <div style={{ fontFamily: "var(--sans)", fontSize: 11, letterSpacing: "0.18em", color: "var(--c-ink-mute)", textTransform: "uppercase", marginTop: 4 }}>
          {pct(amount)}% of raise
        </div>
      </div>
    );
  }

  return (
    <div className="chapter cream">
      <div className="chapter-inner">
        <div style={{ textAlign: "center", maxWidth: 800, margin: "0 auto 50px" }}>
          <Reveal><Eyebrow>Chapter Eight · The Money</Eyebrow></Reveal>
          <Reveal delay={1}><h2 style={{ margin: "20px 0 24px" }}>The funding <em>cascade</em>.</h2></Reveal>
          <Reveal delay={2}>
            <p className="lede">
              Money flows like water. The first $500k fills Spirit's vessel —
              salaries and infrastructure. The next $150k fills the Common Stewards'.
              Everything beyond pours into the grant pool the Commons distributes
              to itself. <strong style={{ fontWeight: 500, fontStyle: "normal" }}>Move the slider</strong> to see where the water lands.
            </p>
          </Reveal>
        </div>

        <Reveal delay={2}>
          <div style={{ maxWidth: 720, margin: "0 auto 40px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontFamily: "var(--sans)", fontSize: 13 }}>
              <span style={{ color: "var(--c-ink-mute)" }}>Total raised</span>
              <span style={{ fontSize: 22, color: "var(--c-aspen-deep)" }}>{fmt(raised)}</span>
            </div>
            <input type="range" min="0" max="2000" step="25" value={raised} onChange={e => setRaised(+e.target.value)} />
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6, fontFamily: "var(--sans)", fontSize: 10, letterSpacing: "0.18em", color: "var(--c-ink-mute)", textTransform: "uppercase" }}>
              <span>$0</span><span>$500k · ops</span><span>$650k · stipends</span><span>$2M+</span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={3}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 24, maxWidth: 880, margin: "0 auto", alignItems: "end" }}>
            <Vessel label="Spirit Operations" sub="salaries · infrastructure" amount={ops} max={t1} color="#a8842e" order="01" />
            <Vessel label="Common Stewards" sub="stipends · operational hands" amount={stipends} max={t2 - t1} color="#b8623a" order="02" />
            <Vessel label="Commons Grant Pool" sub="commoner-led projects" amount={grants} max={Math.max(grants, 200)} color="#5c7a4a" order="03" />
          </div>
        </Reveal>

        <Reveal delay={4}>
          <div style={{ maxWidth: 720, margin: "60px auto 0", textAlign: "center" }}>
            <p className="body">
              The cascade is a <em>strategic posture</em>. By keeping at least half
              of every raise flowing into the grant pool, Spirit stays under
              the charity-watchdog threshold for administrative overhead — and
              becomes a neutral pass-through funder rather than a contested gatekeeper.
            </p>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

Object.assign(window, { ChCascade });
