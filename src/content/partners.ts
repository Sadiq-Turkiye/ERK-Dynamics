export type PartnerId = "auxivo" | "leice" | "epochal";

type Partner = {
  id: PartnerId;
  name: string;
  number: string;
  category: string;
  description: string;
  /** Leave null until the partner's official site is confirmed; the button is hidden. */
  website: string | null;
  /** External page for the "Products & Services" button; omit to use our own products page. */
  productsHref?: string;
  logo: string;
  logoWidth: number;
  logoHeight: number;
};

export const partners: readonly Partner[] = [
  {
    id: "auxivo",
    name: "Auxivo",
    number: "01",
    category: "Wearable robotics",
    description:
      "Swiss developed wearable exoskeletons designed to support people during physically demanding industrial work",
    website: "https://www.auxivo.com/",
    logo: "/media/partners/auxivo-logo.png",
    logoWidth: 600,
    logoHeight: 98,
  },
  {
    id: "leice",
    name: "LEICE",
    number: "02",
    category: "LiDAR technology",
    description:
      "Advanced LiDAR systems for wind power, meteorology, environmental monitoring, and aviation applications.",
    website: "https://www.leice-lidar.com/en/",
    logo: "/media/partners/leice-logo.png",
    logoWidth: 386,
    logoHeight: 118,
  },
  {
    id: "epochal",
    name: "Epochal H.E",
    number: "03",
    category: "Hydrogen power",
    description:
      "Methanol-to-hydrogen power generators delivering reliable, lower-carbon electricity for telecom base stations and remote, off-grid sites.",
    website: null,
    productsHref: "https://www.think-metric.co/products/detail/tm-mhg-3500",
    logo: "/media/partners/epochal-logo.png",
    logoWidth: 998,
    logoHeight: 322,
  },
];
