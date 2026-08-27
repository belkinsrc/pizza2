import { httpClient, isHttpError, TRequestOptions } from "@/shared/api";
import { type TGetCartDto } from "@pizza/contracts/domain/cart";

async function getCart(options?: TRequestOptions) {
  try {
    const cart = await httpClient.get<TGetCartDto>("/cart/items", options);
    return cart;
  } catch (error: unknown) {
    if (isHttpError(error)) {
      console.error("Произошла ошибка при получении корзины: " + error);
      return { items: [], totalPrice: 0 };
    }
    // TODO: Обработать uncaught ошибки (error.tsx)
    throw error;
  }
}

async function removeItemFromCart(itemId: number) {
  try {
    await httpClient.delete<void>(`/cart/items/${itemId}`);
  } catch (error: unknown) {
    if (isHttpError(error)) {
      console.error(
        "Произошла ошибка при удалении элемента из корзины: " + error,
      );
    }
    // TODO: Обработать uncaught ошибки (error.tsx)
    throw error;
  }
}

export { getCart, removeItemFromCart };
