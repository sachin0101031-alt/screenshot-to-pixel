/**
 * SAMPLE LISTINGS
 * ---------------------------------------------------------------------------
 * Every home below is illustrative. Nothing here is a real property, price or
 * address. To go live, replace `getListings` / `getListing` with calls to an
 * MLS / IDX feed that returns the same `Listing` shape — no page or component
 * needs to change.
 */
import { homeImages } from "./images";

export const PROPERTY_TYPES = ["Detached", "Semi-detached", "Townhome", "Condo"] as const;
export type PropertyType = (typeof PROPERTY_TYPES)[number];

export interface ListingPhoto {
  src: string;
  alt: string;
  room: string;
}

export interface Listing {
  id: string;
  /** Short descriptive name. Sample listings never carry a street address. */
  title: string;
  areaSlug: string;
  areaName: string;
  price: number;
  beds: number;
  baths: number;
  sqft: number;
  type: PropertyType;
  yearBuilt: number;
  lot: string;
  parking: string;
  photos: ListingPhoto[];
  description: string;
  features: string[];
  /** Position on the illustrative map, as a percentage of its width / height. */
  map: { x: number; y: number };
  featured: boolean;
}

const listings: Listing[] = [
  {
    id: "stone-family-home",
    title: "Stone-fronted family home",
    areaSlug: "kleinburg",
    areaName: "Kleinburg",
    price: 1949000,
    beds: 5,
    baths: 4,
    sqft: 4100,
    type: "Detached",
    yearBuilt: 2016,
    lot: "60 × 120 ft",
    parking: "Double garage",
    photos: [
      { src: homeImages.stoneDay, alt: "Stone and brick home with an arched entry and a double garage", room: "Outside" },
      { src: homeImages.stoneEvening, alt: "The same stone home in the evening", room: "Evening" },
      { src: homeImages.stoneLiving, alt: "Double-height family room with a fireplace", room: "Living room" },
      { src: homeImages.stoneKitchen, alt: "Kitchen with a stone island and a garden window", room: "Kitchen" },
    ],
    description:
      "A broad stone and brick front, tall black windows and a double-height family room, with space to spread out over two floors.",
    features: ["Arched entry", "Double-height family room", "Stone island", "Double garage"],
    map: { x: 24, y: 20 },
    featured: true,
  },
  {
    id: "brick-two-storey",
    title: "Classic brick two-storey",
    areaSlug: "woodbridge",
    areaName: "Woodbridge",
    price: 1249000,
    beds: 4,
    baths: 3,
    sqft: 2600,
    type: "Detached",
    yearBuilt: 1998,
    lot: "40 × 115 ft",
    parking: "Private drive, 2 cars",
    photos: [
      { src: homeImages.brickFront, alt: "Red brick two-storey with a covered porch and bay window", room: "Outside" },
      { src: homeImages.brickDining, alt: "Dining room with an oak table in a bay window", room: "Dining room" },
      { src: homeImages.brickBedroom, alt: "Bedroom with an oak bed and a large window", room: "Bedroom" },
    ],
    description:
      "Red brick, a covered front porch and a bay window on a leafy street.",
    features: ["Covered porch", "Bay window", "Brick chimney", "Finished basement"],
    map: { x: 33, y: 62 },
    featured: true,
  },
  {
    id: "contemporary-townhome",
    title: "Contemporary townhome",
    areaSlug: "vellore-village",
    areaName: "Vellore Village",
    price: 999000,
    beds: 3,
    baths: 3,
    sqft: 1950,
    type: "Townhome",
    yearBuilt: 2020,
    lot: "20 × 90 ft",
    parking: "Rear garage, 1 car",
    photos: [
      { src: homeImages.townFront, alt: "Buff brick townhomes with tall windows and front planting", room: "Outside" },
      { src: homeImages.townKitchen, alt: "Open kitchen and dining area with a round table", room: "Kitchen" },
    ],
    description:
      "A three-storey buff brick townhome with oversized windows and an open kitchen.",
    features: ["Tall windows", "Open kitchen", "Entry canopy", "Office space"],
    map: { x: 68, y: 36 },
    featured: true,
  },
  {
    id: "gabled-brick-home",
    title: "Gabled brick home with columns",
    areaSlug: "woodbridge",
    areaName: "Woodbridge",
    price: 1429000,
    beds: 4,
    baths: 4,
    sqft: 2900,
    type: "Detached",
    yearBuilt: 2009,
    lot: "38 × 110 ft",
    parking: "Private drive, 2 cars",
    photos: [
      { src: homeImages.gableFront, alt: "Red brick home with a gable, columned porch and autumn trees", room: "Outside" },
    ],
    description:
      "A tall gable, stone window surrounds and a columned porch behind clipped hedges.",
    features: ["Columned porch", "Stone surrounds", "Front garden", "Home office"],
    map: { x: 46, y: 74 },
    featured: false,
  },
  {
    id: "limestone-residence",
    title: "Limestone and brick residence",
    areaSlug: "kleinburg",
    areaName: "Kleinburg",
    price: 2650000,
    beds: 5,
    baths: 5,
    sqft: 4800,
    type: "Detached",
    yearBuilt: 2021,
    lot: "70 × 130 ft",
    parking: "Triple garage",
    photos: [
      { src: homeImages.limestoneDay, alt: "Limestone and brick home with a dark metal roof and young maples", room: "Outside" },
      { src: homeImages.limestoneDusk, alt: "The same limestone home in the evening with its windows lit", room: "Evening" },
    ],
    description:
      "A symmetrical limestone centre, a dark metal roof and tall windows on both floors.",
    features: ["Metal roof", "Tall entry", "Black-framed windows", "Triple garage"],
    map: { x: 40, y: 30 },
    featured: true,
  },
];

/** Swap this for a live feed later. */
export function getListings(): Listing[] {
  return listings;
}

export function getListing(id: string): Listing | undefined {
  return listings.find((listing) => listing.id === id);
}

export function getFeaturedListings(): Listing[] {
  return listings.filter((listing) => listing.featured);
}

export function getListingsByArea(areaSlug: string): Listing[] {
  return listings.filter((listing) => listing.areaSlug === areaSlug);
}
