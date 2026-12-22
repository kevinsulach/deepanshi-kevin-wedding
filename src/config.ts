/* =====================================================================
   ⭐  EDIT THIS FILE — everything about the wedding lives here.
   Change names, dates, venue, text and links below.
   ===================================================================== */

/* ----------------------------- couple ----------------------------- */

const HOME_ADDRESS =
  "House No. 17A, Ground Floor, Pocket E, Block F, Sector 27, Noida, Uttar Pradesh 201301";
const HOME_MAP_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(HOME_ADDRESS)}`;
const BALI_NAGAR_GURUDWARA_MAP_URL = "https://share.google/ahdyphT5HZJo3eo93";
const BALI_NAGAR_GURUDWARA_ADDRESS =
  "8 Najafgarh Road, Old Market, Block F, Bali Nagar, New Delhi, Delhi 110015";
const VENUE_MAP_URL = "https://maps.app.goo.gl/V2hjGqtgiF5oF9TY6";

export type EventStop = {
  name: string;
  address: string;
  mapUrl: string;
};

export type WeddingEvent = {
  id: string;
  name: string;
  subtitle: string;
  dateISO: string;
  time: string;
  schedule: string[];
  venue: string;
  mapUrl: string;
  stops?: EventStop[];
};

export const WEDDING = {
  groom: "Kevin",
  bride: "Deepanshi",
  initials: "KD",

  /* ⭐ WEDDING DATE & TIME
     Edit to the final ceremony date — format "YYYY-MM-DDTHH:MM:SS"
     (24-hour clock, guests' local time). This drives the countdown,
     the hero, the scratch card and "Add to Calendar". */
  dateISO: "2027-01-22T09:30:00",
  dateTentative: false,

  /* ⭐ VENUE */
  venue: "Majestic Crown Banquet",
  city: "New Delhi",
  address: "24, Najafgarh Rd, Block C, Najafgarh Road Industrial Area, New Delhi, Delhi 110015, India",
  mapUrl: VENUE_MAP_URL,

  /* ⭐ BACKGROUND MUSIC — YES, you can change it!
     Option 1 (default): leave as null to use the built-in soft
       instrumental (plays instantly, no file needed).
     Option 2 (your own song):
       1. Drop your mp3 into `public/music/` (e.g. `public/music/wedding.mp3`)
       2. Set the line below to: musicUrl: "./music/wedding.mp3"
       (Keep the ./ at the start — it makes the song work on GitHub Pages.) */
  musicUrl: "./music/wedding.mp3" as string | null,

  /* --------------------------- copy --------------------------- */

  tagline: "Together with their families",
  invitationHeading: "An Invitation",
  invitationMessage: [
    "From the first hello to this forever, every moment with you has felt like home. As we take this step — to stand as one, with our families beside us — our hearts are fullest when you are there.",
    "Your blessings are the only luxury we seek, your presence the only gift we hope for. Join us as we commit to an ever lasting companionship, and let the evening unfold in gold, music and memory.",
  ],
  loveStory:
    "It began with a message that never stopped replying. Two worlds, one playlist, a thousand late-night calls — and a love that grew quieter, deeper and braver with every passing day. Now, with the blessings of both families, they are ready to make it forever.",

  /* --------------------------- people --------------------------- */

  story: {
    him: {
      name: "Kevin",
      title: "The Groom",
      blurb:
        "Plans trips like missions and remembers every song you have ever loved. Engineer by profession, one-pan chef by passion, heart fully Deepanshi's.",
      parents: "S/O Mrs Kamaljeet Kaur & Mr Ajaypal Singh",
    },
    her: {
      name: "Deepanshi",
      title: "The Bride",
      blurb:
        "Packs for every trip like a pro and turns ordinary days into adventures. Creative mind by profession, certified foodie by passion, heart fully Kevin’s.",
      parents: "D/O Mrs Anita Thakur & Mr Ajay Thakur",
      grandparents: "G/O Lt. Mrs Santoshi Devi & Mr Vasudev Thakur",
    },
  },

  /* ------------------------- events ------------------------- */

  /* Fill dateISO/time for each event once confirmed. Null shows an elegant
     "To Be Announced" chip and hides the calendar button automatically. */
  events: [
    {
      id: "kirtan",
      name: "Kirtan",
      subtitle: "Kirtan at Deepanshi's home · 10:00 AM onwards",
      dateISO: "2027-01-17T10:00:00",
      time: "10:00 AM",
      schedule: [
        "Kirtan 10:00 AM onwards",
      ],
      venue: `Deepanshi's home · ${HOME_ADDRESS}`,
      mapUrl: HOME_MAP_URL,
    },
    {
      id: "mehndi",
      name: "Mehndi & Sangeet Night",
      subtitle: "Mehndi & Sangeet 4:00 PM · followed by dinner",
      dateISO: "2027-01-20T16:00:00",
      time: "4:00 PM",
      schedule: [
        "Mehndi & Sangeet Night 4:00 PM",
        "Followed by dinner",
      ],
      venue: `Deepanshi's home · ${HOME_ADDRESS}`,
      mapUrl: HOME_MAP_URL,
    },
    {
      id: "haldi",
      name: "Haldi Ceremony",
      subtitle: "Haldi ceremony at Deepanshi's home · 11:00 AM onwards",
      dateISO: "2027-01-21T11:00:00",
      time: "11:00 AM",
      schedule: [
        "Haldi 11:00 AM onwards",
      ],
      venue: `Deepanshi's home · ${HOME_ADDRESS}`,
      mapUrl: HOME_MAP_URL,
    },
    {
      id: "chooda",
      name: "Chooda Ceremony",
      subtitle: "Chooda ceremony at Deepanshi's home · 6:00 PM onwards",
      dateISO: "2027-01-21T18:00:00",
      time: "6:00 PM",
      schedule: [
        "Chooda 6:00 PM onwards",
      ],
      venue: `Deepanshi's home · ${HOME_ADDRESS}`,
      mapUrl: HOME_MAP_URL,
    },
    {
      id: "wedding",
      name: "The Wedding",
      subtitle: "9:30 AM Laavan Phere at Bali Nagar Gurudwara · 12:00 PM Marriage ceremony at Majestic Crown · 5:00 PM Doli / Vidai",
      dateISO: "2027-01-22T09:30:00",
      time: "9:30 AM",
      schedule: [
        "Laavan Phere at Bali Nagar Gurudwara 9:30 AM",
        "Marriage ceremony at Majestic Crown 12:00 PM",
        "Doli / Vidai 5:00 PM",
      ],
      venue:
        "Majestic Crown Banquet, 24, Najafgarh Rd, Block C, Najafgarh Road Industrial Area, New Delhi, Delhi 110015, India",
      mapUrl: VENUE_MAP_URL,
      stops: [
        {
          name: "Bali Nagar Gurudwara",
          address: BALI_NAGAR_GURUDWARA_ADDRESS,
          mapUrl: BALI_NAGAR_GURUDWARA_MAP_URL,
        },
      ],
    },
  ] satisfies WeddingEvent[],

  /* --------------------------- venue --------------------------- */

  venueBlurb:
    "A regal address in the heart of Delhi — crystal chandeliers, emerald drapery and ballroom floors made for dancing until the night gives in.",
  venueTips: [
    {
      title: "Getting There",
      text: "Majestic Crown is well connected by metro and road. Cabs and app rides reach the doorstep — arrive 30 minutes early for the grandeur.",
    },
    {
      title: "Stay Close",
      text: "A curated list of partner hotels around Delhi will be shared with confirmed guests — several steps or a short drive from the venue.",
    },
    {
      title: "Plan Together",
      text: "Traveling from far away? Reach out to the family group and coordinate cabs and rooms — no guest should celebrate alone.",
    },
  ],

  /* ------------------------- dress code ------------------------- */

  dressCode: {
    title: "Royal Elegance",
    note: "An opulent palette inspired by the venue — jewel tones, fine silks and a touch of gold. Traditional and black-tie are both welcome.",
    swatches: [
      { name: "Royal Emerald", hex: "#1B3B2B" },
      { name: "Deep Burgundy", hex: "#4A0E17" },
      { name: "Champagne", hex: "#D4AF37" },
      { name: "Warm Ivory", hex: "#FAF6F0" },
      { name: "Midnight", hex: "#131A24" },
      { name: "Dusty Rose", hex: "#C98A8A" },
    ],
  },

  /* --------------------------- rsvp --------------------------- */

  /* Optional: to receive RSVPs, create a free form at formspree.io,
     paste its endpoint below (e.g. "https://formspree.io/f/xxxx") and
     the form will submit there. Leave null for on-screen
     confirmation only. */
  /* Optional: to receive RSVPs in Google Sheets, deploy the Google Apps Script
     from GOOGLE_SHEETS_SETUP.md as a Web App and paste its URL below. */
  googleSheetWebAppUrl:
    "https://script.google.com/macros/s/AKfycbwz6km0PTboHlYEAelHiEYYfsugE-g5jw-Vyx5kXbXeUEBl3asWuqdJILhUirnUbJXb/exec" as string | null,
  rsvpFormEndpoint: null as string | null,
};

/* --------------------------- helpers --------------------------- */

export function formatDate(iso: string | null): string | null {
  if (!iso) return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function formatTime(iso: string | null): string | null {
  if (!iso) return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
}
