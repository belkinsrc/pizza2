import { TGetAllProductsResponseDto } from "@pizza/contracts/types/product";
import { httpClient, isHttpError } from "@/shared/api";

async function getAllProducts() {
  try {
    const products =
      await httpClient.get<TGetAllProductsResponseDto>("/products");
    return products;
  } catch (error: unknown) {
    if (isHttpError(error)) {
      console.error("Произошла ошибка при получении продуктов: " + error);
      return [];
    }
    // TODO: Обработать uncaught ошибки (error.tsx)
    throw error;
  }
}

export { getAllProducts };
