const productType = {
  PIZZA: "PIZZA",
  DRINK: "DRINK",
  DESSERT: "DESSERT",
} as const;
const pizzaSize = ["small", "medium", "large"] as const;
const pizzaDough = ["thin", "classic"] as const;
const drinkVolume = ["0.33", "0.5", "1.0"] as const;

type TProductType = (typeof productType)[keyof typeof productType];
type TPizzaSize = (typeof pizzaSize)[number];
type TPizzaDough = (typeof pizzaDough)[number];
type TDrinkVolume = (typeof drinkVolume)[number];

export { productType, pizzaSize, pizzaDough, drinkVolume };
export type { TProductType, TPizzaSize, TPizzaDough, TDrinkVolume };
