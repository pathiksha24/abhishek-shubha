import { wedding } from "@/content/wedding";
import { Envelope } from "@/components/Envelope";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Invitation } from "@/components/Invitation";
import { Ceremonies } from "@/components/Ceremonies";
import { Venues } from "@/components/Venues";
import { Family } from "@/components/Family";
import { Closing } from "@/components/Closing";
import { MusicPlayer } from "@/components/MusicPlayer";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: "Wedding of Abhishek & Shubha",
  startDate: wedding.muhurtha,
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  location: {
    "@type": "Place",
    name: `${wedding.venues.temple.name}, ${wedding.venues.temple.area}`,
    address: { "@type": "PostalAddress", addressLocality: "Kakyapadavu", addressRegion: "Karnataka", addressCountry: "IN" },
  },
  image: `${wedding.siteUrl}/og-invite.jpg`,
  description: "Dhaara Muhurtha at 8:00 AM. Reception feast on 27 December 2026 at 12:00 noon, Suvarna Sabhabhavana, Kakyapadavu.",
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Envelope />
      <Nav />
      <MusicPlayer />
      <main>
        <Hero />
        <Invitation />
        <Ceremonies />
        <Venues />
        <Family />
        <Closing />
      </main>
      <footer className="footer">
        <p className="script">{wedding.couple.groom.name} <em className="amp">&amp;</em> {wedding.couple.bride.name}</p>
        <p>23 · 12 · 2026 · Kakyapadavu</p>
      </footer>
    </>
  );
}
