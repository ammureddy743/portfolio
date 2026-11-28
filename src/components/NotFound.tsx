import React from 'react';
import { ArrowLeft, Home } from 'lucide-react';

export const NotFound: React.FC = () => (
  <main className="not-found-layout min-h-screen flex items-center justify-center px-6 py-16">
    <section className="figma-card w-full max-w-4xl min-h-[420px] flex flex-col items-center justify-center text-center relative overflow-hidden">
      <span className="text-8xl sm:text-9xl font-black tracking-tight text-[#3A332D]">404</span>
      <p className="text-orange-500 font-semibold mt-2">Oops! Page not found</p>
      <p className="text-zinc-500 text-sm mt-3 max-w-md">The page you’re looking for may have moved or the address may be incorrect.</p>
      <a href="./" className="btn-orange mt-7 inline-flex items-center gap-2"><Home size={16} /> Back to home</a>
    </section>
  </main>
);
