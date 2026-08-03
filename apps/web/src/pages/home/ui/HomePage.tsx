import { Tabs, TabsList, TabsTrigger } from "@pizza/ui/components";
import { getAllProducts } from "@/entities/product";
import { Cart } from "@/entities/cart";
import { getAllCategories } from "../api/request";
import { CountButton } from "@/features/cart/change-quantity";
import { RemoveCartItemButton } from "./RemoveCartItemButton";
import { ProductList } from "./ProductList";
import { cookies } from "next/headers";
import { getQueryClient } from "@/app";
import { getCart } from "@/entities/cart/api/request";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";

export default async function Home() {
  const [categories, products] = await Promise.all([
    getAllCategories(),
    getAllProducts(),
  ]);

  const cookieStore = await cookies();
  const cartToken = cookieStore.get("CART_TOKEN")?.value;

  const queryClient = getQueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["cart"],
    queryFn: async () =>
      getCart({ headers: { Cookie: `CART_TOKEN=${cartToken}` } }),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <main>
        <div className="flex items-center justify-between gap-4">
          <h1 className="text-page-title font-extrabold text-foreground">
            Все пиццы
          </h1>

          <Cart
            ChangeItemQuantitySlot={CountButton}
            RemoveItemSlot={RemoveCartItemButton}
          />
        </div>

        {categories && categories.length > 0 && (
          <Tabs defaultValue="all" className="mt-8">
            <TabsList className="h-auto! w-fit gap-1 rounded-ui bg-surface-muted p-1.5">
              {categories?.map((category) => (
                <TabsTrigger
                  key={category.id}
                  value={category.id.toString()}
                  className="h-auto flex-none gap-1 rounded-ui px-4 py-2.5 text-body! font-medium text-foreground-body data-active:bg-surface! data-active:text-primary! data-active:shadow-ui!"
                >
                  {category.name}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        )}

        <ProductList products={products} />
      </main>
    </HydrationBoundary>
  );
}
