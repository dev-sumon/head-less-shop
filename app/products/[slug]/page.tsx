import { getProductBySlug } from "@/lib/wordpress";
import { notFound } from "next/navigation";
import Link from "next/link";
import AddToCartButton from "./AddToCartButton";

interface ProductPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function ProductPage({
  params,
}: ProductPageProps) {
  const { slug } = await params;

  const product = await getProductBySlug(slug);


  if (!product) {
    notFound();
  }

  return (
    <main className="container mx-auto px-4 py-10">
      <Link
        href="/"
        className="mb-6 inline-block text-sm text-gray-600 hover:text-black"
      >
        ← Back to Products
      </Link>

      <div className="grid gap-10 md:grid-cols-2">

        {/* Product Image */}
        <div className="rounded-2xl bg-gray-100 p-6">
          {product.image ? (
            <img
              src={product.image.sourceUrl}
              alt={product.image.altText || product.name}
              className="mx-auto max-h-[500px] w-full object-contain"
            />
          ) : (
            <div className="flex h-[500px] items-center justify-center text-gray-400">
              No Image
            </div>
          )}
        </div>

        {/* Product Information */}
        <div className="flex flex-col justify-center">

          <p className="mb-2 text-sm text-gray-500">
            Product ID: {product.databaseId}
          </p>

          <h1 className="text-4xl font-bold">
            {product.name}
          </h1>

          {/* Price */}
          <div className="mt-5">
            <span className="text-3xl font-bold">
              {product.price}
            </span>
          </div>

          {/* Stock */}
          <div className="mt-4">
            {product.stockStatus === "IN_STOCK" ? (
              <span className="rounded-full bg-green-100 px-3 py-1 text-sm text-green-700">
                In Stock
              </span>
            ) : (
              <span className="rounded-full bg-red-100 px-3 py-1 text-sm text-red-700">
                Out of Stock
              </span>
            )}
          </div>

          {/* Description */}
          {product.shortDescription && (
            <div
              className="prose mt-6"
              dangerouslySetInnerHTML={{
                __html: product.shortDescription,
              }}
            />
          )}

          {/* Add to Cart */}
          <AddToCartButton product={product} />

        </div>
      </div>
    </main>
  );
}