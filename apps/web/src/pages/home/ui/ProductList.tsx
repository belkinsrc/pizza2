"use client";

import { getCart } from "@/entities/cart/api/request";
import { AddToCartButton } from "@/features/cart/add";
import { TProduct } from "@pizza/contracts/types/product";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ProductCard } from "@/entities/product";
import { CountButton } from "@/features/cart/change-quantity";

interface IProductListProps {
  products: TProduct[];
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
            const productInCart = cart.products.find(
              (p) => p.id === product.id,
            );

            return (
              <ProductCard
                key={product.id}
                title={product.title}
                ingredients={product.ingredients}
                price={product.price}
                imageUrl={product.image}
                actionSlot={
                  productInCart ? (
                    <CountButton
                      productId={product.id}
                      amount={productInCart?.amount ?? 1}
                      size="xl"
                    />
                  ) : (
                    <AddToCartButton productId={product.id} />
                  )
                }
              />
            );
          })}
    </div>
  );
};

export { ProductList };
