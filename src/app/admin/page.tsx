"use client";
import { Product } from "@/types/product";
import { API_URL } from "@/lib/api";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";


// [UI POLISH] Perbaikan tampilan admin, empty/error state, tombol delete, dan komentar penanda perubahan
export default function AdminDashboard() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const { register, handleSubmit, reset, setValue } = useForm({
    defaultValues: { title: '', price: '', description: '', category: '', image: '' },
  });

  useEffect(() => {
    setLoading(true);
    setError(null);
    fetch('/api/products?offset0&limit=20')
      .then((response) => {
        if (!response.ok) throw new Error('Failed to fetch products');
        return response.json();
      })
      .then(setProducts)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  function openCreateForm() {
    setShowForm(true);
    setEditing(null);
    reset({ title: '', price: '', description: '', category: '', image: '' });
  }

  function openEditForm(product: Product) {
    setShowForm(true);
    setEditing(product);
    setValue('title', product.title);
    setValue('price', String(product.price));
    setValue('description', product.description);
    setValue('category', String(product.category?.id || ''));
    setValue('image', product.images?.[0] || '');
  }

  async function onSubmit(data: any) {
    setError(null);
    try {
      const payload = {
        title: data.title,
        price: Number(data.price),
        description: data.description,
        categoryId: Number(data.category) || 1,
        images: [data.image],
      };
      let response: Response;
      let result: Product;
      if (editing) {
        response = await fetch(`${API_URL}/products/${editing.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (!response.ok) throw new Error('Failed to update product');
        result = await response.json();
        setProducts((prev) => prev.map((p) => (p.id === editing.id ? result : p)));
      } else {
        response = await fetch(`${API_URL}/products`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (!response.ok) throw new Error('Failed to create product');
        result = await response.json();
        setProducts((prev) => [result, ...prev]);
      }
      setShowForm(false);
    } catch (err: any) {
      setError(err.message);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm('Are you sure you want to delete this product?')) return;
    try {
      await fetch(`${API_URL}/products/${id}`, {
        method: 'DELETE',
      });
      setProducts((prev) => prev.filter((product) => product.id !== Number(id)));
    } catch (err: any) {
      setError('Failed to delete product');
    }
  }

  return (
    <div className="min-h-screen bg-zinc-50 flex">
      <aside className="w-64 bg-zinc-900 text-white p-8 space-y-12">
        <h2 className="font-serif italic text-2xl">Admin Console</h2>
        <nav className="space-y-4">
          {["Inventory", "Orders", "Customers", "Analytics"].map((item) => (
            <a key={item} href="#" className="block text-[10px] font-bold uppercase tracking-widest text-zinc-400 hover:text-white transition-colors">
              {item}
            </a>
          ))}
        </nav>
      </aside>

      <main className="flex-1 p-12 overflow-y-auto">
        <div className="flex justify-between items-end mb-12">
          <h1 className="text-4xl font-serif italic text-zinc-900">Dashboard Overview</h1>
          <button
            onClick={openCreateForm}
            className="bg-zinc-900 text-white px-6 py-2 text-[10px] font-black uppercase tracking-widest"
          >
            Add Product
          </button>
        </div>

        {/* Modal Form Create/Edit */}
        {showForm && (
          <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="bg-white p-8 rounded shadow max-w-md w-full space-y-4 relative"
            >
              <button type="button" onClick={() => setShowForm(false)} className="absolute right-4 top-4 text-zinc-400 hover:text-zinc-900">✕</button>
              <h2 className="text-lg font-bold mb-2">{editing ? 'Edit Product' : 'Add Product'}</h2>
              <input {...register('title', { required: true })} placeholder="Title" className="w-full border px-3 py-2 rounded" />
              <input {...register('price', { required: true })} placeholder="Price" type="number" className="w-full border px-3 py-2 rounded" />
              <input {...register('image', { required: true })} placeholder="Image URL" className="w-full border px-3 py-2 rounded" />
              <input {...register('category', { required: true })} placeholder="Category ID" type="number" className="w-full border px-3 py-2 rounded" />
              <textarea {...register('description', { required: true })} placeholder="Description" className="w-full border px-3 py-2 rounded" />
              <button type="submit" className="w-full bg-zinc-900 text-white py-2 rounded font-bold mt-2">{editing ? 'Update' : 'Create'}</button>
              {error && <div className="text-red-500 text-xs mt-2">{error}</div>}
            </form>
          </div>
        )}

        

        {/* [LOADING/ERROR] State */}
        {loading && <div className="text-center text-zinc-400">Loading products...</div>}
        {error && <div className="text-center text-red-500 mb-4">{error}</div>}

        {/* [EMPTY STATE] */}
        {!loading && products.length === 0 && !error && (
          <div className="text-center text-zinc-400">No products found.</div>
        )}

        {!loading && products.length > 0 && (
          <div className="mt-12 bg-white border border-zinc-200 rounded-sm overflow-hidden">
            <table className="w-full text-left text-xs uppercase tracking-widest">
              <thead className="bg-zinc-50 border-b border-zinc-200 font-black">
                <tr>
                  <th className="p-4">ID</th>
                  <th className="p-4">Product</th>
                  <th className="p-4 text-right">Price</th>
                  <th className="p-4">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {products.map((product) => (
                  <tr key={product.id}>
                    <td className="p-4 font-serif italic normal-case text-base">{product.id}</td>
                    <td className="p-4 text-emerald-600">{product.title}</td>
                    <td className="p-4 text-right">${product.price}</td>
                    <td className="p-4 text-red-500 flex gap-2">
                      <button
                        onClick={() => openEditForm(product)}
                        className="hover:underline text-xs text-blue-500"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(product.id.toString())}
                        className="hover:underline text-xs"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}
