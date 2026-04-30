/* ==================================================
   Audio — Web Audio API ambient drone + wind
   Procedural; no asset needed
   ================================================== */

function useAmbientAudio(muted) {
  const ctxRef = useRef(null);
  const nodesRef = useRef(null);
  const masterRef = useRef(null);

  // start audio on first user gesture
  useEffect(() => {
    function start() {
      if (ctxRef.current) return;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      ctxRef.current = ctx;

      const master = ctx.createGain();
      master.gain.value = 0;
      master.connect(ctx.destination);
      masterRef.current = master;

      // ----- gentle drone (two slightly detuned oscillators through a low-pass)
      const drone1 = ctx.createOscillator();
      const drone2 = ctx.createOscillator();
      drone1.type = "sine";
      drone2.type = "sine";
      drone1.frequency.value = 73.4;   // D2
      drone2.frequency.value = 110;    // A2
      const droneGain = ctx.createGain();
      droneGain.gain.value = 0.16;
      const droneFilter = ctx.createBiquadFilter();
      droneFilter.type = "lowpass";
      droneFilter.frequency.value = 350;
      drone1.connect(droneGain);
      drone2.connect(droneGain);
      droneGain.connect(droneFilter);
      droneFilter.connect(master);
      drone1.start();
      drone2.start();

      // slow LFO on droneGain for breath
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 0.07;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 0.06;
      lfo.connect(lfoGain);
      lfoGain.connect(droneGain.gain);
      lfo.start();

      // ----- wind: filtered pink-ish noise
      const bufferSize = 2 * ctx.sampleRate;
      const buf = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buf.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        data[i] = (lastOut + 0.02 * white) / 1.02;
        lastOut = data[i];
        data[i] *= 3.5;
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buf;
      noise.loop = true;
      const noiseFilter = ctx.createBiquadFilter();
      noiseFilter.type = "bandpass";
      noiseFilter.frequency.value = 800;
      noiseFilter.Q.value = 0.6;
      const noiseGain = ctx.createGain();
      noiseGain.gain.value = 0.05;
      noise.connect(noiseFilter);
      noiseFilter.connect(noiseGain);
      noiseGain.connect(master);
      noise.start();

      // wind gust LFO — slow random sweep on filter freq
      const windLfo = ctx.createOscillator();
      windLfo.frequency.value = 0.05;
      const windLfoGain = ctx.createGain();
      windLfoGain.gain.value = 600;
      windLfo.connect(windLfoGain);
      windLfoGain.connect(noiseFilter.frequency);
      windLfo.start();

      // ----- distant chime — occasional gentle ping
      function chime() {
        const now = ctx.currentTime;
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        const freqs = [523.25, 659.25, 783.99, 880, 987.77]; // C5 E5 G5 A5 B5
        o.frequency.value = freqs[Math.floor(Math.random() * freqs.length)];
        o.type = "triangle";
        g.gain.setValueAtTime(0.0001, now);
        g.gain.exponentialRampToValueAtTime(0.04, now + 0.05);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 4);
        o.connect(g);
        g.connect(master);
        o.start(now);
        o.stop(now + 4.2);
      }
      const chimeInterval = setInterval(() => {
        if (Math.random() < 0.4) chime();
      }, 8000);

      nodesRef.current = { chimeInterval };
      window.removeEventListener("pointerdown", start);
      window.removeEventListener("keydown", start);
    }
    window.addEventListener("pointerdown", start, { once: false });
    window.addEventListener("keydown", start, { once: false });
    return () => {
      window.removeEventListener("pointerdown", start);
      window.removeEventListener("keydown", start);
    };
  }, []);

  // mute / unmute via master gain ramp
  useEffect(() => {
    const ctx = ctxRef.current;
    const master = masterRef.current;
    if (!ctx || !master) return;
    const target = muted ? 0 : 0.55;
    const now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.linearRampToValueAtTime(target, now + 1.4);
  }, [muted]);
}

Object.assign(window, { useAmbientAudio });
