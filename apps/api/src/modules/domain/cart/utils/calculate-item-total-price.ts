/**
 * Рассчитывает общую стоимость одинаковых продуктов в позиции корзины.
 */
const calculateItemTotalPrice = (price: number, amount: number): number =>
  price * amount;

export { calculateItemTotalPrice };
