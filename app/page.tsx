import { getProducts } from "@/lib/wordpress";

export default async function Home() {
  const products = await getProducts();

  return (
    <main className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold">Products list</h1>

      {products.map((product: any) => (
        <div
          key={product.databaseId}
          className="border-b border-gray-200 pb-4 flex  gap-2"
        >
          <div className="flex gap-2">
            <div>
              <h2 className="text-lg font-bold">{product.name}</h2>
              <p className="text-sm text-gray-500">ID: {product.databaseId}</p>
              <p className="text-sm text-gray-500">Slug: {product.slug}</p>
              <p className="text-sm text-gray-500">Price: {product.price}</p>
            </div>

            {product.image && (
              <img
                src={product.image.sourceUrl}
                alt={product.image.altText || product.name}
                width={200}
                height={200}
                className="object-cover"
              />
            )}
          </div>
        </div>
      ))}
    </main>
  );
}
