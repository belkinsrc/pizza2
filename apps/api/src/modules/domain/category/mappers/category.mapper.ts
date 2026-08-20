import type { TGetAllProductCategoriesResponseDto } from '@pizza/contracts/domain/category';
import { Category } from '../../../../../generated/prisma/client';

const toDto = (raw: Category[] | null): TGetAllProductCategoriesResponseDto => {
  if (!raw) return null;

  return raw.map((category) => ({
    id: category.id,
    name: category.name,
    createdAt: category.createdAt,
  }));
};

export { toDto };
