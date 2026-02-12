"use client";
import { Product } from "@/types/product";
import { useCartStore } from "@/store/cart-store";
import { useState } from "react";

export default function AddToCartButton({ product }: { product: Product }) {
  const addItem = useCartStore((state) => state.addItem);
  const [showNotif, setShowNotif] = useState(false);

  function handleAddToCart() {
    addItem({
      id: product.id,
      title: product.title,
      price: product.price,
    });
    setShowNotif(true);
    setTimeout(() => setShowNotif(false), 1200);
  }

  return (
    <>
      <button
        className="w-full py-3 bg-zinc-900 text-white text-[10px] font-black uppercase tracking-[0.2em] transition hover:bg-zinc-800"
        onClick={handleAddToCart}
      >
        Add to Cart
      </button>
      {showNotif && (
        <div className="fixed top-16 right-6 bg-emerald-500 text-white px-4 py-2 rounded shadow text-xs font-bold z-50 animate-fade-in">
          Item added to cart!
        </div>
      )}
    </>
  );
}
