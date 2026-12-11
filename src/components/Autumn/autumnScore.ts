// A small generative "autumn" piece built from Web Audio nodes: warm analog pad,
// a soft felt-piano melody that drifts down a pentatonic scale like a falling
// leaf and a round sub bass. Nothing is downloaded; every note
// is synthesised, so it never loops the same way twice.
//
// The score only *schedules* sound ahead of a given time, so the same code runs
// live (an AudioContext driven by a timer) or offline (an OfflineAudioContext
// rendered in one go, handy for checking levels).

const mtof = (m: number) => 440 * Math.pow(2, (m - 69) / 12);

type Chord = { bass: number; pad: number[] };

// A slow descending walk, F → E → D → C, then a turn through Am and Gsus.
const CHORDS: Chord[] = [
  { bass: 41, pad: [53, 57, 60, 64] }, // Fmaj7
  { bass: 40, pad: [52, 55, 59, 62] }, // Em7
  { bass: 38, pad: [53, 60, 64, 69] }, // Dm9
  { bass: 36, pad: [55, 59, 62, 64] }, // Cmaj9 (6/9)
  { bass: 41, pad: [53, 57, 60, 64] }, // Fmaj7
  { bass: 40, pad: [52, 55, 59, 62] }, // Em7
  { bass: 45, pad: [55, 60, 64, 71] }, // Am9
  { bass: 43, pad: [53, 57, 60, 62] }, // G9sus
];

// C major pentatonic, G4 → C6.
const MELODY = [67, 69, 72, 74, 76, 79, 81, 84];

const BEAT = 60 / 62; // ≈ 62 bpm, unhurried
const STEP = BEAT / 2; // eighth notes
const STEPS_PER_CHORD = 16; // 8 beats ≈ 7.7 s per chord

export class AutumnScore {
  private ctx: BaseAudioContext;
  private dry: GainNode;
  private wet: GainNode;
  private rnd: () => number;

  private step = 0;
  private nextStepTime: number;
  private melodyIdx = 3;

  constructor(ctx: BaseAudioContext, out: AudioNode, startAt: number, rnd = Math.random) {
    this.ctx = ctx;
    this.rnd = rnd;

    // Gentle tone shaping and a soft limiter so nothing ever pokes out.
    const tone = ctx.createBiquadFilter();
    tone.type = "lowpass";
    tone.frequency.value = 5200;
    tone.Q.value = 0.3;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -18;
    comp.knee.value = 12;
    comp.ratio.value = 3;
    comp.attack.value = 0.02;
    comp.release.value = 0.4;
    tone.connect(comp).connect(out);

    this.dry = ctx.createGain();
    this.dry.connect(tone);

    const verb = ctx.createConvolver();
    verb.buffer = this.impulse(3.8);
    this.wet = ctx.createGain();
    const wetLevel = ctx.createGain();
    wetLevel.gain.value = 0.55;
    this.wet.connect(verb).connect(wetLevel).connect(tone);

    this.nextStepTime = startAt + 0.1;
  }

  /** Schedule every event that starts before `until` (seconds, context time). */
  scheduleUntil(until: number) {
    while (this.nextStepTime < until) {
      this.playStep(this.step, this.nextStepTime);
      this.step += 1;
      this.nextStepTime += STEP;
    }
  }

  private playStep(step: number, t: number) {
    const chordNo = Math.floor(step / STEPS_PER_CHORD);
    const inChord = step % STEPS_PER_CHORD;
    const chord = CHORDS[chordNo % CHORDS.length];
    const chordLen = STEP * STEPS_PER_CHORD;

    if (inChord === 0) {
      this.pad(t, chordLen, chord.pad);
      this.bass(t, chordLen, chord.bass);
      // A slow, quiet rolled chord on the piano most of the time.
      if (this.rnd() < 0.7) {
        chord.pad.forEach((n, i) => this.pluck(t + 0.05 + i * 0.16, n + 12, 0.045));
      }
    }

    // Melody: denser on beats, sparse off-beats, and every fourth chord breathes.
    const onBeat = inChord % 2 === 0;
    const breathing = chordNo % 4 === 3;
    let p = onBeat ? 0.42 : 0.16;
    if (breathing) p *= 0.35;
    if (inChord === 0) p = 0.75;
    if (this.rnd() >= p) return;

    const allowed = this.allowedNotes(chord);
    // A drifting random walk with a slight downward pull, like a falling leaf.
    const moves = [-2, -1, -1, -1, 0, 1, 1, 2];
    let idx = this.melodyIdx + moves[Math.floor(this.rnd() * moves.length)];
    if (idx < 1) idx = 2;
    if (idx > MELODY.length - 2) idx = MELODY.length - 3;
    this.melodyIdx = idx;
    let note = MELODY[idx];
    if (!allowed.includes(note)) {
      note = allowed.reduce((a, b) => (Math.abs(b - note) < Math.abs(a - note) ? b : a));
    }
    const humanise = (this.rnd() - 0.5) * 0.03;
    const vel = 0.13 + this.rnd() * 0.07;
    this.pluck(t + humanise, note, vel);
    // Now and then a soft third underneath for warmth.
    if (onBeat && this.rnd() < 0.18) {
      const under = allowed.filter((n) => n < note && note - n <= 5).pop();
      if (under) this.pluck(t + humanise + 0.02, under, vel * 0.55);
    }
  }

  /** Pentatonic notes that don't sit a semitone above a chord tone. */
  private allowedNotes(chord: Chord) {
    const pcs = new Set([chord.bass, ...chord.pad].map((n) => n % 12));
    return MELODY.filter((n) => pcs.has(n % 12) || !pcs.has((n + 11) % 12));
  }

  /** Felt-piano / soft Rhodes: a few sine partials, a fast attack and a long tail. */
  private pluck(t: number, midi: number, vel: number) {
    const c = this.ctx;
    const f = mtof(midi);
    const env = c.createGain();
    env.gain.setValueAtTime(0, t);
    env.gain.linearRampToValueAtTime(vel, t + 0.012);
    env.gain.exponentialRampToValueAtTime(vel * 0.32, t + 0.45);
    env.gain.exponentialRampToValueAtTime(0.0001, t + 3.4);

    const lp = c.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(3400, t);
    lp.frequency.exponentialRampToValueAtTime(950, t + 1.3);

    const pan = c.createStereoPanner();
    pan.pan.value = (this.rnd() - 0.5) * 0.7;

    const partials: [number, number, number][] = [
      // [ratio, level, decay seconds]
      [1, 1, 3.4],
      [2, 0.3, 1.4],
      [3, 0.07, 0.5],
    ];
    for (const [ratio, level, decay] of partials) {
      const o = c.createOscillator();
      o.type = "sine";
      o.frequency.value = f * ratio;
      const g = c.createGain();
      g.gain.setValueAtTime(level, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + decay);
      o.connect(g).connect(lp);
      o.start(t);
      o.stop(t + 3.5);
    }
    lp.connect(env).connect(pan);
    pan.connect(this.dry);
    pan.connect(this.wet);
  }

  /** Warm, breathing pad: detuned saws through a slowly opening low-pass. */
  private pad(t: number, dur: number, notes: number[]) {
    const c = this.ctx;
    const release = 3;
    const lp = c.createBiquadFilter();
    lp.type = "lowpass";
    lp.Q.value = 0.4;
    lp.frequency.setValueAtTime(480, t);
    lp.frequency.linearRampToValueAtTime(1050, t + dur * 0.55);
    lp.frequency.linearRampToValueAtTime(520, t + dur + release);

    const env = c.createGain();
    env.gain.setValueAtTime(0, t);
    env.gain.linearRampToValueAtTime(1, t + 2.6);
    env.gain.setValueAtTime(1, t + dur);
    env.gain.linearRampToValueAtTime(0, t + dur + release);

    for (const n of notes) {
      for (const detune of [-7, 6]) {
        const o = c.createOscillator();
        o.type = "sawtooth";
        o.frequency.value = mtof(n);
        o.detune.value = detune;
        const g = c.createGain();
        g.gain.value = 0.012;
        o.connect(g).connect(lp);
        o.start(t);
        o.stop(t + dur + release + 0.1);
      }
    }
    lp.connect(env);
    env.connect(this.dry);
    const send = c.createGain();
    send.gain.value = 1.3;
    env.connect(send).connect(this.wet);
  }

  /** Round bass with a touch of second harmonic so small speakers can hear it. */
  private bass(t: number, dur: number, midi: number) {
    const c = this.ctx;
    const env = c.createGain();
    env.gain.setValueAtTime(0, t);
    env.gain.linearRampToValueAtTime(0.042, t + 0.8);
    env.gain.setValueAtTime(0.042, t + dur - 0.2);
    env.gain.linearRampToValueAtTime(0, t + dur + 1.8);
    for (const [ratio, level] of [
      [1, 1],
      [2, 0.5],
    ]) {
      const o = c.createOscillator();
      o.type = "sine";
      o.frequency.value = mtof(midi) * ratio;
      const g = c.createGain();
      g.gain.value = level;
      o.connect(g).connect(env);
      o.start(t);
      o.stop(t + dur + 1.9);
    }
    env.connect(this.dry);
  }


  private impulse(seconds: number) {
    const rate = this.ctx.sampleRate;
    const len = Math.floor(rate * seconds);
    const buf = this.ctx.createBuffer(2, len, rate);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      for (let i = 0; i < len; i++) {
        d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2);
      }
    }
    return buf;
  }
}
