'use client';

import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { PageFrame } from '@/components/site/page-frame';
import { ProductGrid } from '@/components/site/product-grid';
import { categories } from '@/lib/products';

export function CategoryPage({ category }: { category: string }) {
  const [lang, setLang] = useState<'en' | 'ar'>('en');
  const current = categories.find((item) => item.id === category);

  if (!current) return null;

  return (
    <PageFrame lang={lang} setLang={setLang}>
      <div dir={lang === 'ar' ? 'rtl' : 'ltr'}>
        <section className="bg-gradient-to-b from-[#F3EDE4] to-[#FAF7F2] px-4 py-16 text-center sm:px-6 sm:py-20">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-stone-500 transition-colors hover:text-stone-800">
            <ArrowLeft className="h-4 w-4" />
            {lang === 'ar' ? 'العودة إلى الرئيسية' : 'Back to home'}
          </Link>
          <p className="mt-8 text-xs tracking-[0.2em] text-amber-900 uppercase">
            {lang === 'ar' ? 'تشكيلة نورة' : 'The Nawra edit'}
          </p>
          <h1 className="mt-4 font-serif text-4xl text-stone-800 sm:text-5xl">
            {lang === 'ar' ? current.labelAr : current.label}
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-stone-600">
            {lang === 'ar'
              ? 'اكتشفي قطعاً مختارة بعناية لتضيف لمسة جميلة إلى أيامك.'
              : 'Discover a considered selection of pieces to bring a little beauty to every day.'}
          </p>
        </section>
        <ProductGrid lang={lang} initialCategory={category} />
      </div>
    </PageFrame>
  );
}
