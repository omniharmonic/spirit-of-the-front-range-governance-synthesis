/* ==================================================
   App — orchestrator: chapters, intro splash, chrome,
   ambient audio, scroll-based chapter detection
   ================================================== */

const CHAPTERS = [
  { id: "ch-opening",  label: "Belonging",        Comp: () => <ChOpening /> },
  { id: "ch-bioregion",label: "The Bioregion",    Comp: () => <ChBioregion /> },
  { id: "ch-twobodies",label: "Two Bodies",       Comp: () => <ChTwoBodies /> },
  { id: "ch-lattice",  label: "The Lattice",      Comp: () => <ChLattice /> },
  { id: "ch-circles",  label: "Five Circles",     Comp: () => <ChCircles /> },
  { id: "ch-tiers",    label: "Spirit's Tiers",   Comp: () => <ChTiers /> },
  { id: "ch-wisdom",   label: "Wisdom Council",   Comp: () => <ChWisdom /> },
  { id: "ch-mutual",   label: "Mutual Care",      Comp: () => <ChMutual /> },
  { id: "ch-cascade",  label: "The Cascade",      Comp: () => <ChCascade /> },
  { id: "ch-quadratic",label: "Quadratic Voting", Comp: () => <ChQuadratic /> },
  { id: "ch-badges",   label: "Badges & Hats",    Comp: () => <ChBadges /> },
  { id: "ch-cycle",    label: "The Quarterly",    Comp: () => <ChCycle /> },
  { id: "ch-closing",  label: "Submission",       Comp: () => <ChClosing /> },
];

function App() {
  const [muted, setMuted] = useState(true);
  const [splash, setSplash] = useState(true);
  const [current, setCurrent] = useState(0);

  useAmbientAudio(muted);

  // chapter detection via IntersectionObserver
  useEffect(() => {
    if (splash) return;
    const els = CHAPTERS.map(c => document.getElementById(c.id)).filter(Boolean);
    if (!els.length) return;
    const obs = new IntersectionObserver((entries) => {
      // pick the one whose center is nearest the viewport center
      let best = current, bestScore = Infinity;
      const vc = window.innerHeight / 2;
      els.forEach((el, i) => {
        const r = el.getBoundingClientRect();
        const center = r.top + r.height / 2;
        const score = Math.abs(center - vc);
        if (score < bestScore && r.top < window.innerHeight && r.bottom > 0) {
          bestScore = score;
          best = i;
        }
      });
      setCurrent(best);
    }, { threshold: [0, 0.25, 0.5, 0.75, 1] });
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, [splash]);

  function jump(id) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function enter() {
    setSplash(false);
    setMuted(false);
  }

  return (
    <>
      {/* intro splash */}
      <div className={`intro-splash ${splash ? "" : "hidden"}`}>
        <div className="splash-inner">
          <div className="eyebrow">Spirit of the Front Range</div>
          <div className="splash-title">A governance journey,<br/>told as a living landscape.</div>
          <div className="splash-sub">Best with sound · ~10 minutes</div>
          <button className="splash-enter" onClick={enter}>Enter</button>
        </div>
      </div>

      <Chrome
        muted={muted}
        onMute={() => setMuted(m => !m)}
        chapters={CHAPTERS}
        current={current}
        onJump={jump}
      />

      <main>
        {CHAPTERS.map(c => (
          <section key={c.id} id={c.id}><c.Comp /></section>
        ))}
      </main>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
