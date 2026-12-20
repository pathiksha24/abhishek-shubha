"use client";

import { useState } from "react";
import { wedding, type VenueId } from "@/content/wedding";
import { mapsEmbed, mapsLink } from "@/lib/links";
import { Divider, Icon } from "./Ornaments";
import { Reveal } from "./Reveal";

const IDS: VenueId[] = ["temple", "hall"];
const WHEN: Record<VenueId, string> = {
  temple: "Wednesday, 23 December 2026 · Dibbana & Dhaara Muhurtha",
  hall: "Sunday, 27 December 2026 · Reception Feast",
};

export function Venues() {
  const [active, setActive] = useState<VenueId>("temple");
  const v = wedding.venues[active];

  return (
    <section className="section section--paper" id="venues">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">How to Reach</p>
          <h2 className="section-title">The Venues</h2>
          <Divider />
        </Reveal>

        <Reveal className="venues">
          <div className="venues__tabs" role="tablist" aria-label="Choose venue">
            {IDS.map((id) => (
              <button
                key={id}
                role="tab"
                aria-selected={active === id}
                className={`venues__tab${active === id ? " is-active" : ""}`}
                onClick={() => setActive(id)}
              >
                <span>{wedding.venues[id].label}</span>
                <strong>{wedding.venues[id].name}</strong>
              </button>
            ))}
          </div>

          <div className="venues__panel">
            <div className="venues__map">
              <iframe key={active} title={`Map – ${v.name}`} src={mapsEmbed(active)} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
            <div className="venues__info">
              <p className="eyebrow">{v.label}</p>
              <h3 className="venues__name">{v.name}</h3>
              <p className="venues__area">{v.area}</p>
              {v.address && <p className="venues__addr">{v.address}</p>}
              <p className="venues__when"><Icon name="calendar" /> {WHEN[active]}</p>
              <a className="btn btn--maroon" href={mapsLink(active)} target="_blank" rel="noopener noreferrer">
                <Icon name="pin" /> Open in Google Maps <Icon name="arrow" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
