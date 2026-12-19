export interface CatalogItem {
  key: string;
  name: string;
  category: string;
  defaultUnit?: string;
}

export const KITCHEN_TOOLS: CatalogItem[] = [
  { key: "wajan", name: "Wajan / Penggorengan", category: "Masak" },
  { key: "teflon", name: "Teflon Anti Lengket", category: "Masak" },
  { key: "panci", name: "Panci Rebus", category: "Masak" },
  { key: "rice-cooker", name: "Rice Cooker", category: "Elektronik" },
  { key: "kompor", name: "Kompor Gas / Listrik", category: "Masak" },
  { key: "spatula", name: "Spatula / Sutil", category: "Alat Bantu" },
  { key: "pisau", name: "Pisau & Talenan", category: "Persiapan" },
  { key: "ulekan", name: "Cobek & Ulekan", category: "Persiapan" },
  { key: "blender", name: "Blender / Chopper", category: "Elektronik" },
  { key: "kukusan", name: "Panci Kukusan", category: "Masak" },
  { key: "whisk", name: "Pengocok / Whisk", category: "Alat Bantu" },
  { key: "mangkuk", name: "Mangkuk & Sendok", category: "Persiapan" },
  { key: "saringan", name: "Saringan / Serok", category: "Alat Bantu" },
  { key: "oven", name: "Oven / Air Fryer", category: "Elektronik" },
];

export const COMMON_INGREDIENTS: CatalogItem[] = [
  { key: "beras", name: "Beras / Nasi Putih", category: "Pokok", defaultUnit: "piring" },
  { key: "telur", name: "Telur Ayam", category: "Protein", defaultUnit: "butir" },
  { key: "ayam", name: "Daging Ayam", category: "Protein", defaultUnit: "gram" },
  { key: "daging", name: "Daging Sapi", category: "Protein", defaultUnit: "gram" },
  { key: "ikan", name: "Ikan / Udang", category: "Protein", defaultUnit: "gram" },
  { key: "tahu-tempe", name: "Tahu / Tempe", category: "Protein", defaultUnit: "potong" },
  { key: "mie", name: "Mie Telur / Instan", category: "Pokok", defaultUnit: "bungkus" },
  { key: "bawang-merah", name: "Bawang Merah", category: "Bumbu", defaultUnit: "siung" },
  { key: "bawang-putih", name: "Bawang Putih", category: "Bumbu", defaultUnit: "siung" },
  { key: "cabai", name: "Cabai Merah / Rawit", category: "Bumbu", defaultUnit: "buah" },
  { key: "sayur", name: "Sayuran Hijau", category: "Sayur", defaultUnit: "ikat" },
  { key: "tomat", name: "Tomat", category: "Sayur", defaultUnit: "buah" },
  { key: "wortel", name: "Wortel / Kentang", category: "Sayur", defaultUnit: "buah" },
  { key: "kecap", name: "Kecap Manis", category: "Saus", defaultUnit: "sdm" },
  { key: "minyak", name: "Minyak Goreng", category: "Dasar", defaultUnit: "sdm" },
  { key: "garam-gula", name: "Garam, Gula & Merica", category: "Bumbu", defaultUnit: "sdt" },
  { key: "santan", name: "Santan", category: "Dasar", defaultUnit: "ml" },
  { key: "tepung", name: "Tepung Terigu", category: "Pokok", defaultUnit: "sdm" },
  { key: "susu", name: "Susu / Keju", category: "Dairy", defaultUnit: "ml" },
  { key: "kopi-teh", name: "Kopi / Teh / Gula Aren", category: "Minuman", defaultUnit: "sdm" },
];

export const DISH_ILLUSTRATION_KEYS = [
  "rice-dish",
  "noodle-soup",
  "grilled-skewer",
  "fried-snack",
  "fresh-drink",
  "soup-bowl",
  "stir-fry",
] as const;

export type DishIllustrationKey = (typeof DISH_ILLUSTRATION_KEYS)[number];
