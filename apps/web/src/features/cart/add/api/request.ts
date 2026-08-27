import { type TAddProductToCartDto } from "@pizza/contracts/domain/cart";
import { httpClient, isHttpError } from "@/shared/api";

async function addProductToCart(product: TAddProductToCartDto) {
  try {
    const res = await httpClient.post("/cart/items", { body: product });
    return res;
  } catch (error: unknown) {
    if (isHttpError(error)) {
      console.error(
        "Произошла ошибка при добавлении товара в корзину: " + error,
      );
    }
    // TODO: Обработать uncaught ошибки (error.tsx)
    throw error;
  }
}

export { addProductToCart };
