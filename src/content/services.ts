export const services = [
  {
    id: "roofing",
    name: "Roofing",
    summary: "Help with a roofing concern.",
    href: "/services/roofing/",
  },
  {
    id: "gutter-cleaning",
    name: "Gutter cleaning",
    summary: "Clearing gutters and downspouts.",
    href: "/services/gutter-cleaning/",
  },
  {
    id: "attic-insulation",
    name: "Attic insulation",
    summary: "Attic insulation service.",
    href: "/services/attic-insulation/",
  },
  {
    id: "air-duct-dryer-vent-cleaning",
    name: "Air-duct & dryer-vent cleaning",
    summary: "Cleaning for air ducts and dryer vents.",
    href: "/services/air-duct-dryer-vent-cleaning/",
  },
  {
    id: "chimney-repair",
    name: "Chimney repair",
    summary: "Help with a chimney repair concern.",
    href: "/services/chimney-repair/",
  },
  {
    id: "attic-fan-work",
    name: "Attic-fan work",
    summary: "Help with an attic-fan concern.",
    href: "/services/attic-fan-work/",
  },
] as const;

export type Service = (typeof services)[number];
export type ServiceId = Service["id"];
