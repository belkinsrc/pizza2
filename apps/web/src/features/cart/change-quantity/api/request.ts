import { type TUpdateCartItemQuantityDto } from "@pizza/contracts/domain/cart";
import { httpClient, isHttpError } from "@/shared/api";

async function updateCartItemQuantity(
  id: number,
  dto: TUpdateCartItemQuantityDto,
) {
  try {
    const res = await httpClient.patch(`/cart/items/${id}`, { body: dto });
    return res;
  } catch (error: unknown) {
    if (isHttpError(error)) {
      console.error(
        "Произошла ошибка при изменении количества товара в корзине: " + error,
      );
    }
    // TODO: Обработать uncaught ошибки (error.tsx)
    throw error;
  }
}

export { updateCartItemQuantity };
