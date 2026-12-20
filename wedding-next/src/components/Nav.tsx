"use client";

import { useEffect, useState } from "react";
import { wedding } from "@/content/wedding";
import { mapsLink } from "@/lib/links";
import { Icon } from "./Ornaments";

const LINKS = [
  { href: "#invitation", label: "Invitation" },
  { href: "#ceremonies", label: "Ceremonies" },
  { href: "#venues", label: "Venues" },
  { href: "#family", label: "Family" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [open, setOpen] = useState(false);
  const { groom, bride } = wedding.couple;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      setPastHero(window.scrollY > window.innerHeight * 0.7);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className={`nav${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}>
        <a className="nav__mark" href="#top" onClick={() => setOpen(false)}>
          {groom.name[0]}<em>&amp;</em>{bride.name[0]}
        </a>
        <nav className="nav__links" aria-label="Sections">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
          ))}
        </nav>
        <a className="nav__cta" href="#share">Share</a>
        <button className="nav__toggle" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
          <Icon name={open ? "close" : "menu"} />
        </button>
      </header>

      {/* Mobile quick actions */}
      <div className={`dock${pastHero ? " is-visible" : ""}`}>
        <a className="dock__btn" href={mapsLink("temple")} target="_blank" rel="noopener noreferrer">
          <Icon name="pin" /> Directions
        </a>
        <a className="dock__btn dock__btn--light" href="#share">
          <Icon name="share" /> Share
        </a>
      </div>
    </>
  );
}
