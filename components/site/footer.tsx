const linkGroups = [
  {
    title: 'Shop',
    titleAr: 'المتجر',
    links: [
      { en: 'Bags', ar: 'الحقائب', href: '/shop/bags' },
      { en: 'Skincare', ar: 'العناية بالبشرة', href: '/shop/skincare' },
      { en: 'Shoes', ar: 'الأحذية', href: '/shop/shoes' },
      { en: 'Accessories', ar: 'الإكسسوارات', href: '/shop/accessories' },
    ],
  },
  {
    title: 'Company',
    titleAr: 'الشركة',
    links: [
      { en: 'Our story', ar: 'قصتنا', href: '/company/story' },
      { en: 'Stockists', ar: 'نقاط البيع', href: '/company/stockists' },
      { en: 'Journal', ar: 'المجلة', href: '/company/journal' },
      { en: 'Careers', ar: 'الوظائف', href: '/company/careers' },
    ],
  },
  {
    title: 'Support',
    titleAr: 'الدعم',
    links: [
      { en: 'Shipping', ar: 'الشحن', href: '/support/shipping' },
      { en: 'Returns', ar: 'الإرجاع', href: '/support/returns' },
      { en: 'Care guide', ar: 'دليل العناية', href: '/support/care-guide' },
      { en: 'Contact', ar: 'تواصل', href: '/support/contact' },
    ],
  },
];

export function Footer({ lang }: { lang: 'en' | 'ar' }) {
  const t = (en: string, ar: string) => (lang === 'ar' ? ar : en);

  return (
    <footer className="border-t border-stone-800 bg-stone-900 text-stone-300" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div>
          <p className="font-serif text-xl tracking-[0.2em] text-white uppercase">Nawra</p>
          <p className="mt-3 text-sm leading-relaxed text-stone-400">
            {t('Quietly beautiful things for everyday life.', 'أشياء جميلة وهادئة للحياة اليومية.')}
          </p>
        </div>
        {linkGroups.map((g) => (
          <div key={g.title}>
            <h3 className="text-sm font-medium text-white">{lang === 'ar' ? g.titleAr : g.title}</h3>
            <ul className="mt-4 space-y-2 text-sm text-stone-400">
              {g.links.map((l) => (
                <li key={l.en}>
                  <a href={l.href} className="transition-colors hover:text-white">
                    {lang === 'ar' ? l.ar : l.en}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-stone-800 py-6 text-center text-xs text-stone-500">
        © 2026 Nawra Boutique. {t('All rights reserved.', 'جميع الحقوق محفوظة.')}
      </div>
    </footer>
  );
}
