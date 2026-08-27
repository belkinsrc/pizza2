import { Suspense } from "react";
import { Tabs, TabsList, TabsTrigger } from "@pizza/ui/components";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { cookies } from "next/headers";
import { getQueryClient } from "@/app";
import { getCart } from "@/entities/cart/api/request";
import { getAllProducts } from "@/entities/product";
import { getAllCategories } from "../api/request";
import { ProductList } from "./ProductList";
import { COOKIES } from "@pizza/contracts/cookies";

const HomePage = async () => {
  const [categories, products] = await Promise.all([
    getAllCategories(),
    getAllProducts(),
  ]);

  const cookieStore = await cookies();
  const guestToken = cookieStore.get(COOKIES.guestToken)?.value;

  const queryClient = getQueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["cart"],
    queryFn: async () =>
      getCart({ headers: { Cookie: `${COOKIES.guestToken}=${guestToken}` } }),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <main className="mt-8">
        <h1 className="text-page-title font-extrabold text-foreground">
          Все пиццы
        </h1>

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

        <Suspense>
          <ProductList products={products} />
        </Suspense>
      </main>
    </HydrationBoundary>
  );
};

export { HomePage };
