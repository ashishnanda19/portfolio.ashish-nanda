"use client";
import { toggleMusic, useMusicStatus } from "./autumnMusic";

/** Play/pause for the autumn music: four little equaliser bars that sway while it
 *  plays. While the browser is holding sound back until the first interaction, a
 *  small hint sits under it. */
export default function MusicToggle({ className = "" }: { className?: string }) {
  const status = useMusicStatus();
  const playing = status === "playing";
  const label = playing ? "Turn off music" : "Play music";
  return (
    <span className="relative inline-flex">
      <button
        type="button"
        data-music-toggle
        onClick={toggleMusic}
        aria-pressed={playing}
        aria-label={label}
        title={label}
        className={`music-toggle hover:cursor-pointer ${className}`}
        data-playing={playing}
        data-waiting={status === "waiting"}
      >
        <span aria-hidden className="music-bars">
          <span />
          <span />
          <span />
          <span />
        </span>
      </button>
      {status === "waiting" && (
        <span role="status" className="music-hint smalll">
          Tap anywhere for music
        </span>
      )}
    </span>
  );
}
