import type {
  TGetAllProductsResponseDto,
  TProductSize,
  TProductDough,
} from '@pizza/contracts/types/product';
import { Product } from '../../../../generated/prisma/client';

abstract class ProductMapper {
  toDto(raw: Product[]): TGetAllProductsResponseDto {
    return raw?.map((product) => ({
      id: product.id,
      title: product.title,
      image: product.image,
      price: product.price,
      size: product.size as TProductSize,
      dough: product.dough as TProductDough,
      ingredients: product.ingredients,
    }));
  }
}

export { ProductMapper };
