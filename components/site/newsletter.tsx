'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import { subscribeEmail } from '@/lib/mock-api';

export function Newsletter({ lang }: { lang: 'en' | 'ar' }) {
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(false);

  const t = (en: string, ar: string) => (lang === 'ar' ? ar : en);

  async function subscribe() {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error(t('Please enter a valid email', 'يرجى إدخال بريد إلكتروني صحيح'));
      return;
    }
    setBusy(true);
    const result = subscribeEmail(email);
    setBusy(false);
    if (result === 'duplicate') {
      toast.info(t('You are already on the list', 'أنت مشترك بالفعل'));
      return;
    }
    setEmail('');
    toast.success(t('Welcome to the list!', 'أهلاً بك في قائمتنا!'));
  }

  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 py-16 sm:px-6" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <div className="rounded-3xl bg-stone-800 px-6 py-14 text-center sm:px-12">
        <h2 className="font-serif text-3xl text-white sm:text-4xl">
          {t('Letters from the studio', 'رسائل من الاستوديو')}
        </h2>
        <p className="mx-auto mt-3 max-w-md text-stone-300">
          {t(
            'New arrivals, small-batch drops, and the occasional note — a couple of times a month.',
            'الوصولات الجديدة والدفعات المحدودة ورسائل قصيرة من حين لآخر — مرتين في الشهر.'
          )}
        </p>
        <div className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && subscribe()}
            type="email"
            dir="ltr"
            placeholder={t('you@example.com', 'you@example.com')}
            className="flex-1 rounded-full border border-stone-600 bg-stone-700/60 px-5 py-3 text-sm text-white placeholder:text-stone-400 outline-none focus:border-amber-300"
          />
          <button
            onClick={subscribe}
            disabled={busy}
            className="rounded-full bg-amber-200 px-7 py-3 text-sm font-medium text-stone-900 transition-colors hover:bg-amber-100 disabled:opacity-60"
          >
            {busy ? t('Joining…', 'جارٍ الاشتراك…') : t('Join the list', 'انضمي للقائمة')}
          </button>
        </div>
      </div>
    </section>
  );
}
