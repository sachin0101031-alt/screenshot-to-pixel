/**
 * Site-wide facts. Anything in [SQUARE BRACKETS] is a placeholder waiting for
 * the real detail from Chiara. Never replace one with an invented value.
 */
export const site = {
  /**
   * Keep false while listings and figures are samples: it asks search engines
   * not to index the site. Set true on launch day.
   */
  launched: false as boolean,
  agentName: "Chiara Da Silva",
  agentFirstName: "Chiara",
  tagline: "Real Estate Agent",
  brokerage: "[BROKERAGE NAME], Brokerage",
  city: "Woodbridge",
  province: "ON",
  cityState: "Woodbridge, Ontario",
  metro: "Woodbridge and the surrounding area",
  contact: {
    phone: "647-239-9147",
    officePhone: "905-303-9222",
    email: "chiaradasilva.realtor@gmail.com",
    office: "8787 Weston Road #21A, Woodbridge, ON L4L 1A6",
  },
  social: [
    { name: "Instagram", url: "" },
    { name: "Facebook", url: "" },
    { name: "LinkedIn", url: "" },
  ],
  legal: {
    registration: "[RECO registration details]",
    brokerageDisclosure: "[Brokerage disclosure text goes here]",
    mlsNotice: "[MLS / IDX notice goes here]",
    trademarkNotice: "[REALTOR trademark notice goes here]",
  },
} as const;

/** True once a bracketed placeholder has been replaced with a real value. */
export const isSet = (value: string) => value.trim() !== "" && !value.trim().startsWith("[");
