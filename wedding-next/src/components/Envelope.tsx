"use client";

import { useEffect, useState } from "react";
import { wedding } from "@/content/wedding";
import { OPEN_EVENT } from "./MusicPlayer";

/** Opening envelope with a wax seal. Shown once per visit; tap the seal to open. */
export function Envelope() {
  const [stage, setStage] = useState<"closed" | "opening" | "gone">("closed");
  const { groom, bride } = wedding.couple;

  useEffect(() => {
    if (document.documentElement.dataset.opened === "true") {
      setStage("gone");
      return;
    }
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  function open() {
    if (stage !== "closed") return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setStage("opening");
    window.dispatchEvent(new Event(OPEN_EVENT)); // starts the background song
    try { sessionStorage.setItem("invite-opened", "1"); } catch {}
    window.setTimeout(() => {
      document.documentElement.dataset.opened = "true";
      document.body.style.overflow = "";
    }, reduce ? 0 : 1900);
    window.setTimeout(() => setStage("gone"), reduce ? 50 : 3000);
  }

  if (stage === "gone") return null;

  return (
    <div className={`envelope-screen is-${stage}`} role="dialog" aria-label="Wedding invitation">
      <div className="envelope-screen__glow" />
      <p className="envelope-screen__kicker">You are cordially invited</p>

      <button className="envelope" onClick={open} aria-label="Open the invitation">
        <span className="envelope__back" />
        <span className="envelope__letter">
          <span className="envelope__letter-names">
            {groom.name} <em>&amp;</em> {bride.name}
          </span>
          <span className="envelope__letter-date">23 · 12 · 2026</span>
        </span>
        <span className="envelope__pocket" />
        <span className="envelope__flap" />
        <span className="envelope__seal">
          <span>{groom.name[0]}</span>
          <i>&amp;</i>
          <span>{bride.name[0]}</span>
        </span>
      </button>

      <p className="envelope-screen__hint">Tap the seal to open</p>
    </div>
  );
}
