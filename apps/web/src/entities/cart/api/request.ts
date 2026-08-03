import { httpClient, isHttpError, TRequestOptions } from "@/shared/api";
import { TGetCartResponse } from "@pizza/contracts/types/cart";

async function getCart(options?: TRequestOptions) {
  try {
    const cart = await httpClient.get<TGetCartResponse>("/cart/items", options);
    return cart;
  } catch (error: unknown) {
    if (isHttpError(error)) {
      console.error("Произошла ошибка при получении корзины: " + error);
      return { products: [], totalPrice: 0 };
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
