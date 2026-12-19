export interface RecipeTool {
  name: string;
  imageKey: string;
  note?: string;
}

export interface RecipeIngredient {
  name: string;
  amount: number;
  unit: string;
  imageKey: string;
  note?: string;
}

export interface RecipeStep {
  stepNumber: number;
  title: string;
  instruction: string;
  durationSeconds?: number;
  tip?: string;
}

export interface RecipeData {
  id?: number;
  code?: string;
  title: string;
  description: string;
  category: "Makan Berat" | "Cemilan" | "Minuman";
  modeType: "direct" | "inventory";
  servings: number;
  prepTime: number;
  imageKey: string;
  tools: RecipeTool[];
  ingredients: RecipeIngredient[];
  steps: RecipeStep[];
  createdAt?: string;
}

export interface HistoryItem {
  historyId: number;
  historyCode: string;
  servingsUsed: number;
  cookedAt: string;
  recipe: RecipeData;
}

export interface UserSession {
  id: number;
  username: string;
  avatarFileId: string | null;
  theme: "light" | "dark";
}
