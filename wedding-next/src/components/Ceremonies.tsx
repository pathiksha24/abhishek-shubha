import { wedding } from "@/content/wedding";
import { calendarLink, dateParts, mapsLink } from "@/lib/links";
import { Divider, Icon } from "./Ornaments";
import { Reveal } from "./Reveal";

const ICON = { dibbana: "flag", muhurtha: "diya", reception: "leaf" } as const;

export function Ceremonies() {
  return (
    <section className="section section--blush" id="ceremonies">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">Save the Dates</p>
          <h2 className="section-title">Wedding Ceremonies</h2>
          <Divider />
        </Reveal>

        <ol className="timeline">
          {wedding.events.map((e, i) => {
            const d = dateParts(e.start);
            const venue = e.venue ? wedding.venues[e.venue] : null;
            return (
              <Reveal as="li" key={e.id} delay={i * 0.08} className={`timeline__item${e.featured ? " is-featured" : ""}`}>
                <span className="timeline__dot" aria-hidden="true" />
                <article className="event-card">
                  <div className="event-card__date">
                    <span className="event-card__day">{d.day}</span>
                    <span className="event-card__month">{d.month}</span>
                    <span className="event-card__year">{d.year}</span>
                  </div>
                  <div className="event-card__body">
                    <div className="event-card__top">
                      <Icon name={ICON[e.id as keyof typeof ICON] ?? "diya"} className="event-card__icon" />
                      <span className="event-card__time">{e.day} · {e.time}</span>
                    </div>
                    <h3 className="event-card__title">{e.title}</h3>
                    <p className="event-card__sub">{e.subtitle}</p>
                    {venue && (
                      <a className="event-card__venue" href={mapsLink(e.venue!)} target="_blank" rel="noopener noreferrer">
                        <Icon name="pin" /> {venue.name}, {venue.area}
                      </a>
                    )}
                    <a className="event-card__cal" href={calendarLink(e)} target="_blank" rel="noopener noreferrer">
                      <Icon name="calendar" /> Add to calendar
                    </a>
                  </div>
                  {e.featured && <span className="event-card__badge">Main Ceremony</span>}
                </article>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
