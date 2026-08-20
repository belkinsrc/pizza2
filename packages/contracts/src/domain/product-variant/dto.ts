import z from "zod";
import { drinkVolume, pizzaDough, pizzaSize } from "../product/consts.ts";

const VariantBaseSchema = z.object({
  id: z.number().int(),
  price: z.number().int(),
  image: z.string().nullable(),
});

const PizzaVariantSchema = VariantBaseSchema.extend({
  type: z.literal("PIZZA"),
  size: z.enum(pizzaSize),
  dough: z.enum(pizzaDough),
});
type TPizzaVariant = z.infer<typeof PizzaVariantSchema>;

const DrinkVariantSchema = VariantBaseSchema.extend({
  type: z.literal("DRINK"),
  volume: z.enum(drinkVolume),
});
type TDrinkVariant = z.infer<typeof DrinkVariantSchema>;

const DessertVariantSchema = VariantBaseSchema.extend({
  type: z.literal("DESSERT"),
});
type TDessertVariant = z.infer<typeof DessertVariantSchema>;

const ProductVariantSchema = z.discriminatedUnion("type", [
  PizzaVariantSchema,
  DrinkVariantSchema,
  DessertVariantSchema,
]);
type TProductVariant = z.infer<typeof ProductVariantSchema>;

export type { TPizzaVariant, TDrinkVariant, TDessertVariant, TProductVariant };
export {
  VariantBaseSchema,
  PizzaVariantSchema,
  DrinkVariantSchema,
  DessertVariantSchema,
  ProductVariantSchema,
};
