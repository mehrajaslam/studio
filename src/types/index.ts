export type NutritionalInfo = {
  foodItem: string;
  calories: number;
  carbohydrates: number;
  proteins: number;
  fats: number;
  fiber: number;
  sugars: number;
  servingSize: string;
  healthScore: number;
  recommendations: string;
};

export type HealthierAlternative = {
  healthierAlternatives: string[];
  recommendations: string;
};
