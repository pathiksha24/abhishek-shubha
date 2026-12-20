import { wedding } from "@/content/wedding";
import { mapsLink } from "@/lib/links";
import { ArchLine, Mandala, Icon } from "./Ornaments";
import { Countdown } from "./Countdown";
import { GoldDust } from "./GoldDust";

export function Hero() {
  const { groom, bride } = wedding.couple;
  return (
    <section className="hero" id="top">
      <div className="hero__bg" aria-hidden="true">
        <Mandala className="hero__mandala" />
        <GoldDust />
      </div>

      <div className="hero__content">
        <div className="hero__frame">
          <ArchLine className="hero__arch" />
          <div className="hero__inner">
            <span className="om" aria-label="Om">ॐ</span>
            <p className="hero__invocation">
              {wedding.invocation.map((line) => (
                <span key={line}>|| {line} ||</span>
              ))}
            </p>
            <p className="hero__kicker">The Wedding Celebration of</p>
            <h1 className="hero__names">
              <span className="script gold-text">{groom.name}</span>
              <span className="hero__amp">&amp;</span>
              <span className="script gold-text">{bride.name}</span>
            </h1>
          </div>
        </div>

        <div className="hero__date">
          <span className="hero__date-side">Wednesday</span>
          <span className="hero__date-main">
            <b>23</b>
            <span>December<br />2026</span>
          </span>
          <span className="hero__date-side">8:00 AM</span>
        </div>
        <p className="hero__place">
          <Icon name="pin" />
          {wedding.venues.temple.name}, {wedding.venues.temple.area}
        </p>

        <Countdown target={wedding.muhurtha} />

        <div className="hero__actions">
          <a className="btn btn--gold" href="#invitation">View Invitation</a>
          <a className="btn btn--glass" href={mapsLink("temple")} target="_blank" rel="noopener noreferrer">
            <Icon name="pin" /> Get Directions
          </a>
        </div>
      </div>

      <a className="hero__cue" href="#invitation" aria-label="Scroll to invitation"><i /></a>
    </section>
  );
}
