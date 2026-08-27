import { type TGetAllProductCategoriesResponseDto } from "@pizza/contracts/domain/category";
import { httpClient, isHttpError } from "@/shared/api";

async function getAllCategories() {
  try {
    const categories =
      await httpClient.get<TGetAllProductCategoriesResponseDto>("/categories");
    return categories;
  } catch (error: unknown) {
    if (isHttpError(error)) {
      console.error("Произошла ошибка при получении категорий: " + error);
      return [];
    }
    // TODO: Обработать uncaught ошибки (error.tsx)
    throw error;
  }
}

export { getAllCategories };
