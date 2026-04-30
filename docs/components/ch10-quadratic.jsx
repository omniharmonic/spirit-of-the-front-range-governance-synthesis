/* Chapter 10 — Quadratic Voting
   Interactive: spend voting credits, see quadratic cost.
*/

function ChQuadratic() {
  const TOTAL = 100;
  const [votes, setVotes] = useState({ a: 3, b: 5, c: 2, d: 1 });
  const cost = (v) => v * v;
  const spent = Object.values(votes).reduce((s, v) => s + cost(v), 0);
  const remaining = TOTAL - spent;

  const PROJECTS = [
    { id: "a", name: "Boulder Creek Restoration", lead: "by River Stewards Collective", icon: "💧", color: "#4a7c8a" },
    { id: "b", name: "Solidarity Supper Series", lead: "by Front Range Cooks", icon: "🍲", color: "#b8623a" },
    { id: "c", name: "Seed Library at the Library", lead: "by Permaculture Guild", icon: "🌱", color: "#5c7a4a" },
    { id: "d", name: "Indigenous Language Circle", lead: "by Elders Council", icon: "✶", color: "#d4b04a" },
  ];

  function setVote(id, val) {
    const next = Math.max(0, Math.min(10, val));
    const candidate = { ...votes, [id]: next };
    const newSpent = Object.values(candidate).reduce((s, v) => s + cost(v), 0);
    if (newSpent <= TOTAL) setVotes(candidate);
  }

  const totalVotes = Object.values(votes).reduce((s, v) => s + v, 0);

  return (
    <div className="chapter paper">
      <div className="chapter-inner">
        <div style={{ textAlign: "center", maxWidth: 820, margin: "0 auto 50px" }}>
          <Reveal><Eyebrow>Chapter Nine · The Decision</Eyebrow></Reveal>
          <Reveal delay={1}><h2 style={{ margin: "20px 0 24px" }}>Vote with <em>intensity</em>, not direction.</h2></Reveal>
          <Reveal delay={2}>
            <p className="lede">
              The Commons distributes its grant pool through quadratic voting.
              You have 100 credits. The first vote on a project costs 1.
              The second costs 4. The third, 9. The fourth, 16.
              Caring deeply costs you. <strong style={{ fontWeight: 500, fontStyle: "normal" }}>Try it.</strong>
            </p>
          </Reveal>
        </div>

        <Reveal delay={2}>
          <div style={{ display: "flex", justifyContent: "center", gap: 40, marginBottom: 36, flexWrap: "wrap" }}>
            <div style={{ textAlign: "center" }}>
              <div className="eyebrow">Credits remaining</div>
              <div style={{ fontFamily: "var(--serif)", fontSize: 56, fontStyle: "italic", color: remaining < 10 ? "var(--c-cedar)" : "var(--c-aspen-deep)", lineHeight: 1 }}>{remaining}</div>
              <div style={{ fontFamily: "var(--sans)", fontSize: 11, color: "var(--c-ink-mute)" }}>of 100</div>
            </div>
            <div style={{ textAlign: "center" }}>
              <div className="eyebrow">Votes cast</div>
              <div style={{ fontFamily: "var(--serif)", fontSize: 56, fontStyle: "italic", color: "var(--c-moss-deep)", lineHeight: 1 }}>{totalVotes}</div>
              <div style={{ fontFamily: "var(--sans)", fontSize: 11, color: "var(--c-ink-mute)" }}>across {PROJECTS.length} projects</div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={3}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, maxWidth: 920, margin: "0 auto" }}>
            {PROJECTS.map(p => {
              const v = votes[p.id];
              const c = cost(v);
              const share = totalVotes > 0 ? (v / totalVotes) : 0;
              return (
                <div key={p.id} style={{
                  background: "var(--c-bg-bone)",
                  border: "1px solid rgba(58,53,45,0.12)",
                  borderRadius: 8, padding: "20px 22px"
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
                    <div>
                      <div style={{ fontFamily: "var(--serif)", fontStyle: "italic", fontSize: 22 }}>{p.name}</div>
                      <div className="hand" style={{ fontSize: 17, color: "var(--c-ink-mute)" }}>{p.lead}</div>
                    </div>
                    <div style={{
                      width: 38, height: 38, borderRadius: "50%",
                      background: p.color, color: "#f7f2e6",
                      display: "grid", placeItems: "center",
                      fontSize: 18
                    }}>{p.icon}</div>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 16 }}>
                    <button onClick={() => setVote(p.id, v - 1)} disabled={v === 0}
                      style={btnStyle(v === 0)}>–</button>
                    <div style={{ flex: 1, display: "flex", gap: 4 }}>
                      {Array.from({ length: 10 }).map((_, i) => (
                        <div key={i} style={{
                          flex: 1, height: 22, borderRadius: 3,
                          background: i < v ? p.color : "rgba(58,53,45,0.08)",
                          opacity: i < v ? 0.85 : 1,
                          transition: "all 0.2s ease"
                        }} />
                      ))}
                    </div>
                    <button onClick={() => setVote(p.id, v + 1)} disabled={remaining < cost(v + 1) - cost(v) || v === 10}
                      style={btnStyle(remaining < cost(v + 1) - cost(v) || v === 10)}>+</button>
                  </div>

                  <div style={{ display: "flex", justifyContent: "space-between", marginTop: 12, fontFamily: "var(--sans)", fontSize: 11, letterSpacing: "0.16em", color: "var(--c-ink-mute)", textTransform: "uppercase" }}>
                    <span>{v} votes · {c} credits</span>
                    <span>{Math.round(share * 100)}% of pool</span>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>

        <Reveal delay={4}>
          <div style={{ maxWidth: 720, margin: "48px auto 0", textAlign: "center" }}>
            <p className="body">
              The math is sociological: it forces you to spread your love across
              what matters, while still letting you say <em>this one matters most</em>.
              The Commons decides what the Commons funds — Spirit only checks
              that no project is hate speech, then steps aside.
            </p>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

function btnStyle(disabled) {
  return {
    width: 32, height: 32, borderRadius: "50%",
    border: "1px solid rgba(58,53,45,0.25)",
    background: disabled ? "rgba(58,53,45,0.05)" : "var(--c-bg-cream)",
    color: disabled ? "var(--c-ink-mute)" : "var(--c-ink)",
    fontFamily: "var(--sans)", fontSize: 18, fontWeight: 300,
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.5 : 1,
    transition: "all 0.2s ease"
  };
}

Object.assign(window, { ChQuadratic });
