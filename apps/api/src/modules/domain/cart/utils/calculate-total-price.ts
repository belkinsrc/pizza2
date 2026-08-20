/**
 * Рассчитывает общую стоимость одинаковых продуктов в позиции корзины.
 */
const calculateTotalPrice = (price: number, amount: number): number =>
  price * amount;

export { calculateTotalPrice };
