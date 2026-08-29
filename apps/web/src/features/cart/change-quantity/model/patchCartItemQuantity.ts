import { type TGetCartDto } from "@pizza/contracts/domain/cart";

function patchCartItemQuantity(
  cart: TGetCartDto,
  itemId: number,
  quantity: number,
): TGetCartDto {
  const items = cart.items.map((item) => {
    if (item.id !== itemId) {
      return item;
    }

    return {
      ...item,
      quantity,
      totalPrice: item.unitPrice * quantity,
    };
  });
  const totalPrice = items.reduce((sum, item) => sum + item.totalPrice, 0);

  return { items, totalPrice };
}

export { patchCartItemQuantity };
