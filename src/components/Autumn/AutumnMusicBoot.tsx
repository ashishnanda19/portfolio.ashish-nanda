"use client";
import { useEffect } from "react";
import { autoStart, isOffThisVisit } from "./autumnMusic";

/** Autumn music plays on every visit. It tries to start right away; browsers that
 *  block sound until the visitor interacts get it on the first click, tap or key
 *  press. The toggle at the top switches it off for the rest of the visit. */
export default function AutumnMusicBoot() {
  useEffect(() => {
    const events = ["pointerdown", "pointerup", "touchend", "keydown", "click"] as const;
    let done = false;
    const cleanup = () => {
      done = true;
      events.forEach((e) => window.removeEventListener(e, onGesture, true));
    };
    function onGesture(e: Event) {
      if (done || isOffThisVisit()) return cleanup();
      // The music toggle handles its own click; don't start it just to stop it.
      if ((e.target as Element | null)?.closest?.("[data-music-toggle]")) {
        cleanup();
        return;
      }
      autoStart().then((ok) => ok && cleanup());
    }
    events.forEach((e) => window.addEventListener(e, onGesture, true));
    // Allowed straight away where the browser permits autoplay (e.g. returning visitors).
    autoStart().then((ok) => ok && cleanup());
    return cleanup;
  }, []);
  return null;
}
