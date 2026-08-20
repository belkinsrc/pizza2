import z from "zod";
import { productType } from "./consts.ts";

const ProductTypeSchema = z.enum(productType);

const ProductSchema = z.object({
  id: z.number().int(),
  title: z.string(),
  basePrice: z.number().int(),
  baseImage: z.string(),
  ingredientDescription: z.string(),
  createdAt: z.date(),
});
type TProduct = z.infer<typeof ProductSchema>;

const GetAllProductsResponseSchema = z.array(ProductSchema);
type TGetAllProductsResponseDto = z.infer<typeof GetAllProductsResponseSchema>;

export type { TProduct, TGetAllProductsResponseDto };
export { ProductTypeSchema, ProductSchema, GetAllProductsResponseSchema };
