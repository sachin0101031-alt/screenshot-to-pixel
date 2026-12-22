/**
 * Neighborhood guide copy. Draft descriptions of places and amenities only —
 * review each line with Chiara before launch.
 */
import { areaImages } from "./images";

export type GuideTopic = "Parks" | "Cafes" | "Commute" | "Amenities";

export interface Neighborhood {
  slug: string;
  name: string;
  /** One short line for tiles */
  line: string;
  image: string;
  imageAlt: string;
  overview: string[];
  guide: Record<GuideTopic, { title: string; text: string }>;
  highlights: string[];
  map: { x: number; y: number };
}

export const GUIDE_TOPICS: GuideTopic[] = ["Parks", "Cafes", "Commute", "Amenities"];

export const neighborhoods: Neighborhood[] = [
  {
    slug: "woodbridge",
    name: "Woodbridge",
    line: "Established streets along the Humber.",
    image: areaImages.woodbridge,
    imageAlt: "A red brick two-storey home with a covered porch",
    overview: [
      "Woodbridge is one of the long-established communities of Vaughan, with mature streets, a historic main strip along Woodbridge Avenue and the Humber River running through it.",
      "Homes range from older detached houses on deep lots to newer townhomes and condos near the core.",
    ],
    guide: {
      Parks: {
        title: "River valley trails",
        text: "Boyd Conservation Park and the Humber River valley offer wooded trails and picnic areas close to home.",
      },
      Cafes: {
        title: "Market Lane and the Avenue",
        text: "Bakeries, coffee bars and Italian restaurants gather around Market Lane and Woodbridge Avenue.",
      },
      Commute: {
        title: "Highway access",
        text: "Highways 7, 407, 427 and 400 are all within reach. Allow extra time at peak hours.",
      },
      Amenities: {
        title: "Everyday needs nearby",
        text: "Grocery stores, schools, community centres and medical offices are spread through the area.",
      },
    },
    highlights: ["Mature streets", "Humber River trails", "Market Lane", "Highway access"],
    map: { x: 38, y: 66 },
  },
  {
    slug: "kleinburg",
    name: "Kleinburg",
    line: "A village main street among ravines.",
    image: areaImages.kleinburg,
    imageAlt: "A large stone and brick family home",
    overview: [
      "Kleinburg is a village in the north-west of Vaughan, with a walkable main street along Islington Avenue and wooded ravines around it.",
      "Larger detached homes are common, both around the village core and in newer neighbourhoods beside it.",
    ],
    guide: {
      Parks: {
        title: "Ravines and conservation land",
        text: "Trails through the Humber valley and the Kortright Centre for Conservation are close by.",
      },
      Cafes: {
        title: "The village strip",
        text: "Independent cafes, restaurants and small shops line Islington Avenue.",
      },
      Commute: {
        title: "Northwest of the city",
        text: "Highway 427 and Highway 27 connect the village south toward Toronto and the airport.",
      },
      Amenities: {
        title: "Art and village life",
        text: "The McMichael Canadian Art Collection sits beside the village, which also hosts seasonal events.",
      },
    },
    highlights: ["Village main street", "McMichael gallery", "Ravine trails", "Larger homes"],
    map: { x: 30, y: 24 },
  },
  {
    slug: "vellore-village",
    name: "Vellore Village",
    line: "Newer homes, close to everything.",
    image: areaImages.vellore,
    imageAlt: "A row of buff brick townhomes with tall windows",
    overview: [
      "Vellore Village is a newer part of Vaughan around Major Mackenzie Drive and Weston Road, with detached homes, semis and townhomes.",
      "Schools, parks and shopping plazas were planned alongside the housing, so many errands are a short drive.",
    ],
    guide: {
      Parks: {
        title: "Neighbourhood parks",
        text: "Local parks, playgrounds and walking paths are spread between the residential streets.",
      },
      Cafes: {
        title: "Plaza favourites",
        text: "Coffee shops and family restaurants are found in the plazas along the main roads.",
      },
      Commute: {
        title: "Beside Highway 400",
        text: "Highway 400 is close, and Vaughan Metropolitan Centre station connects to the subway.",
      },
      Amenities: {
        title: "Big destinations nearby",
        text: "Cortellucci Vaughan Hospital, Vaughan Mills and Canada's Wonderland are all close by.",
      },
    },
    highlights: ["Newer homes", "Townhomes and semis", "Near Highway 400", "Shopping close by"],
    map: { x: 66, y: 40 },
  },
];

export function getNeighborhood(slug: string): Neighborhood | undefined {
  return neighborhoods.find((n) => n.slug === slug);
}
