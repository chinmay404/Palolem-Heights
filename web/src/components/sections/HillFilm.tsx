"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

// The drone film: the house in its palms, then the camera lifts to the bay
// the guest will walk down to. Muted, looping, and only playing while it is
// on screen. Never autoplays for reduced-motion users — they get the poster
// and a Play control. Always pausable (WCAG 2.2.2).
export function HillFilm({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  const [playing, setPlaying] = useState(false);
  const [userPaused, setUserPaused] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video || reduce || userPaused) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.25 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, [reduce, userPaused]);

  function toggle() {
    const video = ref.current;
    if (!video) return;
    if (video.paused) {
      setUserPaused(false);
      video.play().catch(() => {});
    } else {
      setUserPaused(true);
      video.pause();
    }
  }

  return (
    <>
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="none"
        poster="/video/hill-to-bay-poster.jpg"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        aria-label="Drone film: the Palolem Heights house among the palms, then the view out to Palolem bay and its islands"
        className={`photo-grade h-full w-full object-cover ${className}`}
      >
        <source src="/video/hill-to-bay-1600.mp4" type="video/mp4" media="(min-width: 768px)" />
        <source src="/video/hill-to-bay-960.mp4" type="video/mp4" />
      </video>
      <button
        type="button"
        onClick={toggle}
        className="film-toggle label-caps absolute right-5 top-5 z-10 inline-flex items-center gap-2.5 sm:right-10 sm:top-8"
        aria-label={playing ? "Pause the film" : "Play the film"}
      >
        <span aria-hidden="true" className="inline-flex h-2.5 w-2.5 items-center justify-center">
          {playing ? (
            <svg viewBox="0 0 10 10" className="h-2.5 w-2.5 fill-current">
              <rect x="1" y="0" width="3" height="10" />
              <rect x="6" y="0" width="3" height="10" />
            </svg>
          ) : (
            <svg viewBox="0 0 10 10" className="h-2.5 w-2.5 fill-current">
              <path d="M1 0l9 5-9 5z" />
            </svg>
          )}
        </span>
        {playing ? "Pause" : "Play film"}
      </button>
    </>
  );
}
