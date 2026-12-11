export function Hero({ lang }: { lang: 'en' | 'ar' }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#F3EDE4] to-[#FAF7F2]" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <div className="mx-auto flex max-w-6xl flex-col items-center px-4 py-20 text-center sm:px-6 sm:py-28">
        <span className="mb-6 rounded-full border border-amber-800/20 bg-white/60 px-4 py-1 text-xs tracking-[0.15em] text-amber-900 uppercase">
          {lang === 'ar' ? 'مجموعة جديدة' : 'New Collection'}
        </span>
        <h1 className="max-w-2xl font-serif text-4xl leading-tight text-stone-800 sm:text-6xl">
          {lang === 'ar' ? 'جمال هادئ، مصنوع ببساطة' : 'Quiet beauty, made simply'}
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-stone-600 sm:text-lg">
          {lang === 'ar'
            ? 'قطع مختارة بعناية للحقائب والعناية بالبشرة وأسلوب الحياة — مصممة لتدوم طويلاً وتُحب كل يوم.'
            : 'Carefully curated pieces for bags, skincare, and slow living — designed to last and to be loved every day.'}
        </p>
        <a
          href="#products"
          className="mt-10 rounded-full bg-stone-800 px-8 py-3 text-sm tracking-wide text-white transition-colors hover:bg-stone-700"
        >
          {lang === 'ar' ? 'تسوقي المجموعة' : 'Shop the collection'}
        </a>
      </div>
    </section>
  );
}
