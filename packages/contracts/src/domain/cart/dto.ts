import z from "zod";
import { ProductVariantSchema } from "../product-variant/dto.ts";
import { ProductSchema } from "../product/dto.ts";
import { IngredientSchema } from "../ingredient/types.ts";

const CartItemSchema = z.object({
  id: z.number(),
  quantity: z.number(),
  unitPrice: z.number(),
  totalPrice: z.number(),
  variant: ProductVariantSchema,
  product: ProductSchema,
  additionalIngredients: z.array(IngredientSchema),
  createdAt: z.coerce.date(),
});
type TCartItem = z.infer<typeof CartItemSchema>;

const GetCartSchema = z.object({
  items: z.array(CartItemSchema),
  totalPrice: z.number(),
});
type TGetCartDto = z.infer<typeof GetCartSchema>;

const AddProductToCartSchema = z.object({
  productVariantId: z.number().int().positive(),
  additionalIngredientIds: z.array(z.number().int().positive()).optional(),
});
type TAddProductToCartDto = z.infer<typeof AddProductToCartSchema>;

const CartItemParamsSchema = z.object({
  id: z.coerce.number().int().positive(),
});
type TCartItemParams = z.infer<typeof CartItemParamsSchema>;

const UpdateCartItemQuantitySchema = z.object({
  quantity: z.number().int().positive(),
});
type TUpdateCartItemQuantityDto = z.infer<typeof UpdateCartItemQuantitySchema>;

export type {
  TAddProductToCartDto,
  TCartItem,
  TCartItemParams,
  TUpdateCartItemQuantityDto,
  TGetCartDto,
};
export {
  AddProductToCartSchema,
  CartItemParamsSchema,
  CartItemSchema,
  UpdateCartItemQuantitySchema,
  GetCartSchema,
};
