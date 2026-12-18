// Seasonal Produce Calendar: built-in southern-hemisphere seasonality for
// 24 items, with simplified regional offsets for tropical/temperate produce.

export interface CalendarRequest { month: number; region: string; }
export interface ProduceOut {
  name: { en: string; pt: string; es: string };
  kind: string; peak: boolean; months: number[];
}
export interface CalendarResult {
  month: number; region: string;
  in_season: ProduceOut[]; peak_count: number;
  coming_next: string[]; ending: string[];
  by_month: { month: number; count: number }[];
}

interface Item {
  en: string; pt: string; es: string; kind: string;
  climate: "tropical" | "temperate" | "all";
  months: number[]; peak: number[];
}

// months/peak: 1=Jan .. 12=Dec, southern-hemisphere baseline (rough guide).
const CATALOG: Item[] = [
  { en: "mango", pt: "manga", es: "mango", kind: "fruit", climate: "tropical", months: [11,12,1,2], peak: [12,1] },
  { en: "pineapple", pt: "abacaxi", es: "piña", kind: "fruit", climate: "tropical", months: [10,11,12,1,2,3], peak: [12,1] },
  { en: "watermelon", pt: "melancia", es: "sandía", kind: "fruit", climate: "tropical", months: [10,11,12,1,2], peak: [12,1] },
  { en: "papaya", pt: "mamão", es: "papaya", kind: "fruit", climate: "tropical", months: [1,2,3,4,5,6,7,8,9,10,11,12], peak: [3,4,9,10] },
  { en: "banana", pt: "banana", es: "plátano", kind: "fruit", climate: "tropical", months: [1,2,3,4,5,6,7,8,9,10,11,12], peak: [1,2,3] },
  { en: "orange", pt: "laranja", es: "naranja", kind: "fruit", climate: "temperate", months: [5,6,7,8,9,10], peak: [7,8] },
  { en: "strawberry", pt: "morango", es: "fresa", kind: "fruit", climate: "temperate", months: [6,7,8,9,10], peak: [8,9] },
  { en: "grape", pt: "uva", es: "uva", kind: "fruit", climate: "temperate", months: [12,1,2,3], peak: [1,2] },
  { en: "avocado", pt: "abacate", es: "aguacate", kind: "fruit", climate: "all", months: [2,3,4,5,6], peak: [3,4] },
  { en: "passion fruit", pt: "maracujá", es: "maracuyá", kind: "fruit", climate: "tropical", months: [12,1,2,3,4,5,6], peak: [1,2,3] },
  { en: "corn", pt: "milho", es: "maíz", kind: "vegetable", climate: "all", months: [11,12,1,2,3], peak: [12,1] },
  { en: "tomato", pt: "tomate", es: "tomate", kind: "vegetable", climate: "all", months: [1,2,3,4,5,6,7,8,9,10,11,12], peak: [1,2,8,9] },
  { en: "pumpkin", pt: "abóbora", es: "calabaza", kind: "vegetable", climate: "all", months: [3,4,5,6,7], peak: [4,5] },
  { en: "cassava", pt: "mandioca", es: "yuca", kind: "vegetable", climate: "tropical", months: [5,6,7,8,9], peak: [6,7] },
  { en: "kale", pt: "couve", es: "col rizada", kind: "vegetable", climate: "temperate", months: [4,5,6,7,8,9], peak: [6,7] },
  { en: "broccoli", pt: "brócolis", es: "brócoli", kind: "vegetable", climate: "temperate", months: [5,6,7,8,9], peak: [7,8] },
  { en: "carrot", pt: "cenoura", es: "zanahoria", kind: "vegetable", climate: "all", months: [1,2,3,4,5,6,7,8,9,10,11,12], peak: [6,7,8] },
  { en: "zucchini", pt: "abobrinha", es: "calabacín", kind: "vegetable", climate: "all", months: [9,10,11,12,1,2,3], peak: [11,12] },
  { en: "sweet potato", pt: "batata-doce", es: "batata", kind: "vegetable", climate: "all", months: [4,5,6,7,8], peak: [5,6] },
  { en: "okra", pt: "quiabo", es: "quimbombó", kind: "vegetable", climate: "tropical", months: [11,12,1,2,3], peak: [12,1] },
  { en: "basil", pt: "manjericão", es: "albahaca", kind: "herb", climate: "all", months: [10,11,12,1,2,3,4], peak: [12,1] },
  { en: "parsley", pt: "salsinha", es: "perejil", kind: "herb", climate: "temperate", months: [3,4,5,6,7,8,9,10], peak: [5,6] },
  { en: "mint", pt: "hortelã", es: "menta", kind: "herb", climate: "all", months: [9,10,11,12,1,2,3], peak: [11,12] },
  { en: "coriander", pt: "coentro", es: "cilantro", kind: "herb", climate: "tropical", months: [1,2,3,4,5,6,7,8,9,10,11,12], peak: [5,6] },
];

export const REGIONS = ["southeast", "south", "northeast", "north", "central-west"];

// Simplified month offsets by region and climate (documented rough guide).
const OFFSETS: Record<string, Record<string, number>> = {
  "southeast":    { tropical: 0, temperate: 0, all: 0 },
  "south":        { tropical: 1, temperate: 1, all: 1 },
  "northeast":    { tropical: -1, temperate: -2, all: -1 },
  "north":        { tropical: -1, temperate: -2, all: -1 },
  "central-west": { tropical: 0, temperate: -1, all: 0 },
};

function shift(months: number[], off: number): number[] {
  return months.map((m) => ((m - 1 + off) % 12 + 12) % 12 + 1).sort((a, b) => a - b);
}

export function calendar(req: CalendarRequest): CalendarResult {
  if (!Number.isInteger(req.month) || req.month < 1 || req.month > 12) {
    throw new Error("month must be an integer 1-12");
  }
  const region = String(req.region || "southeast").toLowerCase();
  if (!REGIONS.includes(region)) {
    throw new Error("region must be one of " + REGIONS.join(", "));
  }
  const next = req.month % 12 + 1;
  const inSeason: ProduceOut[] = [];
  const coming: string[] = [];
  const ending: string[] = [];
  const counts = new Array(12).fill(0);
  for (const item of CATALOG) {
    const off = OFFSETS[region][item.climate];
    const months = shift(item.months, off);
    const peak = shift(item.peak, off);
    for (const m of months) counts[m - 1]++;
    if (months.includes(req.month)) {
      inSeason.push({
        name: { en: item.en, pt: item.pt, es: item.es },
        kind: item.kind, peak: peak.includes(req.month), months,
      });
      if (!months.includes(next)) ending.push(item.en);
    } else if (months.includes(next)) {
      coming.push(item.en);
    }
  }
  inSeason.sort((a, b) => Number(b.peak) - Number(a.peak) || a.name.en.localeCompare(b.name.en));
  return {
    month: req.month, region,
    in_season: inSeason,
    peak_count: inSeason.filter((p) => p.peak).length,
    coming_next: coming.sort(), ending: ending.sort(),
    by_month: counts.map((count, i) => ({ month: i + 1, count })),
  };
}

export function demoRequest(): CalendarRequest {
  return { month: 12, region: "southeast" };
}
