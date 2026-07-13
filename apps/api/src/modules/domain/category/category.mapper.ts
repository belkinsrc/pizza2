import type { TGetAllProductCategoriesResponseDto } from '@pizza/contracts/types/category';
import { Category } from '../../../../generated/prisma/client';

abstract class CategoryMapper {
  toDto(raw: Category[] | null): TGetAllProductCategoriesResponseDto {
    return (
      raw?.map((category) => ({
        id: category.id,
        name: category.name,
      })) || null
    );
  }
}

export { CategoryMapper };
