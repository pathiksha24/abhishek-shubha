"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { wedding } from "@/content/wedding";

/** Event fired by the envelope when the guest taps the seal (a user gesture, so audio may start). */
export const OPEN_EVENT = "invite:open";

/**
 * Looping background song with a floating play/pause button.
 * Starts with a soft fade-in when the envelope is opened, pauses while the tab is hidden,
 * and hides itself if the audio file is missing.
 */
export function MusicPlayer() {
  const audio = useRef<HTMLAudioElement>(null);
  const fade = useRef<number>(0);
  const resumeOnShow = useRef(false);
  const [available, setAvailable] = useState(false);
  const [playing, setPlaying] = useState(false);
  const { src, title, volume } = wedding.music;

  const play = useCallback(() => {
    const el = audio.current;
    if (!el) return;
    el.volume = 0;
    el.play().then(() => {
      window.clearInterval(fade.current);
      fade.current = window.setInterval(() => {
        el.volume = Math.min(volume, el.volume + volume / 20);
        if (el.volume >= volume) window.clearInterval(fade.current);
      }, 120);
    }).catch(() => { /* blocked until the guest taps the button */ });
  }, [volume]);

  const pause = useCallback(() => {
    window.clearInterval(fade.current);
    audio.current?.pause();
  }, []);

  // Show the player only if the song file exists
  useEffect(() => {
    fetch(src, { method: "HEAD" })
      .then((r) => setAvailable(r.ok && !(r.headers.get("content-type") ?? "").includes("text/html")))
      .catch(() => setAvailable(false));
  }, [src]);

  // Start when the envelope opens, unless the guest turned music off earlier
  useEffect(() => {
    const onOpen = () => {
      let off = false;
      try { off = localStorage.getItem("music-off") === "1"; } catch {}
      if (!off) play();
    };
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_EVENT, onOpen);
  }, [play]);

  // Pause in background tabs, resume when the guest comes back
  useEffect(() => {
    const onVis = () => {
      const el = audio.current;
      if (!el) return;
      if (document.hidden) { resumeOnShow.current = !el.paused; el.pause(); }
      else if (resumeOnShow.current) { el.play().catch(() => {}); }
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  function toggle() {
    const el = audio.current;
    if (!el) return;
    if (el.paused) {
      try { localStorage.removeItem("music-off"); } catch {}
      play();
    } else {
      try { localStorage.setItem("music-off", "1"); } catch {}
      pause();
    }
  }

  return (
    <>
      <audio
        ref={audio}
        src={src}
        loop
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setAvailable(false)}
      />
      {available && (
        <button
          type="button"
          className={`music${playing ? " is-playing" : ""}`}
          onClick={toggle}
          aria-pressed={playing}
          aria-label={playing ? `Pause music: ${title}` : `Play music: ${title}`}
          title={playing ? `Pause “${title}”` : `Play “${title}”`}
        >
          <span className="music__bars" aria-hidden="true"><i /><i /><i /><i /></span>
          <svg className="music__note" viewBox="0 0 24 24" aria-hidden="true">
            <path fill="currentColor" d="M9 18.5a2.5 2.5 0 1 1-2.5-2.5c.53 0 1.02.16 1.43.44V5.6L19 3.5v11a2.5 2.5 0 1 1-2.5-2.5c.53 0 1.02.16 1.43.44V7.4L10.07 8.9v9.6H9Z" />
          </svg>
          <span className="music__label">{playing ? title : "Play music"}</span>
        </button>
      )}
    </>
  );
}
