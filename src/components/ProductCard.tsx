"use client";
import { Product } from "../types/product";
import { useCartStore } from "@/store/cart-store";
import { useState } from "react";

type ProductCardProps = {
  product: Product;
};

const ProductCard = ({ product }: ProductCardProps) => {
  const addItem = useCartStore((state) => state.addItem);
  // [FIX] Add to Cart tidak redirect ke product/[id], notif item added
  const [showNotif, setShowNotif] = useState(false);
  function handleAddToCart(e?: React.MouseEvent) {
    if (e) e.stopPropagation();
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
      <section>
        <div className="relative group cursor-pointer shadow-md">
          <div className="overflow-hidden bg-stone-100 aspect-3/4">
            <img
              src={product.images[0]}
              alt={product.title}
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-110"
            />
          </div>
          <div className="mt-4 space-y-1 p-5">
            <div className="flex justify-between items-baseline">
              <h3 className="text-2xl font-serif tracking-tighter uppercase italic sm:text-2xl leading-none">{product.title}</h3>
              <span className="text-md font-light tabular-nums text-stone-700">${product.price}</span>
            </div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-stone-500 font-semibold border-b border-stone-200 pb-2">{product.category.name}</p>
          </div>
        </div>
      </section>
      <button onClick={handleAddToCart} className="bg-black text-white w-full py-2 mt-4 hover:bg-zinc-900 transition">
        Add to Cart
      </button>
      {showNotif && (
        <div className="fixed top-16 right-6 bg-emerald-500 text-white px-4 py-2 rounded shadow text-xs font-bold z-50 animate-fade-in">
          Item added to cart!
        </div>
      )}
    </>
  );
};

export default ProductCard;
