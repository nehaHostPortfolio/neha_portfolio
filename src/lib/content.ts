// Shared content for Neha Padwal / Livingmiedream.
// Photos load from /public/images (run `node scripts/download-images.mjs` once).
// Until then each photo falls back to its copy on Base44.
export const IMG = "https://media.base44.com/images/public/6aaff817ba6a6cc6ac7b5c2a/";
export const WA = "919796438685";
export const PHONE = "+91 97964 38685";
export const EMAIL = "nehapadwalmedia@gmail.com";
export const INSTAGRAM = "https://www.instagram.com/livingmiedream";
export const YOUTUBE = "https://youtube.com/@nehaapadwall0611";

export const remotePhotos = {
  hero: IMG + "0dff52d23_hero-host-stage.jpg",
  stage: IMG + "8dfd24ca6_IMG_7831.JPG",
  retirement: IMG + "e8fce2950_IMG_7838.JPG",
  mehendi: IMG + "1efaef966b204168459b9e222a727b4b_IMG_0505.JPG",
  haldi: IMG + "90d093e7c3221f59bc8475e4bf80a696_IMG_0597.JPG",
  birthday: IMG + "229d067ad_IMG_8162.JPG",
  picnic:
    "https://base44.app/api/apps/6aaff817ba6a6cc6ac7b5c2a/files/mp/public/6aaff817ba6a6cc6ac7b5c2a/8f3729ef6_picnic-cover.jpg",
};
type PhotoKey = keyof typeof remotePhotos;
export const photos = Object.fromEntries(
  Object.keys(remotePhotos).map((k) => [k, `${import.meta.env.BASE_URL}images/${k}.jpg`]),
) as Record<PhotoKey, string>;
/** local path -> Base44 URL, used as a fallback when the local file is missing */
export const remote: Record<string, string> = Object.fromEntries(
  Object.entries(remotePhotos).map(([k, v]) => [`${import.meta.env.BASE_URL}images/${k}.jpg`, v]),
);

export type Service = { title: string; text: string; lead?: boolean };
export const services: Service[] = [
  {
    title: "Wedding Hosting",
    text: "Hosting that keeps every guest part of the moment, from the varmala to the last dance.",
    lead: true,
  },
  {
    title: "Event Entertainment",
    text: "Interactive games and entertainment shaped around your guests.",
  },
  { title: "Wedding Experiences", text: "Custom concepts and interactions designed for weddings." },
  { title: "Corporate Events", text: "Hosting for launches, conferences and parties." },
  { title: "Event Marketing", text: "Creative promotion before, during and after the event." },
  { title: "Custom Events", text: "Outside the standard packages? Tell me what you need." },
];

export type Story = { slug: string; tag: string; title: string; place?: string; img: string };
export const stories: Story[] = [
  { slug: "mehendi", tag: "Mehendi Ceremony", title: "Pratibha's Mehendi", img: photos.mehendi },
  { slug: "haldi", tag: "Haldi Affair", title: "AP's Haldi", img: photos.haldi },
  {
    slug: "retirement",
    tag: "Retirement Event",
    title: "The Fading Era",
    place: "Vijaypur, Jammu",
    img: photos.retirement,
  },
  {
    slug: "birthday",
    tag: "Birthday Bash",
    title: "1st Birthday",
    place: "Villagio, Jammu",
    img: photos.birthday,
  },
  {
    slug: "picnic",
    tag: "Picnic",
    title: "MV International School",
    place: "Ramada, Jammu",
    img: photos.picnic,
  },
];

export const quotes = [
  {
    text: "You brought such a warm, engaging energy to the room. Keeping everyone involved, especially with how enthusiastically all the games went, is a true skill, and you managed it effortlessly.",
    name: "Utkarsh Lather",
    event: "Retirement party",
  },
  {
    text: "It was an amazing event. Neha, thank you so much for everything, you made our day.",
    name: "Babita Choudhary",
    event: "Celebration",
  },
];

export const steps = [
  { title: "Say hello", text: "Send your date, city and a line about the occasion on WhatsApp." },
  {
    title: "Quick call",
    text: "We talk through the guests, the mood and every function you're planning.",
  },
  {
    title: "Plan the flow",
    text: "Games, cues, entries and announcements, scripted around your family.",
  },
  { title: "Show day", text: "Neha runs the stage so you can stay in the moment." },
];

export const faqs = [
  {
    q: "Do you travel outside Jammu?",
    a: "Yes. Share the city and dates and Neha will confirm availability and travel.",
  },
  {
    q: "Which functions can you host?",
    a: "Mehendi, haldi, sangeet, varmala, reception, engagements, birthdays and corporate events.",
  },
  {
    q: "Do you plan games for the guests?",
    a: "Every event gets interactive games and moments planned around the family and the crowd.",
  },
  {
    q: "How early should we book?",
    a: "Wedding season fills fast, so reach out as soon as your dates are fixed.",
  },
];

export const occasions = [
  "Mehendi",
  "Haldi",
  "Sangeet",
  "Varmala",
  "Reception",
  "Engagement",
  "Birthdays",
  "Corporate",
];

export const waLink = (msg = "Hi Neha! I'd like to check your availability.") =>
  `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;

/** Instagram numbers shown on the site. Add reach once Neha shares it from Instagram Insights. */
export const insta = {
  handle: "@livingmiedream",
  url: INSTAGRAM,
  followers: 11500,
  // reach: { value: 0, label: "accounts reached, last 30 days" },
};

/**
 * What opens when a service card is clicked. `functions` are the parts of that service;
 * a function with `event` links to that event's video page.
 * The wording here is a first draft: confirm it with Neha.
 */
export type ServiceDetail = {
  intro: string;
  functions: { name: string; text: string; event?: string }[];
  includes: string[];
  events: string[];
};
export const serviceDetails: Record<string, ServiceDetail> = {
  "Wedding Hosting": {
    intro:
      "One familiar voice across every function, so the whole wedding feels connected and every guest feels part of it.",
    functions: [
      {
        name: "Mehendi",
        text: "Games, songs and the bride's-side vs groom's-side banter.",
        event: "mehendi",
      },
      {
        name: "Haldi",
        text: "High-energy mornings with family games and couple moments.",
        event: "haldi",
      },
      { name: "Sangeet", text: "Performances introduced and paced so the night never drops." },
      { name: "Varmala", text: "Building the moment so every guest is watching." },
      { name: "Reception", text: "Couple entry, toasts and the first dance, hosted with warmth." },
      { name: "Engagement", text: "Ring ceremony and family introductions that feel personal." },
    ],
    includes: [
      "Call with the family before the day",
      "Script, cue sheet and run-of-show",
      "Guest games planned around your family",
      "Coordination with your planner, DJ and photographer",
    ],
    events: ["mehendi", "haldi"],
  },
  "Event Entertainment": {
    intro: "Interactive games and moments that pull the crowd in, from kids to grandparents.",
    functions: [
      {
        name: "Birthdays",
        text: "Stage games and moments for milestone birthdays.",
        event: "birthday",
      },
      {
        name: "Retirements",
        text: "Warm, playful tributes for a lifetime of work.",
        event: "retirement",
      },
      {
        name: "School and family events",
        text: "Activities for big groups and all ages.",
        event: "picnic",
      },
    ],
    includes: [
      "Games matched to your guests",
      "Props and prizes planning",
      "Hosting from start to finish",
    ],
    events: ["birthday", "retirement", "picnic"],
  },
  "Wedding Experiences": {
    intro: "Custom concepts and interactions designed around the couple's story.",
    functions: [
      { name: "Couple entries", text: "Entries planned with music, lights and the crowd." },
      {
        name: "Family games",
        text: "Games that get both families laughing together.",
        event: "haldi",
      },
      {
        name: "Surprise moments",
        text: "Messages, performances and reveals for the couple.",
        event: "mehendi",
      },
    ],
    includes: [
      "Concept call with the couple",
      "Moments scripted into the run-of-show",
      "On-the-day coordination",
    ],
    events: ["mehendi", "haldi"],
  },
  "Corporate Events": {
    intro:
      "Polished, energetic hosting for launches, conferences, award nights and office parties.",
    functions: [
      { name: "Launches", text: "Stage hosting and product reveals." },
      { name: "Conferences", text: "Smooth transitions between speakers and sessions." },
      { name: "Office parties", text: "Games and engagement for teams of any size." },
    ],
    includes: ["Brand-friendly script", "Audience engagement", "Coordination with your event team"],
    events: [],
  },
  "Event Marketing": {
    intro: "Creative promotion before, during and after the event, on Instagram and beyond.",
    functions: [
      { name: "Before", text: "Teasers and invites that build excitement." },
      { name: "During", text: "Live stories and reels from the floor." },
      { name: "After", text: "Highlight reels guests will share." },
    ],
    includes: ["Content plan", "Reels and stories", "Posting support"],
    events: [],
  },
  "Custom Events": {
    intro: "Something outside the standard packages? Tell Neha what you're planning.",
    functions: [
      { name: "Retirements", text: "Tributes and games for a big send-off.", event: "retirement" },
      { name: "School events", text: "Picnics, annual days and fun fairs.", event: "picnic" },
      { name: "Anything else", text: "If there's a crowd and a moment, she can host it." },
    ],
    includes: ["A quick call to shape the idea", "A plan built for your guests"],
    events: ["retirement", "picnic"],
  },
};
