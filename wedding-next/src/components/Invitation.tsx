import { wedding } from "@/content/wedding";
import { ArchPanel, Divider, Lotus } from "./Ornaments";
import { Reveal } from "./Reveal";

export function Invitation() {
  const { salutation, before, after, closing } = wedding.invitation;
  const { groom, bride } = wedding.couple;
  return (
    <section className="section section--paper" id="invitation">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">The Invitation</p>
          <h2 className="section-title">With Joy in Our Hearts</h2>
          <Divider />
        </Reveal>

        <Reveal className="letter" y={40}>
          <ArchPanel className="letter__shape" />
          <div className="letter__body">
            <Lotus className="letter__lotus" />
            <p className="letter__salutation">{salutation}</p>
            <p className="letter__verse">
              {before.map((l) => <span key={l}>{l}</span>)}
            </p>
            <p className="letter__bride">{bride.title}</p>
            <p className="letter__verse">
              {after.map((l) => <span key={l}>{l}</span>)}
            </p>
            <p className="letter__closing">{closing}</p>
            <div className="letter__sign">
              <span className="script gold-text">{groom.name}</span>
              <span className="letter__place">{groom.place}</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
