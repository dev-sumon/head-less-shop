import Link from "next/link";
import AddToCartButton from "../products/[slug]/AddToCartButton";


type Product = {
  databaseId: number;
  name: string;
  slug: string;
  price: string | null;
  regularPrice: string | null;
  salePrice: string | null;
  stockStatus: string;
  image: {
    sourceUrl: string;
    altText: string | null;
  } | null;
};

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      {/* Product Image */}
      <div className="relative aspect-square overflow-hidden bg-gray-100">
        {product.image ? (
          <img
            src={product.image.sourceUrl}
            alt={product.image.altText || product.name}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-gray-400">
            No Image
          </div>
        )}

        {/* Stock Badge */}
        <div className="absolute left-3 top-3">
          {product.stockStatus === "IN_STOCK" ? (
            <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
              In Stock
            </span>
          ) : (
            <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-medium text-red-700">
              Out of Stock
            </span>
          )}
        </div>
      </div>

      {/* Product Information */}
      <div className="p-5">
        <h2 className="line-clamp-1 text-lg font-semibold text-gray-900">
          {product.name}
        </h2>

        {/* Price */}
        <div className="mt-2 flex items-center gap-2">
          {product.salePrice ? (
            <>
              <span className="text-lg font-bold text-gray-900">
                {product.salePrice}
              </span>

              {product.regularPrice && (
                <span className="text-sm text-gray-400 line-through">
                  {product.regularPrice}
                </span>
              )}
            </>
          ) : (
            <span className="text-lg font-bold text-gray-900">
              {product.price}
            </span>
          )}
        </div>

        {/* Buttons */}
        <div className="mt-5 flex gap-2">
          <Link
            href={`/products/${product.slug}`}
            className="flex-1 rounded-lg border border-gray-300 px-4 py-3 text-center text-sm font-medium hover:bg-gray-50"
          >
            View Details
          </Link>

          <AddToCartButton product={product} />
        </div>
      </div>
    </article>
  );
}
