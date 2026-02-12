export const dynamic = "force-static";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
// [UI POLISH] Polish tampilan halaman About
export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-3xl py-16 px-4 bg-white rounded shadow mt-12">
        <h1 className="mb-6 text-3xl font-serif italic text-zinc-900">About FakeStore</h1>
        <p className="mb-4 text-zinc-600 text-lg">
          <span className="font-semibold text-zinc-800">FakeStore</span> is a fictional e-commerce platform built as part of a fullstack learning project using Next.js.
        </p>
        <p className="mb-4 text-zinc-500">
          This page is statically generated to demonstrate the use of <span className="font-semibold">Static Site Generation (SSG)</span> in Next.js App Router.
        </p>
        <div className="bg-zinc-50 border border-zinc-100 rounded p-4 mb-4">
          <p className="text-zinc-700 mb-1">The goal of this project is to:</p>
          <ul className="list-disc pl-6 text-zinc-600 text-sm">
            <li>Understand Next.js routing and navigation</li>
            <li>Practice data fetching strategies (CSR, SSR, SSG, ISR)</li>
            <li>Build reusable, component-based UI</li>
            <li>Implement authentication and state management</li>
          </ul>
        </div>
        <p className="text-xs text-zinc-400">Created for educational purposes only.</p>
      </main>
      <Footer />
    </>
  );
}
