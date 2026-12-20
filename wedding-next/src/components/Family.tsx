import { wedding } from "@/content/wedding";
import { Divider, Lotus, Mandala } from "./Ornaments";
import { AmpMedallion, ArchPortrait, Garland } from "./CoupleArt";
import { Reveal } from "./Reveal";

type CardProps = {
  id: string;
  role: string;
  name: string;
  honorific?: string;
  relation: string;
  place?: string;
  photo?: string;
  parents?: { father: string; mother: string };
};

/* Fixed positions so the server and browser render the same petals */
const PETALS = [
  { l: 6, d: 0, s: 14 }, { l: 18, d: 5, s: 17 }, { l: 31, d: 9, s: 13 }, { l: 44, d: 2, s: 16 },
  { l: 57, d: 11, s: 15 }, { l: 69, d: 6, s: 18 }, { l: 82, d: 1, s: 14 }, { l: 93, d: 8, s: 16 },
];

/** Shows only the details that are filled in (home town, parents and photo are optional). */
function CoupleCard({ p, delay }: { p: CardProps; delay: number }) {
  return (
    <Reveal className={`couple-card couple-card--${p.id}`} delay={delay}>
      <span className="couple-card__corner couple-card__corner--l" aria-hidden="true"><Lotus /></span>
      <span className="couple-card__corner couple-card__corner--r" aria-hidden="true"><Lotus /></span>

      <ArchPortrait id={p.id} initial={p.name[0]} photo={p.photo} alt={p.name} />

      <p className="couple-card__role"><span />{p.role}<span /></p>
      {p.honorific && <p className="couple-card__honorific">{p.honorific}</p>}
      <h3 className="couple-card__name script">{p.name}</h3>
      {p.place && <p className="couple-card__place">{p.place}</p>}
      {p.parents && (
        <p className="couple-card__parents">
          {p.relation}<br />
          Sri {p.parents.father}<br />
          &amp; Smt. {p.parents.mother}
        </p>
      )}
    </Reveal>
  );
}

export function Family() {
  const { groom, bride } = wedding.couple;
  const honorific = bride.title.replace(bride.name, "").trim() || undefined;

  return (
    <section className="section couple" id="family">
      <Garland className="couple__garland" />
      <div className="couple__bg" aria-hidden="true">
        <Mandala className="couple__mandala" />
        {PETALS.map((p, i) => (
          <i key={i} className="couple__petal" style={{ left: `${p.l}%`, animationDelay: `${p.d}s`, animationDuration: `${p.s}s` }} />
        ))}
      </div>

      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">Two Families, One Celebration</p>
          <h2 className="section-title">The Bride &amp; Groom</h2>
          <Divider />
        </Reveal>

        <div className="couple__grid">
          <CoupleCard delay={0} p={{ id: "groom", role: "The Groom", name: groom.name, relation: "Son of", place: groom.place, photo: groom.photo, parents: groom.parents }} />
          <Reveal className="couple__middle" delay={0.2}>
            <AmpMedallion />
          </Reveal>
          <CoupleCard delay={0.12} p={{ id: "bride", role: "The Bride", name: bride.name, honorific, relation: "Daughter of", place: bride.place, photo: bride.photo, parents: bride.parents }} />
        </div>
      </div>
    </section>
  );
}
