import heroPortrait from "@/assets/hero-interior.webp.asset.json";
import aboutPortrait from "@/assets/about-interior.webp.asset.json";
import buyImage from "@/assets/buy-hallway.webp.asset.json";
import sellImage from "@/assets/sell-lounge.webp.asset.json";
import houseDay from "@/assets/house-day.webp.asset.json";
import houseDusk from "@/assets/house-dusk.webp.asset.json";
import homeBStreet from "@/assets/home-b-street.webp.asset.json";
import homeAExterior from "@/assets/home-a-exterior.webp.asset.json";
import homeAKitchen from "@/assets/home-a-kitchen.webp.asset.json";
import homeALiving from "@/assets/home-a-living.webp.asset.json";
import homeBExterior from "@/assets/home-b-exterior.webp.asset.json";
import homeBDining from "@/assets/home-b-dining.webp.asset.json";
import homeBBedroom from "@/assets/home-b-bedroom.webp.asset.json";
import homeCExterior from "@/assets/home-c-exterior.webp.asset.json";
import homeCKitchen from "@/assets/home-c-kitchen.webp.asset.json";
import guideKeys from "@/assets/guide-keys.webp.asset.json";
import guidePapers from "@/assets/guide-papers.webp.asset.json";
import guideStyling from "@/assets/guide-styling.webp.asset.json";

export type SitePhoto = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** CSS object-position, used to keep the subject in frame when cropped. */
  position?: string;
};

export const agent = {
  name: "Chiara Da Silva",
  role: "Real Estate Agent",
  /** Shown in the header and footer. Replace with the registered brokerage name. */
  brokerage: "[BROKERAGE NAME], Brokerage",
  area: "Woodbridge, Ontario",
} as const;

export const contact = {
  direct: { label: "647-239-9147", href: "tel:+16472399147" },
  office: { label: "905-303-9222", href: "tel:+19053039222" },
  email: {
    label: "chiaradasilva.realtor@gmail.com",
    href: "mailto:chiaradasilva.realtor@gmail.com",
  },
  address: ["8787 Weston Road #21A", "Woodbridge, ON L4L 1A6"],
} as const;

export const navItems = [
  { label: "Buy", id: "buy" },
  { label: "Sell", id: "sell" },
  { label: "Homes", id: "homes" },
  { label: "About", id: "about" },
  { label: "Contact", id: "contact" },
] as const;

/*
 * Portrait slots. Both currently hold an interior photograph because the portrait
 * of Chiara has not been supplied yet. Swap these two entries (and set isPortrait
 * to true) once her photo is added; nothing else needs to change.
 */
export const portraits = {
  isPortrait: false,
  hero: {
    src: heroPortrait.url,
    alt: "A bright, calm living space with a linen armchair beside a tall window",
    width: 1152,
    height: 1440,
    position: "50% 50%",
  } satisfies SitePhoto,
  about: {
    src: aboutPortrait.url,
    alt: "A quiet study corner with an oak desk and a window onto maple trees",
    width: 1152,
    height: 1440,
    position: "50% 50%",
  } satisfies SitePhoto,
};

export const services = [
  {
    id: "buy",
    title: "Buy",
    text: "A clear search, honest advice and support from first viewing to final signature.",
    link: "Start your search",
    intent: "buy" as const,
    photo: {
      src: buyImage.url,
      alt: "An open oak front door looking down a sunlit hallway into the living room",
      width: 1536,
      height: 1024,
    } satisfies SitePhoto,
  },
  {
    id: "sell",
    title: "Sell",
    text: "Thoughtful preparation, beautiful presentation and a strategy built around your home.",
    link: "Plan your sale",
    intent: "sell" as const,
    photo: {
      src: sellImage.url,
      alt: "A styled living room with cream sofas, a lit fireplace and tall evening windows",
      width: 1536,
      height: 1024,
    } satisfies SitePhoto,
  },
];

export type Home = {
  id: string;
  name: string;
  area: string;
  beds: number;
  baths: number;
  description: string;
  photos: SitePhoto[];
};

export const homes: Home[] = [
  {
    id: "stone-family-home",
    name: "Stone-fronted family home",
    area: "Kleinburg",
    beds: 5,
    baths: 4,
    description:
      "A detached home with a limestone and brick front, tall windows and a double-height family room that opens to the garden. The kitchen sits at the centre of the main floor, with light oak underfoot throughout.",
    photos: [
      {
        src: homeAExterior.url,
        alt: "Limestone and brick detached home with tall black-framed windows at dusk",
        width: 1536,
        height: 1024,
      },
      {
        src: homeAKitchen.url,
        alt: "Neutral kitchen with a quartz island, oak stools and a garden window",
        width: 1536,
        height: 1024,
      },
      {
        src: homeALiving.url,
        alt: "Double-height family room with floor-to-ceiling windows and a stone fireplace",
        width: 1536,
        height: 1024,
      },
    ],
  },
  {
    id: "brick-two-storey",
    name: "Classic brick two-storey",
    area: "Woodbridge",
    beds: 4,
    baths: 3,
    description:
      "A traditional brick home on a tree-lined street, with a covered front porch, a formal dining room and a bay window that fills the main floor with morning light.",
    photos: [
      {
        src: homeBExterior.url,
        alt: "Two-storey brick family home with a covered porch and a maple tree in front",
        width: 1152,
        height: 1440,
      },
      {
        src: homeBStreet.url,
        alt: "Brick home with a covered porch and planted front garden seen from the street",
        width: 1536,
        height: 1024,
      },
      {
        src: homeBDining.url,
        alt: "Dining room with an oak table, linen chairs and a bay window",
        width: 1536,
        height: 1024,
      },
      {
        src: homeBBedroom.url,
        alt: "Primary bedroom with an oak bed, cream linen and soft morning light",
        width: 1536,
        height: 1024,
      },
    ],
  },
  {
    id: "contemporary-townhome",
    name: "Contemporary townhome",
    area: "Vellore Village",
    beds: 3,
    baths: 3,
    description:
      "A light-filled townhome in buff brick with an open main floor, a compact, well-planned kitchen and a small stone terrace at the front door.",
    photos: [
      {
        src: homeCExterior.url,
        alt: "Contemporary buff brick townhome with large windows and a planted terrace",
        width: 1536,
        height: 1024,
      },
      {
        src: homeCKitchen.url,
        alt: "Open kitchen and dining area with taupe cabinets and a round oak table",
        width: 1536,
        height: 1024,
      },
    ],
  },
];

/* One home, photographed twice from the same spot, for the comparison slider. */
export const dayDusk = {
  day: {
    src: houseDay.url,
    alt: "A limestone and brick home in daylight",
    width: 1792,
    height: 1008,
  } satisfies SitePhoto,
  dusk: {
    src: houseDusk.url,
    alt: "The same home at dusk with its windows lit",
    width: 1792,
    height: 1008,
  } satisfies SitePhoto,
};

export const processSteps = [
  { title: "Conversation", text: "We talk about your plans, timing and priorities." },
  { title: "Strategy", text: "You get a clear plan shaped around your goals." },
  {
    title: "Search or launch",
    text: "We view the right homes, or present yours at its best.",
  },
  {
    title: "Closing",
    text: "You are supported through every detail until the keys change hands.",
  },
];

export const guides = [
  {
    title: "First-time buyer's guide",
    topic: "Buying",
    photo: {
      src: guideKeys.url,
      alt: "A set of brass house keys on an oak console table",
      width: 1024,
      height: 1024,
    } satisfies SitePhoto,
  },
  {
    title: "Understanding closing costs in Ontario",
    topic: "Costs",
    photo: {
      src: guidePapers.url,
      alt: "A stack of papers, a fountain pen and reading glasses on an oak desk",
      width: 1024,
      height: 1024,
    } satisfies SitePhoto,
  },
  {
    title: "Preparing your home for sale",
    topic: "Selling",
    photo: {
      src: guideStyling.url,
      alt: "A neatly styled sofa corner with a folded throw and a vase of branches",
      width: 1024,
      height: 1024,
    } satisfies SitePhoto,
  },
];

/* Placeholders only. Real client stories replace these; never invent reviews. */
export const stories: { quote: string; name: string }[] = [
  { quote: "Your client's story will appear here.", name: "Client name" },
];
