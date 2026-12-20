/* =========================================================
   ALL WEDDING DETAILS LIVE HERE – edit this one file.
   Optional details (marked "optional") are left out because the
   printed card does not include them. Add them here and they
   appear on the site automatically; leave them out and that
   part of the page is simply not shown.
   ========================================================= */

export type VenueId = "temple" | "hall";

type Parents = { father: string; mother: string };
type Person = {
  name: string;
  place?: string;     // optional home town
  parents?: Parents;  // optional, e.g. { father: "...", mother: "..." }
  photo?: string;     // optional, e.g. "/groom.jpg" placed in /public
};
type Venue = {
  label: string;
  name: string;
  area: string;
  address?: string;   // optional full address / PIN code
  mapsUrl: string;    // exact Google Maps share link; if empty, a search is used
  query: string;
};

export const wedding = {
  /** Your final website address (used for link previews and sharing). */
  siteUrl: "https://abhishek-shubha.netlify.app",

  couple: {
    groom: {
      name: "Abhishek",
      place: "Vidyapura, Tekkaru",
    } as Person,
    bride: {
      name: "Shubha",
      title: "Chi. Sow. Shubha",
    } as Person & { title: string },
  },

  /** Religious invocation from the top of the card */
  invocation: ["Sri Kuladevata Prasanna", "Sri Gopalakrishna Prasanna"],

  /** The invitation message (English translation of the card) */
  invitation: {
    salutation: "Dear Loved Ones,",
    before: [
      "With the blessings of our elders,",
      "lighting a lamp of joy for my beautiful life",
      "and my sweetest feelings, she comes",
      "as the light of my life –",
    ],
    after: [
      "At this nectar-filled, auspicious moment",
      "when I accept her as my life partner,",
      "we warmly invite you to grace the occasion",
      "and bless us with your good wishes.",
    ],
    closing: "Eagerly awaiting your presence,",
  },

  /** Countdown target: the Dhaara Muhurtha */
  muhurtha: "2026-12-23T08:00:00+05:30",

  events: [
    {
      id: "dibbana",
      title: "Dibbana",
      subtitle: "The wedding procession sets out",
      start: "2026-12-23T06:00:00+05:30",
      time: "6:00 AM",
      day: "Wednesday",
      venue: null as VenueId | null, // starting point not given on the card
      featured: false,
    },
    {
      id: "muhurtha",
      title: "Dhaara Muhurtha",
      subtitle: "The auspicious wedding moment",
      start: "2026-12-23T08:00:00+05:30",
      time: "8:00 AM",
      day: "Wednesday",
      venue: "temple" as VenueId | null,
      featured: true,
    },
    {
      id: "reception",
      title: "Reception Feast",
      subtitle: "Wedding lunch with family and friends",
      start: "2026-12-27T12:00:00+05:30",
      time: "12:00 Noon",
      day: "Sunday",
      venue: "hall" as VenueId | null,
      featured: false,
    },
  ],

  /** Length used for "Add to calendar" entries (not on the card – adjust freely) */
  calendarMinutes: 60,

  venues: {
    temple: {
      label: "Wedding Venue",
      name: "Sri Panchadurga Parameshwari Temple",
      area: "Kakyapadavu",
      mapsUrl: "",
      query: "Sri Panchadurga Parameshwari Temple, Kakyapadavu",
    } as Venue,
    hall: {
      label: "Reception Venue",
      name: "Suvarna Sabhabhavana",
      area: "Kakyapadavu",
      mapsUrl: "",
      query: "Suvarna Sabhabhavana, Kakyapadavu",
    } as Venue,
  },

  /** Background music. Audio file: public/music/abhishek-shubha.mp3
   *  (or change "src"). It starts softly when the guest opens the envelope. */
  music: {
    src: "/music/abhishek-shubha.mp3",
    title: "Shubha Mangalyam",
    volume: 0.45, // 0 to 1
  },

  blessing: "Your blessings are our only gift",

  shareText:
    "🙏 You're invited to the wedding of Abhishek & Shubha 🙏\n" +
    "Dhaara Muhurtha: Wednesday, 23 December 2026, 8:00 AM\n" +
    "Sri Panchadurga Parameshwari Temple, Kakyapadavu\n",
};

export type WeddingEvent = (typeof wedding.events)[number];
