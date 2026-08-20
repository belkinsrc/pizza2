import type { TCartItem } from '@pizza/contracts/domain/cart';
import type {
  TDrinkVolume,
  TPizzaDough,
  TPizzaSize,
} from '@pizza/contracts/domain/product';
import type { TCartRaw } from '../model/types';

type TRawVariant = Omit<TCartRaw['items'][number]['variant'], 'product'>;
type TProductType = TCartRaw['items'][number]['variant']['product']['type'];

const getItemVariant = (
  variant: TRawVariant,
  productType: TProductType,
): TCartItem['variant'] => {
  const base = {
    id: variant.id,
    price: variant.price,
    image: variant.image,
  };

  switch (productType) {
    case 'PIZZA':
      return {
        ...base,
        type: 'PIZZA',
        size: variant.size as TPizzaSize,
        dough: variant.dough as TPizzaDough,
      };
    case 'DRINK':
      return {
        ...base,
        type: 'DRINK',
        volume: variant.volume as TDrinkVolume,
      };
    case 'DESSERT':
      return {
        ...base,
        type: 'DESSERT',
      };
  }
};

export { getItemVariant };
