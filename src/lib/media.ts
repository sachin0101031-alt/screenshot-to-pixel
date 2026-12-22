export const heroImageUrl: string = "/media/house-day.webp";
/** Optional silent looping clip for the homepage hero. Empty means photo only. */
export const heroVideoUrl: string = "";

export const portrait = {
  src: "/media/chiara-portrait.jpg",
  alt: "Chiara Da Silva, smiling, in a black top against a white wall",
} as const;

export const pageImages = {
  market: {
    src: "/media/house-dusk.webp",
    alt: "A limestone home in the evening with its windows lit",
  },
  homes: {
    src: "/media/home-b-exterior.webp",
    alt: "A brick home with a gable, a columned porch and autumn trees",
  },
  neighborhoods: {
    src: "/media/stone-entry.jpg",
    alt: "The arched stone entry of a family home",
  },
  consultation: {
    src: "/media/reading-corner.jpg",
    alt: "A quiet corner set up for a conversation",
  },
} as const;
