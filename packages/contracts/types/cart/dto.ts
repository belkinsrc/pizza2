import z from "zod";
import { ProductSchema } from "../product/dto.ts";

const AddProductToCartSchema = ProductSchema.omit({
  title: true,
  price: true,
  image: true,
});

type TAddProductToCartDto = z.infer<typeof AddProductToCartSchema>;

const CartItemSchema = ProductSchema.extend({
  amount: z.number(),
  totalPrice: z.number(),
});

type TCartItem = z.infer<typeof CartItemSchema>;

const GetCartResponseSchema = z.object({
  products: z.array(CartItemSchema),
  totalPrice: z.number(),
});

type TGetCartResponse = z.infer<typeof GetCartResponseSchema>;

const UpdateCartItemQuantitySchema = z.object({
  quantity: z.number(),
});

type TUpdateCartItemQuantityDto = z.infer<typeof UpdateCartItemQuantitySchema>;

export type {
  TAddProductToCartDto,
  TCartItem,
  TGetCartResponse,
  TUpdateCartItemQuantityDto,
};

export {
  AddProductToCartSchema,
  CartItemSchema,
  GetCartResponseSchema,
  UpdateCartItemQuantitySchema,
};
