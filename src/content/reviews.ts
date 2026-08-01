export type Review = {
  id: string;
  reviewer: string;
  rating: 5;
  quote: string;
};

export const reviews = [
  {
    id: "mazed-shake",
    reviewer: "Mazed Shake",
    rating: 5,
    quote:
      "Used their gutter cleaning service for the first time this spring and was blown away by the attention to detail. They checked every downspout, cleared all debris, and even noted a small crack we missed!",
  },
  {
    id: "janice-burke",
    reviewer: "Janice Burke",
    rating: 5,
    quote:
      "Excellent attic and roofing contractor services have left me very satisfied! I needed assistance cleaning my air ducts and dryer vent because I live in Newark. Additionally, they performed excellent work on some minor chimney repairs and attic insulation upgrades. Patrick was professional, polite, and on time. The team arrived on schedule and went over each step of the procedure. I adore that they provide a wide range of services, such as attic and roofing solutions. Now my house seems safer and fresher. I will definitely give them another call.",
  },
  {
    id: "mamie-martinez",
    reviewer: "Mamie Martinez",
    rating: 5,
    quote:
      "I contacted Good Attic & Roofing Contractor Services in Newark for a dryer vent cleaning, and I couldn’t be happier. Gino did an outstanding job, removing all the lint buildup and improving my dryer's performance. He also checked my chimney and recommended essential maintenance. I feel much safer now—excellent service and highly recommended!",
  },
  {
    id: "dalu-suter",
    reviewer: "Dalu Suter",
    rating: 5,
    quote:
      "For attic insulation or dryer vent cleaning, I strongly endorse Good Attic & Roofing Contractor Services in Newark! Gibson possessed extensive knowledge and demonstrated professionalism. He placed top-notch insulation in the attic, lowering my energy costs, and meticulously cleaned my dryer vent, averting a possible fire risk. The service was outstanding, and I will certainly be utilizing them again",
  },
  {
    id: "elizabeth-dean",
    reviewer: "Elizabeth Dean",
    rating: 5,
    quote:
      "Good Attic & Roofing Contractor Services Newark, NJ was great at helping me get my attic plans sorted and then changing things up as the install required modifications. Communication was top shelf. They were fast and efficient and the third party who handled my attic fan install was quick and friendly. Thanks Franco!",
  },
  {
    id: "eileen-edwards",
    reviewer: "Eileen Edwards",
    rating: 5,
    quote:
      "Versatile roofing expertise. From traditional to modern styles, Adan delivered a flawless roof replacement that complemented my home's aesthetic. Their diverse skill set and commitment to customer satisfaction make them a reliable roofing partner. Thanks Roofing Contractor Services!",
  },
] as const satisfies readonly Review[];
