// Paper Fish — an original 32-bar miniature in 6/8. No samples or network requests.
const Music = (() => {
  // Bass and four fingerpicked strings, in MIDI pitches.
  const chords = {
    F:  [41, 53, 57, 60, 65], CE: [40, 55, 60, 64, 67],
    Dm: [50, 53, 57, 60, 65], Am: [45, 52, 55, 60, 64],
    Bb: [46, 53, 58, 62, 65], FA: [45, 53, 57, 60, 65],
    Gm: [43, 50, 53, 58, 62], C:  [48, 52, 55, 58, 64],
    A7: [45, 52, 55, 61, 64], F6: [41, 53, 57, 60, 62]
  };
  // Each position is an eighth note. Dots let the preceding tone ring.
  const notes = { d:62, e:64, f:65, g:67, a:69, b:70, C:72, x:73, D:74, E:76, F:77, G:79 };
  const score = [
    ["F",  ".a.C.g"], ["CE", "e..g.."], ["Dm", "f.aD.C"], ["Am", "a....."],
    ["Bb", ".b.a.f"], ["FA", "C..a.g"], ["Gm", "f..d.f"], ["C",  "g...ef"],
    ["F",  "a..C.g"], ["CE", "e.gC.."], ["Dm", "D..F.E"], ["Am", "C...a."],
    ["Bb", "b.DC.a"], ["FA", "g..f.a"], ["Gm", "b..a.g"], ["C",  "e....."],
    ["Dm", ".f.a.D"], ["A7", "x..a.."], ["Bb", "D..C.b"], ["F",  "a...g."],
    ["Gm", "b.df.."], ["Dm", "a..D.."], ["Bb", ".C.D.F"], ["C",  "E..G.."],
    ["F",  "F..C.a"], ["CE", "g..e.g"], ["Dm", "a.CD.."], ["Am", "C...a."],
    ["Bb", "b..D.C"], ["FA", "a..g.f"], ["C",  "g..e.g"], ["F6", "f....."]
  ];
  const patterns = ["012.32", "02.43.", "0132.4", "0..23."];
  const step = 60 / (71 * 3);
  let ctx, master, voices, timer, sleep, on = false, tick = 0, next = 0;

  // Synthesize each instrument once. Upper partials decay sooner than the
  // fundamental. Small, asymmetric reflections give the notes a sense of space.
  function instrument(root, attack, decay, partials) {
    const rate = 24000;
    const buffer = ctx.createBuffer(2, Math.ceil(rate * (decay * 7 + 0.25)), rate);
    const left = buffer.getChannelData(0), right = buffer.getChannelData(1);
    const w = 2 * Math.PI * 440 * 2 ** ((root - 69) / 12);
    for (let i = 0; i < left.length; i++) {
      const t = i / rate;
      let y = Math.sin(w * t) * Math.exp(-t / decay);
      for (const [ratio, level, sustain] of partials) {
        y += level * Math.sin(ratio * w * t) * Math.exp(-t / sustain);
      }
      y *= (1 - Math.exp(-t / attack)) * Math.min(1, (left.length - i) / 900);
      left[i] += y;
      right[i] += y;
      if (i + 3528 < left.length) {
        left[i + 1027] += y * 0.075;
        right[i + 1433] += y * 0.068;
        right[i + 2899] += y * 0.036;
        left[i + 3528] += y * 0.033;
      }
    }
    return { root, buffer };
  }

  function init() {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return false;
    ctx = new Audio();
    master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);
    voices = {
      bass: instrument(45, 0.016, 0.48, [[2, 0.42, 0.31], [3, 0.15, 0.18]]),
      string: instrument(57, 0.004, 0.35, [[2.002, 0.4, 0.21], [3, 0.19, 0.10], [4.01, 0.08, 0.05]]),
      box: instrument(72, 0.006, 0.34, [[2.004, 0.18, 0.17], [4.015, 0.08, 0.071], [5.39, 0.035, 0.054]]),
      wood: instrument(69, 0.003, 0.16, [[2, 0.16, 0.078], [4.04, 0.13, 0.035]])
    };
    return true;
  }

  function sound(voice, pitch, time, level) {
    const source = ctx.createBufferSource();
    const gain = ctx.createGain();
    source.buffer = voice.buffer;
    source.playbackRate.value = 2 ** ((pitch - voice.root) / 12);
    gain.gain.value = level;
    source.connect(gain);
    gain.connect(master);
    source.onended = () => { source.disconnect(); gain.disconnect(); };
    source.start(time);
  }

  function schedule() {
    const now = ctx.currentTime;
    if (next < now) next = now + 0.025;
    while (next < now + 0.22) {
      const bar = Math.floor(tick / 6), beat = tick % 6;
      const [harmony, tune] = score[bar];
      const chord = chords[harmony];
      const bridge = bar >= 16 && bar < 24;
      const pick = patterns[(bar + Math.floor(bar / 8)) % 4][beat];
      const time = next + (beat % 3 === 1 ? 0.015 : 0);
      if (beat === 0) {
        sound(voices.bass, chord[0], time, 0.084);
        if (bar % 4 === 3 || bridge) {
          sound(voices.string, chord[1], time + 0.017, 0.036);
          sound(voices.string, chord[3], time + 0.039, 0.027);
        }
      } else if (pick !== "." && bar !== 31) {
        sound(voices.string, chord[pick], time, beat === 3 ? 0.045 : 0.033);
      }
      const pitch = notes[tune[beat]];
      if (pitch) {
        sound(bridge ? voices.wood : voices.box, pitch, time + 0.009, beat % 3 ? 0.065 : 0.078);
      }
      tick = (tick + 1) % (score.length * 6);
      next += step;
    }
  }

  function sync() {
    clearTimeout(sleep);
    clearInterval(timer);
    if (!ctx) return;
    const live = on && !document.hidden;
    master.gain.setTargetAtTime(live ? 0.54 : 0, ctx.currentTime, live ? 0.032 : 0.006);
    if (live) {
      ctx.resume().catch(() => set(false));
      schedule();
      timer = setInterval(schedule, 90);
    } else {
      // Suspend the audio clock after the fade, preserving the exact beat.
      sleep = setTimeout(() => ctx.suspend().catch(() => {}), 55);
    }
  }

  function set(enabled) {
    if (on === !!enabled) return on;
    if (enabled && !voices) {
      try {
        if (!init()) return false;
      } catch {
        ctx?.close().catch(() => {});
        ctx = null;
        return false;
      }
    }
    on = !!enabled;
    sync();
    return on;
  }

  const cues = { tap: [72], choice: [69, 72], next: [65, 69, 74], end: [65, 69, 72, 74, 77] };
  function play(kind) {
    if (!on || document.hidden || !Object.hasOwn(cues, kind)) return;
    const now = ctx.currentTime;
    const finale = kind === "end";
    cues[kind].forEach((pitch, i) => {
      sound(finale ? voices.box : voices.wood, pitch, now + i * (finale ? 0.155 : 0.08),
        kind === "tap" ? 0.055 : 0.094 - 0.005 * i);
    });
  }

  document.addEventListener("visibilitychange", sync);
  return { set, play };
})();
