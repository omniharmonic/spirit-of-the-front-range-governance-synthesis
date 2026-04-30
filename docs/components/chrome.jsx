/* ==================================================
   Chrome — fixed header (brand + mute) and side rail
   ================================================== */

function Brand() {
  return (
    <div className="brand">
      <span className="small">Spirit of the Front Range</span>
      A Governance Journey
    </div>
  );
}

function MuteToggle({ muted, onToggle }) {
  return (
    <button className="icon-btn" onClick={onToggle} aria-label={muted ? "Unmute" : "Mute"} title={muted ? "Unmute ambient" : "Mute ambient"}>
      {muted ? (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M11 5 L6 9 H2 v6 h4 l5 4 V5z" />
          <path d="M22 9 l-6 6 M16 9 l6 6" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M11 5 L6 9 H2 v6 h4 l5 4 V5z" />
          <path d="M16 8 a5 5 0 0 1 0 8" />
          <path d="M19 5 a9 9 0 0 1 0 14" opacity="0.6" />
        </svg>
      )}
    </button>
  );
}

function Rail({ chapters, current, onJump }) {
  return (
    <nav className="rail" aria-label="Chapter navigation">
      {chapters.map((c, i) => (
        <button
          key={c.id}
          className={`rail-dot ${i === current ? "active" : ""}`}
          onClick={() => onJump(c.id)}
          aria-label={`Jump to ${c.label}`}
        >
          <span className="label">{String(i + 1).padStart(2, "0")} · {c.label}</span>
          <span className="dot" />
        </button>
      ))}
    </nav>
  );
}

function Chrome({ muted, onMute, chapters, current, onJump }) {
  return (
    <>
      <header className="chrome">
        <Brand />
        <div className="chrome-controls">
          <MuteToggle muted={muted} onToggle={onMute} />
        </div>
      </header>
      <Rail chapters={chapters} current={current} onJump={onJump} />
    </>
  );
}

Object.assign(window, { Chrome });
