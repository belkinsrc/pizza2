const cartSelect = {
  items: {
    select: {
      id: true,
      quantity: true,
      variant: { include: { product: true } },
      additionalIngredients: true,
      createdAt: true,
    },
  },
} as const;

export { cartSelect };
