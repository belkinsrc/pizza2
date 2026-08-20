import {
  GetAllProductsResponseSchema,
  type TGetAllProductsResponseDto,
} from '@pizza/contracts/domain/product';
import type { ProductListItem } from '../product.service';

const toDto = (raw: ProductListItem[]): TGetAllProductsResponseDto => {
  const dto = raw.map((product) => {
    const base = {
      id: product.id,
      title: product.title,
      basePrice: product.basePrice,
      baseImage: product.baseImage,
      ingredientDescription: product.ingredientDescription,
    };

    switch (product.type) {
      case 'PIZZA':
        return {
          ...base,
          type: 'PIZZA' as const,
          variants: product.productVariant.map((variant) => ({
            id: variant.id,
            price: variant.price,
            image: variant.image,
            size: variant.size,
            dough: variant.dough,
          })),
        };
      case 'DRINK':
        return {
          ...base,
          type: 'DRINK' as const,
          variants: product.productVariant.map((variant) => ({
            id: variant.id,
            price: variant.price,
            image: variant.image,
            volume: variant.volume,
          })),
        };
      case 'DESSERT':
        return {
          ...base,
          type: 'DESSERT' as const,
          variants: product.productVariant.map((variant) => ({
            id: variant.id,
            price: variant.price,
            image: variant.image,
          })),
        };
    }
  });

  return GetAllProductsResponseSchema.parse(dto);
};

export { toDto };
