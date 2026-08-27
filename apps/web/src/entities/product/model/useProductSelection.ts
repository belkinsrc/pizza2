"use client";

import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import {
  drinkVolume,
  pizzaDough,
  pizzaSize,
  type TDrinkVolume,
  type TPizzaDough,
  type TPizzaSize,
  type TProductWithVariants,
} from "@pizza/contracts/domain/product";

const DEFAULT_SIZE: TPizzaSize = "small";
const DEFAULT_DOUGH: TPizzaDough = "thin";
const DEFAULT_VOLUME: TDrinkVolume = "0.33";
const DEFAULT_ADDITIONAL_INGREDIENT_IDS: number[] = [];

const SEARCH_PARAM = {
  size: "size",
  dough: "dough",
  volume: "volume",
  ingredients: "ingredients",
} as const;

function parseAllowed<T extends string>(
  value: string | null,
  allowed: readonly T[],
  fallback: T,
): T {
  return value && allowed.includes(value as T) ? (value as T) : fallback;
}

function parseIngredientIds(value: string | null): number[] {
  if (!value) {
    return DEFAULT_ADDITIONAL_INGREDIENT_IDS;
  }

  return value
    .split(",")
    .map(Number)
    .filter((id) => Number.isInteger(id) && id > 0);
}

function getProductVariantId(
  product: TProductWithVariants,
  selection: {
    size: TPizzaSize;
    dough: TPizzaDough;
    volume: TDrinkVolume;
  },
): number {
  const variants = product.productVariants;
  const fallback = variants[0];

  if (!fallback) {
    throw new Error(`У продукта «${product.title}» нет вариантов`);
  }

  if (fallback.type === "PIZZA") {
    const match = variants.find(
      (variant) =>
        variant.type === "PIZZA" &&
        variant.size === selection.size &&
        variant.dough === selection.dough,
    );
    return match?.id ?? fallback.id;
  }

  if (fallback.type === "DRINK") {
    const match = variants.find(
      (variant) =>
        variant.type === "DRINK" && variant.volume === selection.volume,
    );
    return match?.id ?? fallback.id;
  }

  return fallback.id;
}

function useProductSelection(product: TProductWithVariants) {
  const searchParams = useSearchParams() ?? new URLSearchParams();

  const size = parseAllowed(
    searchParams.get(SEARCH_PARAM.size),
    pizzaSize,
    DEFAULT_SIZE,
  );
  const dough = parseAllowed(
    searchParams.get(SEARCH_PARAM.dough),
    pizzaDough,
    DEFAULT_DOUGH,
  );
  const volume = parseAllowed(
    searchParams.get(SEARCH_PARAM.volume),
    drinkVolume,
    DEFAULT_VOLUME,
  );
  const additionalIngredientIds = parseIngredientIds(
    searchParams.get(SEARCH_PARAM.ingredients),
  );

  const productVariantId = useMemo(
    () => getProductVariantId(product, { size, dough, volume }),
    [product, size, dough, volume],
  );

  return {
    size,
    dough,
    volume,
    additionalIngredientIds,
    productVariantId,
  };
}

export { useProductSelection };
