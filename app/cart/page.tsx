"use client";

import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const { cartItems } = useCart();

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-bold text-gray-900">
        Shopping Cart
      </h1>

      <p className="mt-2 text-gray-500">
        Review the products you added to your cart.
      </p>

      {cartItems.length === 0 ? (
        <div className="mt-10 rounded-xl border border-gray-200 bg-gray-50 p-10 text-center">
          <h2 className="text-xl font-semibold text-gray-800">
            Your cart is empty
          </h2>

          <p className="mt-2 text-gray-500">
            Add some products to your cart to continue.
          </p>
        </div>
      ) : (
        <div className="mt-10 space-y-4">
          {cartItems.map((item) => (
            <div
              key={item.databaseId}
              className="flex items-center gap-5 rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
            >
              {/* Product Image */}
              <div className="h-24 w-24 shrink-0 overflow-hidden rounded-lg bg-gray-100">
                {item.image ? (
                  <img
                    src={item.image.sourceUrl}
                    alt={item.image.altText || item.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-xs text-gray-400">
                    No Image
                  </div>
                )}
              </div>

              {/* Product Information */}
              <div className="flex-1">
                <h2 className="text-lg font-semibold text-gray-900">
                  {item.name}
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Product ID: {item.databaseId}
                </p>

                <p className="mt-2 font-medium text-gray-900">
                  Price: {item.price}
                </p>
              </div>

              {/* Quantity */}
              <div className="text-center">
                <p className="text-sm text-gray-500">
                  Quantity
                </p>

                <p className="mt-1 text-lg font-semibold">
                  {item.quantity}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}