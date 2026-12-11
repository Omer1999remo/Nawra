'use client';

import { ReactNode } from 'react';
import { Toaster } from 'sonner';
import { Header } from '@/components/site/header';
import { Footer } from '@/components/site/footer';
import { CartDrawer } from '@/components/site/cart-drawer';

export function PageFrame({
  children,
  lang,
  setLang,
}: {
  children: ReactNode;
  lang: 'en' | 'ar';
  setLang: (lang: 'en' | 'ar') => void;
}) {

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-stone-800">
      <Header lang={lang} setLang={setLang} />
      <main>{children}</main>
      <Footer lang={lang} />
      <CartDrawer lang={lang} />
      <Toaster position="top-center" richColors />
    </div>
  );
}
