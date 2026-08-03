const pizzaSize = ["small", "medium", "large"] as const;
const pizzaIngredients = [
  "tomato-sauce",
  "mozzarella",
  "basil",
  "pepperoni",
  "mushrooms",
  "ham",
  "olives",
  "bell-pepper",
  "bacon",
  "parmesan",
] as const;

const pizzaDough = ["thin", "classic"] as const;

type TProductSize = (typeof pizzaSize)[number];
type TProductIngredients = (typeof pizzaIngredients)[number];
type TProductDough = (typeof pizzaDough)[number];

export { pizzaSize, pizzaIngredients, pizzaDough };
export type { TProductSize, TProductIngredients, TProductDough };
