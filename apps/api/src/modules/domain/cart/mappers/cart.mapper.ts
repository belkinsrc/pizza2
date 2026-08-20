import { TGetCartDto } from '@pizza/contracts/domain/cart';
import { type TCartRaw } from '../model/types';
import { calculateUnitPrice } from '../utils/calculate-unit-price';
import { calculateTotalPrice } from '../utils/calculate-total-price';
import { getItemVariant } from '../utils/get-item-variant';

const toDto = (raw: TCartRaw | null): TGetCartDto | null => {
  if (!raw) return null;

  const items = raw.items.map((item: TCartRaw['items'][number]) => {
    const variantPrice = item.variant.price;
    const additionalIngredients = item.additionalIngredients;
    const productType = item.variant.product.type;

    const { product, ...variant } = item.variant;
    const itemVariant = getItemVariant(variant, productType);
    const unitPrice = calculateUnitPrice(variantPrice, additionalIngredients);
    const itemTotalPrice = calculateTotalPrice(unitPrice, item.quantity);

    return {
      ...item,
      unitPrice,
      totalPrice: itemTotalPrice,
      variant: itemVariant,
      product,
    };
  });
  const cartTotalPrice = items.reduce(
    (total, item) => total + item.totalPrice,
    0,
  );

  return { items, totalPrice: cartTotalPrice };
};

export { toDto };
