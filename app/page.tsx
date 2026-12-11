'use client';

import { useState } from 'react';
import { Toaster } from 'sonner';
import { Header } from '@/components/site/header';
import { Hero } from '@/components/site/hero';
import { ProductGrid } from '@/components/site/product-grid';
import { About } from '@/components/site/about';
import { Newsletter } from '@/components/site/newsletter';
import { Footer } from '@/components/site/footer';
import { CartDrawer } from '@/components/site/cart-drawer';

export default function Home() {
  const [lang, setLang] = useState<'en' | 'ar'>('en');

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-stone-800">
      <Header lang={lang} setLang={setLang} />
      <main>
        <Hero lang={lang} />
        <ProductGrid lang={lang} />
        <About lang={lang} />
        <Newsletter lang={lang} />
      </main>
      <Footer lang={lang} />
      <CartDrawer lang={lang} />
      <Toaster position="top-center" richColors />
    </div>
  );
}
