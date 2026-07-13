import z from "zod";

const pizzaSizeEnum = ["small", "medium", "large"] as const;
const pizzaIngredientsEnum = [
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

const AddProductToCartSchema = z.object({
  slug: z.string(),
  size: z.enum(pizzaSizeEnum),
  ingredients: z.array(z.enum(pizzaIngredientsEnum)),
});

type TAddProductToCartDto = z.infer<typeof AddProductToCartSchema>;

export type {
  TAddProductToCartDto,
  pizzaSizeEnum as TPizzaSize,
  pizzaIngredientsEnum as TPizzaIngredients,
};

export { AddProductToCartSchema };
