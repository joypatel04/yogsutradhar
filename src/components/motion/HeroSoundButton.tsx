"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Small round sound toggle for the hero video. The video always starts muted (browsers only autoplay
 * silent video). Icon only; the "Sound on / off" label slides out on hover or keyboard focus, and
 * shows briefly after a tap on phones. Appears once the video is playing.
 */
export default function HeroSoundButton({ videoId = "hero-video", className = "" }: { videoId?: string; className?: string }) {
  const [ready, setReady] = useState(false);
  const [muted, setMuted] = useState(true);
  const [flash, setFlash] = useState(false);
  const flashTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    const v = document.getElementById(videoId) as HTMLVideoElement | null;
    if (!v) return;
    const onPlaying = () => setReady(true);
    const onVolume = () => setMuted(v.muted);
    // "timeupdate" keeps firing while it plays, so the button appears even if "playing" came first.
    v.addEventListener("playing", onPlaying);
    v.addEventListener("timeupdate", onPlaying);
    v.addEventListener("volumechange", onVolume);
    // If autoplay is refused, still offer the button so a tap can start the video.
    const fallback = setTimeout(() => {
      if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setReady(true);
    }, 3500);
    return () => {
      clearTimeout(fallback);
      v.removeEventListener("playing", onPlaying);
      v.removeEventListener("timeupdate", onPlaying);
      v.removeEventListener("volumechange", onVolume);
      clearTimeout(flashTimer.current);
    };
  }, [videoId]);

  const toggle = () => {
    const v = document.getElementById(videoId) as HTMLVideoElement | null;
    if (!v) return;
    v.muted = !v.muted;
    if (!v.muted && v.paused) v.play().catch(() => {});
    // Phones have no hover: show the label for a moment after each tap.
    setFlash(true);
    clearTimeout(flashTimer.current);
    flashTimer.current = setTimeout(() => setFlash(false), 1400);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={muted ? "Turn sound on" : "Turn sound off"}
      aria-pressed={!muted}
      className={`group flex flex-row-reverse items-center gap-2.5 transition-opacity duration-700 ${
        ready ? "opacity-100" : "pointer-events-none opacity-0"
      } ${className}`}
    >
      <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-baryta/30 bg-ink/60 text-baryta backdrop-blur transition-colors group-hover:border-baryta group-focus-visible:border-baryta">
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
      </span>
      <span
        aria-hidden
        className={`overflow-hidden whitespace-nowrap rounded-full bg-ink/60 font-mono text-[11px] uppercase tracking-[0.14em] text-baryta backdrop-blur transition-all duration-300 group-hover:max-w-[120px] group-hover:px-3 group-hover:py-1.5 group-hover:opacity-100 group-focus-visible:max-w-[120px] group-focus-visible:px-3 group-focus-visible:py-1.5 group-focus-visible:opacity-100 ${
          flash ? "max-w-[120px] px-3 py-1.5 opacity-100" : "max-w-0 px-0 py-1.5 opacity-0"
        }`}
      >
        {muted ? "Sound off" : "Sound on"}
      </span>
    </button>
  );
}
