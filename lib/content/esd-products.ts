/**
 * Featured ESD products for /esd-products. Edit freely.
 * CHECK BEFORE LAUNCH: confirm sizes, colours and options you actually stock, and add
 * specifications (e.g. surface resistance) only if you have the datasheet to back them up.
 */
export interface EsdProduct {
  id: string;
  title: string;
  text: string;
  bullets: string[];
  image: string;
  alt: string;
  width: number;
  height: number;
}

export const esdProducts: EsdProduct[] = [
  {
    id: "footwear",
    title: "ESD footwear",
    text: "Safety shoes, slippers and clogs that keep operators grounded while they walk the production floor.",
    bullets: ["ESD safety shoes", "Cross-strap ESD slippers", "Vented ESD clogs", "Black, white and blue"],
    image: "/images/esd-footwear.jpg",
    alt: "ESD footwear range: black, white and navy safety shoes, cross-strap slippers and vented clogs in white, black and blue, each marked with an ESD label",
    width: 1536,
    height: 1024,
  },
  {
    id: "aprons",
    title: "ESD aprons",
    text: "Long-sleeve ESD aprons in a range of colours, to protect sensitive boards and components from the operator's clothing.",
    bullets: ["Grid-pattern ESD fabric", "Snap-button front and pockets", "Elasticated cuffs", "Navy, green, blue, white, yellow, pink and grey"],
    image: "/images/esd-aprons.jpg",
    alt: "ESD aprons in seven colours: navy, mint green, sky blue, white, yellow, pink and grey, each with an ESD SAFE patch, snap buttons, pockets and elasticated cuffs",
    width: 1600,
    height: 800,
  },
  {
    id: "gloves",
    title: "ESD gloves",
    text: "Knitted ESD gloves with coated fingertips, for handling boards and components with a firm grip.",
    bullets: ["Knitted ESD gloves", "Coated fingertips for grip", "Elastic knit cuff", "Size marked on each glove"],
    image: "/images/esd-gloves.jpg",
    alt: "A pair of grey knitted ESD gloves with coated fingertips and green knit cuffs, marked with the ESD symbol and size, beside a printed circuit board",
    width: 800,
    height: 547,
  },
  {
    id: "wrist-strap",
    title: "ESD wrist straps",
    text: "Adjustable wrist straps with a coiled cord and clip, to ground the operator at the workstation.",
    bullets: ["Adjustable band", "Coiled cord with grounding clip", "Quick-release snap connector"],
    image: "/images/esd-wrist-strap.jpg",
    alt: "Blue ESD wrist strap with an adjustable band, coiled cord and metal grounding clip",
    width: 1100,
    height: 1100,
  },
  {
    id: "bins-trays",
    title: "ESD bins & trays",
    text: "Stackable bins, open-front bins and trays for storing and moving boards and components safely.",
    bullets: ["Stackable containers", "Open-front picking bins", "Flat trays and compartment trays", "ESD warning marking"],
    image: "/images/esd-bins-trays.jpg",
    alt: "Black ESD storage range: stackable bins, open-front bins, flat trays and a compartment tray, each marked with the yellow ESD warning symbol",
    width: 1536,
    height: 1024,
  },
];
