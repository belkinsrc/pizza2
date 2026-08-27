import z from "zod";
import { productType } from "./consts.ts";
import { ProductVariantSchema } from "../product-variant/dto.ts";

const ProductTypeSchema = z.enum(productType);

const ProductSchema = z.object({
  id: z.number().int(),
  title: z.string(),
  basePrice: z.number().int(),
  baseImage: z.string(),
  ingredientDescription: z.string(),
  createdAt: z.coerce.date(),
});
type TProduct = z.infer<typeof ProductSchema>;

const ProductWithVariantsSchema = ProductSchema.extend({
  productVariants: z.array(ProductVariantSchema),
});
type TProductWithVariants = z.infer<typeof ProductWithVariantsSchema>;

const GetAllProductsResponseSchema = z.array(ProductWithVariantsSchema);
type TGetAllProductsResponse = z.infer<typeof GetAllProductsResponseSchema>;

export type { TProduct, TProductWithVariants, TGetAllProductsResponse };
export {
  ProductTypeSchema,
  ProductSchema,
  ProductWithVariantsSchema,
  GetAllProductsResponseSchema,
};
