"use client";

import { getCart } from "@/entities/cart/api/request";
import { AddToCartButton } from "@/features/cart/add";
import { type TProductWithVariants } from "@pizza/contracts/domain/product";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ProductCard } from "@/entities/product";
import { CountButton } from "@/features/cart/change-quantity";

interface IProductListProps {
  products: TProductWithVariants[];
}

const ProductList = ({ products }: IProductListProps) => {
  const { data: cart } = useSuspenseQuery({
    queryKey: ["cart"],
    queryFn: getCart,
  });

  return (
    <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
      {!products || products.length === 0
        ? "Товары отсутствуют"
        : products.map((product) => {
            const productInCart = cart.items.find(
              (item) => item.product.id === product.id,
            );

            return (
              <ProductCard
                key={product.id}
                title={product.title}
                description={product.ingredientDescription}
                price={product.basePrice}
                imageUrl={product.baseImage}
                actionSlot={
                  productInCart ? (
                    <CountButton
                      productId={productInCart.id}
                      quantity={productInCart.quantity}
                      size="xl"
                    />
                  ) : (
                    <AddToCartButton product={product} />
                  )
                }
              />
            );
          })}
    </div>
  );
};

export { ProductList };
