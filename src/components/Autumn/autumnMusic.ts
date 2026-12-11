"use client";
import { useSyncExternalStore } from "react";
import { AutumnScore } from "./autumnScore";

// Live player for the generative autumn piece, shared by every toggle on the page.
// Music is on for every visit: it tries to start as soon as the page loads. Where
// the browser blocks sound until an interaction (every major browser does for
// most visitors), status is "waiting" and it starts on the first click/tap/key
// (see AutumnMusicBoot). The toggle turns it off for the rest of this visit; a
// fresh load or refresh plays it again. It fades in softly and pauses while the
// tab is hidden.

const VOLUME = 1.0;

export type MusicStatus = "idle" | "waiting" | "playing" | "off";

let ctx: AudioContext | null = null;
let out: GainNode | null = null;
let score: AutumnScore | null = null;
let timer: ReturnType<typeof setInterval> | null = null;
let status: MusicStatus = "idle";
let suspendTimer: ReturnType<typeof setTimeout> | null = null;

const listeners = new Set<() => void>();
const setStatus = (s: MusicStatus) => {
  status = s;
  listeners.forEach((l) => l());
};

function ensureGraph() {
  if (ctx) return ctx;
  const AC =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return null;
  ctx = new AC({ latencyHint: "playback" });
  out = ctx.createGain();
  out.gain.value = 0;
  out.connect(ctx.destination);
  score = new AutumnScore(ctx, out, ctx.currentTime);

  document.addEventListener("visibilitychange", () => {
    if (!ctx || status !== "playing") return;
    if (document.hidden) ctx.suspend();
    else ctx.resume();
  });
  return ctx;
}

function fadeTo(target: number, seconds: number) {
  if (!ctx || !out) return;
  const now = ctx.currentTime;
  out.gain.cancelScheduledValues(now);
  out.gain.setValueAtTime(out.gain.value, now);
  out.gain.linearRampToValueAtTime(target, now + seconds);
}

/** Start (or resume) playback. Resolves true once audio is actually running. */
async function start(): Promise<boolean> {
  const c = ensureGraph();
  if (!c || !score) return false;
  if (suspendTimer) {
    clearTimeout(suspendTimer);
    suspendTimer = null;
  }
  try {
    // Without a user gesture, resume() can stay pending forever; don't wait on it.
    await Promise.race([c.resume(), new Promise((r) => setTimeout(r, 400))]);
  } catch {
    /* not allowed yet */
  }
  if (c.state !== "running") return false;
  setStatus("playing");
  const s = score;
  s.scheduleUntil(c.currentTime + 1.5);
  if (!timer) timer = setInterval(() => s.scheduleUntil(c.currentTime + 1.5), 250);
  fadeTo(VOLUME, 4);
  return true;
}

function stop() {
  setStatus("off");
  if (!ctx) return;
  fadeTo(0, 0.9);
  const c = ctx;
  suspendTimer = setTimeout(() => {
    if (timer) clearInterval(timer);
    timer = null;
    c.suspend();
  }, 1000);
}

/** Page load and the first gesture call this. It won't override a visitor who
 *  switched the music off during this visit. */
export async function autoStart() {
  if (status === "playing" || status === "off") return true;
  const ok = await start();
  // A later gesture may have started it while we waited; don't downgrade that.
  if (!ok && status === "idle") setStatus("waiting");
  return ok;
}

export const isOffThisVisit = () => status === "off";

export function toggleMusic() {
  if (status === "playing") stop();
  else void start();
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
};

export function useMusicStatus() {
  return useSyncExternalStore(
    subscribe,
    () => status,
    () => "idle" as MusicStatus,
  );
}
