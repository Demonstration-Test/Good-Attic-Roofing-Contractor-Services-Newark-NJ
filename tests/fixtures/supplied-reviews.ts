export type SuppliedReviewFixture = {
  id: string;
  status: "approved" | "excluded_unrelated" | "excluded_blank";
};

export const suppliedReviewFixture: SuppliedReviewFixture[] = [
  { id: "mazed-shake", status: "approved" },
  { id: "janice-burke", status: "approved" },
  { id: "mamie-martinez", status: "approved" },
  { id: "dalu-suter", status: "approved" },
  { id: "elizabeth-dean", status: "approved" },
  { id: "eileen-edwards", status: "approved" },
  { id: "doris-nicholson", status: "excluded_unrelated" },
  { id: "sherree-hill", status: "excluded_unrelated" },
  { id: "nena-rodriguez", status: "excluded_unrelated" },
  { id: "suhad-ak-gowan", status: "excluded_unrelated" },
  { id: "pat-taylor", status: "excluded_unrelated" },
  { id: "a-g", status: "excluded_unrelated" },
  { id: "francisco-colon", status: "excluded_unrelated" },
  { id: "edward-mcgrady", status: "excluded_unrelated" },
  { id: "angie-rocha", status: "excluded_unrelated" },
  { id: "angela-ocasio-ocasio", status: "excluded_unrelated" },
  { id: "cristina-g", status: "excluded_blank" },
  { id: "maria-maticorena", status: "excluded_blank" },
  { id: "pebbles-smart", status: "excluded_blank" },
  { id: "danza-alme", status: "excluded_blank" },
  { id: "lorya-jones", status: "excluded_blank" },
  { id: "sandra-omogbai", status: "excluded_blank" },
  { id: "bris-bonilla", status: "excluded_blank" },
  { id: "gladys-hunt", status: "excluded_blank" },
];
