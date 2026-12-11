'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { products, categories, type Product } from '@/lib/products';
import { addToCart } from '@/lib/cart';

function ProductCard({ product, lang }: { product: Product; lang: 'en' | 'ar' }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-stone-200/70 bg-white shadow-sm transition-shadow hover:shadow-md">
      <div className="relative aspect-square overflow-hidden bg-stone-100">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.image}
          alt={lang === 'ar' ? product.nameAr : product.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        {product.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[11px] tracking-wide text-amber-900">
            {lang === 'ar' ? product.badgeAr : product.badge}
          </span>
        )}
      </div>
      <div className="p-4" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
        <h3 className="font-medium text-stone-800">{lang === 'ar' ? product.nameAr : product.name}</h3>
        <p className="mt-1 line-clamp-2 min-h-10 text-sm text-stone-500">
          {lang === 'ar' ? product.descriptionAr : product.description}
        </p>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-lg text-stone-800">${product.price}</span>
          <button
            onClick={() =>
              addToCart({
                id: product.id,
                name: product.name,
                nameAr: product.nameAr,
                price: product.price,
                image: product.image,
              })
            }
            className="flex h-9 w-9 items-center justify-center rounded-full bg-stone-800 text-white transition-colors hover:bg-amber-800"
            aria-label={lang === 'ar' ? 'أضف إلى السلة' : 'Add to cart'}
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
      </div>
    </article>
  );
}

export function ProductGrid({ lang, initialCategory = 'all' }: { lang: 'en' | 'ar'; initialCategory?: string }) {
  const [category, setCategory] = useState(initialCategory);
  const visible = category === 'all' ? products : products.filter((p) => p.category === category);

  return (
    <section id="products" className="mx-auto max-w-6xl px-4 py-16 sm:px-6" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <div className="mb-10 text-center">
        <h2 className="font-serif text-3xl text-stone-800 sm:text-4xl">
          {lang === 'ar' ? 'تسوقي حسب الفئة' : 'Shop by category'}
        </h2>
        <p className="mt-3 text-stone-500">
          {lang === 'ar' ? 'قطع مختارة بعناية، بكميات محدودة.' : 'A tight edit of pieces, made in small batches.'}
        </p>
      </div>

      <div className="mb-10 flex flex-wrap justify-center gap-2">
        {categories.map((c) => (
          <button
            key={c.id}
            onClick={() => setCategory(c.id)}
            className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
              category === c.id
                ? 'border-stone-800 bg-stone-800 text-white'
                : 'border-stone-300 bg-transparent text-stone-600 hover:border-stone-800 hover:text-stone-800'
            }`}
          >
            {lang === 'ar' ? c.labelAr : c.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {visible.map((p) => (
          <ProductCard key={p.id} product={p} lang={lang} />
        ))}
      </div>
    </section>
  );
}
