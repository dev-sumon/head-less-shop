import { getProducts } from "@/lib/wordpress";
import ProductCard from "./components/ProductCard";
import { Product } from "@/types/product";


export default async function Home() {
  const products = await getProducts();

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="border-b bg-white">
        <div className="container mx-auto px-4 py-10">
          <p className="text-sm font-medium uppercase tracking-wider text-gray-500">
            Our Store
          </p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-gray-900">
            Shop Products
          </h1>

          <p className="mt-2 max-w-2xl text-gray-500">
            Browse our latest products and find something you love.
          </p>
        </div>
      </section>

      {/* Products */}
      <section className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product: Product) => (
            <ProductCard
              key={product.databaseId}
              product={product}
            />
          ))}
        </div>
      </section>
    </main>
  );
}