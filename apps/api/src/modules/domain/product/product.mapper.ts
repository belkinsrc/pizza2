import type { TGetAllProductsResponseDto } from '@pizza/contracts/types/product';
import { Product } from '../../../../generated/prisma/client';

abstract class ProductMapper {
  toDto(raw: Product[] | null): TGetAllProductsResponseDto {
    return (
      raw?.map((product) => ({
        id: product.id,
        title: product.title,
        price: product.price,
        ingredients: product.ingredients,
      })) || null
    );
  }
}

export { ProductMapper };
