/**
 * Сравнивает два набора id ингредиентов без учета порядка.
 */
const haveSameIngredientIds = (left: number[], right: number[]) => {
  if (left.length !== right.length) return false;

  const sortedLeft = [...left].sort((a, b) => a - b);
  const sortedRight = [...right].sort((a, b) => a - b);

  return sortedLeft.every((id, index) => id === sortedRight[index]);
};

export { haveSameIngredientIds };
