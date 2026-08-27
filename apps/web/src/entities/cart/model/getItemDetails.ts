import { type TCartItem } from "@pizza/contracts/domain/cart";

function getItemDetails(item: TCartItem): string {
  const extras = item.additionalIngredients.map(
    (ingredient) => ingredient.name,
  );

  if (item.variant.type === "PIZZA") {
    const sizeCm = { small: "25", medium: "30", large: "35" }[item.variant.size];
    const dough = {
      thin: "тонкое тесто",
      classic: "традиционное тесто",
    }[item.variant.dough];

    return [`${sizeCm} см, ${dough}`, ...extras].join(", ");
  }

  if (item.variant.type === "DRINK") {
    return [`${item.variant.volume} л`, ...extras].join(", ");
  }

  return [item.product.ingredientDescription, ...extras]
    .filter(Boolean)
    .join(", ");
}

export { getItemDetails };
