import z from "zod";

const IngredientSchema = z.object({
  id: z.number(),
  name: z.string(),
  price: z.number(),
  image: z.string(),
  createdAt: z.coerce.date(),
});
type TIngredient = z.infer<typeof IngredientSchema>;

export { IngredientSchema };
export type { TIngredient };
