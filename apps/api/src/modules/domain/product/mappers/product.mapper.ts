import {
  GetAllProductsResponseSchema,
  productType,
  type TGetAllProductsResponse,
} from '@pizza/contracts/domain/product';
import type { ProductListItem } from '../product.service';

const toDto = (raw: ProductListItem[]): TGetAllProductsResponse => {
  const dto = raw.map((p) => {
    const { type, ...product } = p;
    const productVariantsRaw = product.productVariants;

    const productVariants = productVariantsRaw.map((variant) => {
      const base = {
        id: variant.id,
        image: variant.image,
        price: variant.price,
      };

      switch (type) {
        case productType.PIZZA:
          return {
            ...base,
            type: productType.PIZZA,
            size: variant.size,
            dough: variant.dough,
          };
        case productType.DRINK:
          return {
            ...base,
            type: productType.DRINK,
            volume: variant.volume,
          };
        case productType.DESSERT:
          return {
            ...base,
            type: productType.DESSERT,
          };
      }
    });
    return { ...product, productVariants };
  });
  return GetAllProductsResponseSchema.parse(dto);
};

export { toDto };
