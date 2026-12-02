"use client";

import { useEffect, useState } from "react";

/**
 * Small sound toggle for the hero video. The video always starts muted (browsers only autoplay
 * silent video); this lets a visitor turn the sound on. Appears once the video is playing.
 */
export default function HeroSoundButton({ videoId = "hero-video", className = "" }: { videoId?: string; className?: string }) {
  const [ready, setReady] = useState(false);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const v = document.getElementById(videoId) as HTMLVideoElement | null;
    if (!v) return;
    const onPlaying = () => setReady(true);
    const onVolume = () => setMuted(v.muted);
    // "timeupdate" keeps firing while it plays, so the button appears even if "playing" came first.
    v.addEventListener("playing", onPlaying);
    v.addEventListener("timeupdate", onPlaying);
    v.addEventListener("volumechange", onVolume);
    return () => {
      v.removeEventListener("playing", onPlaying);
      v.removeEventListener("timeupdate", onPlaying);
      v.removeEventListener("volumechange", onVolume);
    };
  }, [videoId]);

  const toggle = () => {
    const v = document.getElementById(videoId) as HTMLVideoElement | null;
    if (!v) return;
    v.muted = !v.muted;
    if (!v.muted && v.paused) v.play().catch(() => {});
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={muted ? "Turn sound on" : "Turn sound off"}
      aria-pressed={!muted}
      className={`flex h-11 items-center gap-2.5 rounded-full border border-baryta/30 bg-ink/60 px-4 font-mono text-[11px] uppercase tracking-[0.14em] text-baryta backdrop-blur transition-opacity duration-700 hover:border-baryta ${
        ready ? "opacity-100" : "pointer-events-none opacity-0"
      } ${className}`}
    >
      <svg aria-hidden viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" stroke="none" />
        {muted ? (
          <path d="M16 9.5l5 5m0-5l-5 5" />
        ) : (
          <>
            <path d="M15.5 9.2a4 4 0 0 1 0 5.6" />
            <path d="M18 6.8a7.5 7.5 0 0 1 0 10.4" />
          </>
        )}
      </svg>
      {muted ? "Sound off" : "Sound on"}
    </button>
  );
}
