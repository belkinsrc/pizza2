import z from "zod";
import { pizzaSize, pizzaDough } from "./consts.ts";

const ProductSchema = z.object({
  id: z.number(),
  title: z.string(),
  image: z.string(),
  price: z.number(),
  size: z.enum(pizzaSize),
  dough: z.enum(pizzaDough),
  ingredients: z.array(z.string()),
});

type TProduct = z.infer<typeof ProductSchema>;

const GetAllProductsResponseSchema = z.array(ProductSchema);

type TGetAllProductsResponseDto = z.infer<typeof GetAllProductsResponseSchema>;

export type { TProduct, TGetAllProductsResponseDto };
export { ProductSchema };
