/* Chapter 12 — The Quarterly Cycle
   Seasons. The heartbeat of Spirit's operations.
*/

const SEASONS = [
  { id: "spring", name: "Spring", color: "#8a9a82", icon: "🌱",
    title: "Circles propose",
    body: "Each circle lead names purpose, project list, and budget request for the coming quarter. Proposals come up like new growth." },
  { id: "summer", name: "Summer", color: "#d4b04a", icon: "☀",
    title: "Council allocates",
    body: "The Stewardship Council reviews and approves quarterly budget allocations by consent. The Commons receives its grant pool. Resources begin to flow." },
  { id: "autumn", name: "Autumn", color: "#b8623a", icon: "🍂",
    title: "Work bears fruit",
    body: "Funds cascade from circle to project to contributor. Solidarity Suppers happen. Teach-ins fill rooms. The bioregion is fed." },
  { id: "winter", name: "Winter", color: "#4a7c8a", icon: "❄",
    title: "Reflect and reseed",
    body: "What worked? What wants tending? What wants to compost? The board checks in. The wisdom council weighs in. The next cycle begins." },
];

function ChCycle() {
  return (
    <div className="chapter cream">
      <div className="chapter-inner">
        <div style={{ textAlign: "center", maxWidth: 760, margin: "0 auto 50px" }}>
          <Reveal><Eyebrow>Chapter Eleven · The Heartbeat</Eyebrow></Reveal>
          <Reveal delay={1}><h2 style={{ margin: "20px 0 24px" }}>A quarterly <em>season</em>.</h2></Reveal>
          <Reveal delay={2}>
            <p className="lede">
              Spirit's operating rhythm is a four-beat year — propose, allocate,
              do, reflect. The same cycle the land has always kept.
            </p>
          </Reveal>
        </div>

        <Reveal delay={2}>
          <div style={{ position: "relative", width: "100%", maxWidth: 720, margin: "0 auto", aspectRatio: "1 / 1" }}>
            <svg viewBox="0 0 600 600" style={{ width: "100%", height: "100%" }}>
              {/* outer ring */}
              <circle cx="300" cy="300" r="240" fill="none" stroke="#a89a7a" strokeWidth="0.8" opacity="0.5" strokeDasharray="2 4" />
              <circle cx="300" cy="300" r="180" fill="none" stroke="#a89a7a" strokeWidth="0.6" opacity="0.4" />
              {/* center */}
              <circle cx="300" cy="300" r="50" fill="#f0e8d8" stroke="#6b6358" strokeWidth="1" />
              <text x="300" y="296" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontStyle="italic" fontSize="16" fill="#3a352d">the year</text>
              <text x="300" y="316" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontStyle="italic" fontSize="16" fill="#3a352d">of work</text>

              {SEASONS.map((s, i) => {
                const angle = (i * 90 - 45) * Math.PI / 180;
                const x = 300 + Math.cos(angle) * 220;
                const y = 300 + Math.sin(angle) * 220;
                return (
                  <g key={s.id}>
                    <circle cx={x} cy={y} r="68" fill={s.color} opacity="0.18" />
                    <circle cx={x} cy={y} r="42" fill={s.color} opacity="0.85" />
                    <text x={x} y={y - 4} textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontStyle="italic" fontSize="20" fill="#f7f2e6">{s.name}</text>
                    <text x={x} y={y + 16} textAnchor="middle" fontFamily="Outfit, sans-serif" fontSize="9" letterSpacing="2" fill="#f7f2e6" opacity="0.85">Q{i + 1}</text>
                  </g>
                );
              })}

              {/* curved arrows between */}
              <g fill="none" stroke="#6b6358" strokeWidth="1" opacity="0.5">
                <path d="M 460 220 A 220 220 0 0 1 460 380" />
                <path d="M 380 460 A 220 220 0 0 1 220 460" />
                <path d="M 140 380 A 220 220 0 0 1 140 220" />
                <path d="M 220 140 A 220 220 0 0 1 380 140" />
              </g>
            </svg>
          </div>
        </Reveal>

        <Reveal delay={3}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24, maxWidth: 1080, margin: "60px auto 0" }}>
            {SEASONS.map((s, i) => (
              <div key={s.id} style={{ borderTop: `2px solid ${s.color}`, paddingTop: 16 }}>
                <div className="eyebrow" style={{ color: s.color }}>Q{i + 1} · {s.name}</div>
                <div style={{ fontFamily: "var(--serif)", fontStyle: "italic", fontSize: 22, marginTop: 8, marginBottom: 12 }}>{s.title}</div>
                <p className="body" style={{ fontSize: 15 }}>{s.body}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={4}>
          <div style={{ marginTop: 80, padding: "32px 40px", background: "var(--c-bg-bone)", borderRadius: 8, maxWidth: 880, margin: "60px auto 0", border: "1px solid rgba(58,53,45,0.1)" }}>
            <div className="eyebrow" style={{ color: "var(--c-cedar)", marginBottom: 12 }}>Coming up</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 32 }}>
              <div>
                <div className="hand" style={{ fontSize: 22, color: "var(--c-aspen-deep)" }}>May 1, 3:30pm</div>
                <div className="body" style={{ marginTop: 4 }}>Commoners Unite! · public launch</div>
              </div>
              <div>
                <div className="hand" style={{ fontSize: 22, color: "var(--c-moss-deep)" }}>May 16</div>
                <div className="body" style={{ marginTop: 4 }}>Commons onboarding · the wider invitation</div>
              </div>
              <div>
                <div className="hand" style={{ fontSize: 22, color: "var(--c-river-deep)" }}>Q3 2026</div>
                <div className="body" style={{ marginTop: 4 }}>Quarterly cycle formally begins</div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

Object.assign(window, { ChCycle });
