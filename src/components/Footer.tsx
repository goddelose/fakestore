import React from "react";

// [UI POLISH] Polish tampilan Footer
const Footer = () => {
  return (
    <footer className="mt-24 border-t border-zinc-200 bg-zinc-50">
      <div className="mx-auto max-w-6xl px-4 py-10 text-xs text-zinc-500 flex flex-col md:flex-row items-center justify-between gap-2">
        <span>© 2026 <span className="font-semibold text-zinc-700">FakeStore</span>. All rights reserved.</span>
        <span>
          Built with <a href="https://nextjs.org/" className="underline hover:text-zinc-700" target="_blank" rel="noopener noreferrer">Next.js</a>
        </span>
      </div>
    </footer>
  );
};

export default Footer;
