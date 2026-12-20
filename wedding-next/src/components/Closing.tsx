"use client";

import { useEffect, useState } from "react";
import { wedding } from "@/content/wedding";
import { ArchLine, Icon, Lotus, Mandala } from "./Ornaments";
import { Reveal } from "./Reveal";

export function Closing() {
  const [url, setUrl] = useState(wedding.siteUrl);
  const [copied, setCopied] = useState(false);
  const [canShare, setCanShare] = useState(false);

  useEffect(() => {
    // Until a real domain is set, share the address the page was opened from
    if (wedding.siteUrl.includes("your-domain")) setUrl(window.location.href.split("#")[0]);
    setCanShare(typeof navigator.share === "function");
  }, []);

  const wa = `https://wa.me/?text=${encodeURIComponent(wedding.shareText + url)}`;

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy this link:", url);
    }
  }

  async function share() {
    try {
      await navigator.share({ title: "Abhishek & Shubha – Wedding Invitation", text: wedding.shareText, url });
    } catch { /* cancelled */ }
  }

  const { groom, bride } = wedding.couple;
  return (
    <section className="closing" id="share">
      <div className="closing__bg" aria-hidden="true">
        <Mandala className="closing__mandala" />
      </div>
      <ArchLine className="closing__arch" />
      <Reveal className="closing__inner">
        <Lotus className="closing__lotus" />
        <p className="closing__quote">“{wedding.blessing}”</p>
        <p className="closing__names script gold-text">{groom.name} <em className="amp">&amp;</em> {bride.name}</p>

        <div className="closing__share">
          <p className="eyebrow eyebrow--light">Share the invitation</p>
          <div className="closing__buttons">
            <a className="btn btn--whatsapp" href={wa} target="_blank" rel="noopener noreferrer">
              <Icon name="whatsapp" /> Send on WhatsApp
            </a>
            <button className="btn btn--glass" onClick={copy}>
              <Icon name="link" /> {copied ? "Link copied ✓" : "Copy link"}
            </button>
            {canShare && (
              <button className="btn btn--glass" onClick={share}>
                <Icon name="share" /> More options
              </button>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
