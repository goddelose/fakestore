"use client";

import { useState, useEffect } from "react";
import { Product } from "../types/product";
import { getAllProducts } from "../lib/api";
import ProductGrid from "../components/ProductGrid";
import Header from "../components/Header";
import Footer from "../components/Footer";


export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  // [LOADING/ERROR] Data fetching, loading, dan empty state polished
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getAllProducts();
        setProducts(data);
      } catch (err) {
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-zinc-300 border-t-zinc-900" />
        <span className="ml-4 text-zinc-500">Loading products...</span>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="flex flex-col min-h-[60vh] items-center justify-center">
        
        <div className="text-zinc-400 text-center mt-12">
          <h2 className="text-xl font-semibold mb-2">No products found</h2>
          <p className="text-xs">Please check back later or contact support.</p>
        </div>
        
      </div>
    );
  }

  return (
    <>
      
      <main className="m-auto max-w-6xl px-4 pb-24">
        <h1 className="text-2xl font-semibold mt-4">All Products</h1>
        <ProductGrid products={products} />
      </main>
      
    </>
  );
}
