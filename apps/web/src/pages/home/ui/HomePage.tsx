import { Tabs, TabsList, TabsTrigger } from "@pizza/ui/components";
import { getAllProducts, ProductCard } from "@/entities/product";
import { getAllCategories } from "../api/request";

const PLACEHOLDER_IMAGE = "/images/pizza-placeholder.png";

export default async function Home() {
  const [categories, products] = await Promise.all([
    getAllCategories(),
    getAllProducts(),
  ]);

  return (
    <main>
      <h1 className="text-page-title font-extrabold text-foreground">
        Все пиццы
      </h1>

      {categories && categories.length > 0 && (
        <Tabs defaultValue="all" className="mt-8">
          <TabsList className="h-auto! w-fit gap-1 rounded-ui bg-surface-muted p-1.5">
            {categories?.map((category) => (
              <TabsTrigger
                key={category.id}
                value={category.id}
                className="h-auto flex-none gap-1 rounded-ui px-4 py-2.5 text-body! font-medium text-foreground-body data-active:bg-surface! data-active:text-primary! data-active:shadow-ui!"
              >
                {category.name}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      )}

      <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
        {!products || products.length === 0
          ? "Товары отсутствуют"
          : products.map((product) => (
              <ProductCard
                key={product.title}
                title={product.title}
                ingredients={product.ingredients}
                price={product.price}
                imageUrl={PLACEHOLDER_IMAGE}
              />
            ))}
      </div>
    </main>
  );
}
