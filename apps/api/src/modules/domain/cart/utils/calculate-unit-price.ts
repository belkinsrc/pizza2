/**
 * Рассчитывает цену за единицу позиции корзины:
 * цена варианта продукта плюс сумма цен дополнительных ингредиентов.
 */
const calculateUnitPrice = (
  variantPrice: number,
  additionalIngredients: { price: number }[],
): number =>
  variantPrice +
  additionalIngredients.reduce((sum, ingredient) => sum + ingredient.price, 0);

export { calculateUnitPrice };
