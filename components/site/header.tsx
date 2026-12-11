'use client';

import { useState } from 'react';
import { ShoppingBag, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart, cartCount, setCartOpen } from '@/lib/cart';

export function Header({ lang, setLang }: { lang: 'en' | 'ar'; setLang: (l: 'en' | 'ar') => void }) {
  const { items } = useCart();
  const count = cartCount(items);

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/70 bg-[#FAF7F2]/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="/" className="font-serif text-xl tracking-[0.2em] text-stone-800 uppercase">
          Nawra
        </a>
        <nav className="hidden gap-8 text-sm text-stone-600 md:flex">
          <a href="/#products" className="transition-colors hover:text-stone-900">
            {lang === 'ar' ? 'المنتجات' : 'Products'}
          </a>
          <a href="/#about" className="transition-colors hover:text-stone-900">
            {lang === 'ar' ? 'قصتنا' : 'About'}
          </a>
          <a href="/#contact" className="transition-colors hover:text-stone-900">
            {lang === 'ar' ? 'تواصل' : 'Contact'}
          </a>
        </nav>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
            className="gap-1.5 text-stone-600"
          >
            <Globe className="h-4 w-4" />
            {lang === 'ar' ? 'EN' : 'ع'}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setCartOpen(true)}
            className="relative text-stone-700"
            aria-label={lang === 'ar' ? 'سلة التسوق' : 'Cart'}
          >
            <ShoppingBag className="h-5 w-5" />
            {count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-amber-800 text-[10px] font-medium text-white">
                {count}
              </span>
            )}
          </Button>
        </div>
      </div>
    </header>
  );
}
