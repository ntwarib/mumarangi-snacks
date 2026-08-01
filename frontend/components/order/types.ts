export interface Nutrition {
  calories: string;
  protein: string;
  carbs: string;
  fat: string;
}

export interface Dish {

  id: number;

  name: string;

  description: string;

  image: string;

  price: number;

  category:
  | "Main Meals"
  | "Snacks"
  | "Sides"
  | "Traditional Drinks"
  | "Hot Drinks"
  | "Cold Drinks"
  | "Cocktails";

  tags: string[];

  popular: boolean;

  vegetarian: boolean;

  available: boolean;

  ingredients: string[];

  nutrition: Nutrition;

}