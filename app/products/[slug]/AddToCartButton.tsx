"use client";

import { useCart } from "@/context/CartContext";
import { Product } from "@/types/product";

interface AddToCartButtonProps {
  product: Product;
}

export default function AddToCartButton({
  product,
}: AddToCartButtonProps) {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product);
  };

  return (
    <button
      onClick={handleAddToCart}
      disabled={product.stockStatus !== "IN_STOCK"}
      className="mt-8 w-full rounded-xl bg-black px-6 py-4 text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:bg-gray-300"
    >
      {product.stockStatus === "IN_STOCK"
        ? "Add to Cart"
        : "Out of Stock"}
    </button>
  );
}