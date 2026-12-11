import { Leaf, Heart, Package } from 'lucide-react';

export function About({ lang }: { lang: 'en' | 'ar' }) {
  const t = (en: string, ar: string) => (lang === 'ar' ? ar : en);

  const values = [
    {
      icon: Leaf,
      title: t('Mindful materials', 'مواد مسؤولة'),
      body: t('Leather from certified tanneries and skincare formulas that skip the harsh stuff.', 'جلد من مدابغ معتمدة وتركيبات عناية لطيفة وخالية من المكونات القاسية.'),
    },
    {
      icon: Heart,
      title: t('Made to keep', 'تصاميم تدوم'),
      body: t('Small batches, classic shapes, and stitches that are meant to be repaired — not replaced.', 'دفعات صغيرة وتصاميم كلاسيكية يمكن ترميمها لا استبدالها.'),
    },
    {
      icon: Package,
      title: t('Delivered with care', 'تغليف وتوصيل بعناية'),
      body: t('Plastic-free packaging on every order, shipped within two working days.', 'تغليف خالٍ من البلاستيك في كل طلب، وشحن خلال يومي عمل.'),
    },
  ];

  return (
    <section id="about" className="bg-[#F3EDE4] py-16" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 text-center">
          <h2 className="font-serif text-3xl text-stone-800 sm:text-4xl">
            {t('Our story', 'قصتنا')}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-stone-600">
            {t(
              'Nawra began in a small studio with one idea: fewer, better things. Every piece we stock is chosen slowly, tested daily, and loved before it ever reaches you.',
              'بدأت "نورة" في استوديو صغير بفكرة واحدة: قطع أقل بجودة أعلى. كل قطعة نختارها بعناية ونجرربها يومياً قبل أن تصل إليك.'
            )}
          </p>
        </div>
        <div className="grid gap-8 sm:grid-cols-3">
          {values.map((v) => (
            <div key={v.title} className="rounded-2xl bg-white/70 p-6 text-center">
              <v.icon className="mx-auto h-7 w-7 text-amber-800" />
              <h3 className="mt-4 font-medium text-stone-800">{v.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">{v.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
