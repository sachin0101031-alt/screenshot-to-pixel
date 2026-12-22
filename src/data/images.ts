/** Pictures live in public/media so the site works on any host. */
const media = (file: string) => `/media/${file}`;

export const homeImages = {
  stoneDay: media("stone-home-day.jpg"),
  stoneEvening: media("stone-home-evening.jpg"),
  stoneLiving: media("home-a-living.webp"),
  stoneKitchen: media("home-a-kitchen.webp"),
  brickFront: media("home-b-street.webp"),
  brickDining: media("home-b-dining.webp"),
  brickBedroom: media("home-b-bedroom.webp"),
  townFront: media("home-c-exterior.webp"),
  townKitchen: media("home-c-kitchen.webp"),
  gableFront: media("home-b-exterior.webp"),
  limestoneDay: media("house-day.webp"),
  limestoneDusk: media("house-dusk.webp"),
} as const;

export const areaImages = {
  woodbridge: media("home-b-street.webp"),
  kleinburg: media("home-a-exterior.webp"),
  vellore: media("home-c-exterior.webp"),
} as const;
