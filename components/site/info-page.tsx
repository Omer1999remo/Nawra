'use client';

import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react';
import { useState } from 'react';
import { PageFrame } from '@/components/site/page-frame';

export type InfoPageSlug = 'story' | 'stockists' | 'journal' | 'careers' | 'shipping' | 'returns' | 'care-guide' | 'contact';

type PageCopy = {
  eyebrow: string;
  eyebrowAr: string;
  title: string;
  titleAr: string;
  intro: string;
  introAr: string;
  sections: { title: string; titleAr: string; body: string; bodyAr: string }[];
};

const pageCopy: Record<InfoPageSlug, PageCopy> = {
  story: {
    eyebrow: 'The Nawra story',
    eyebrowAr: 'قصة نورة',
    title: 'Fewer, better things.',
    titleAr: 'قطع أقل، بجودة أفضل.',
    intro: 'Nawra started with a simple belief: the things we live with should feel as good as the way we live. We look for thoughtful materials, quiet details, and pieces that become part of your everyday rituals.',
    introAr: 'بدأت نورة بإيمان بسيط: الأشياء التي نعيش معها يجب أن تشبه أسلوب حياتنا. نبحث عن خامات مدروسة وتفاصيل هادئة وقطع تصبح جزءاً من طقوسك اليومية.',
    sections: [
      { title: 'Chosen slowly', titleAr: 'نختار بتأنٍ', body: 'Every collection is edited by hand. We would rather offer a small selection we truly love than fill a shelf with things that do not last.', bodyAr: 'نختار كل مجموعة بعناية. نفضل تقديم تشكيلة صغيرة نحبها حقاً على ملء الرفوف بقطع لا تدوم.' },
      { title: 'Designed for daily life', titleAr: 'مصممة للحياة اليومية', body: 'Our shapes are relaxed, useful, and easy to live with — the kind of pieces that look better with a little wear.', bodyAr: 'تصاميمنا مريحة وعملية وسهلة الاستخدام — قطع تزداد جمالاً مع الوقت.' },
      { title: 'A softer pace', titleAr: 'إيقاع أكثر هدوءاً', body: 'Nawra is a reminder to buy with intention, care for what you have, and leave room for the things that matter.', bodyAr: 'نورة تذكير بالشراء بوعي والعناية بما نملك وترك مساحة لما يهم حقاً.' },
    ],
  },
  stockists: {
    eyebrow: 'Find Nawra',
    eyebrowAr: 'تجدي نورة',
    title: 'Come say hello in person.',
    titleAr: 'تعالي لزيارتنا.',
    intro: 'Our collection is available online and through a small circle of independent spaces that share our love of considered design.',
    introAr: 'تتوفر مجموعتنا عبر الإنترنت ومن خلال مجموعة مختارة من المتاجر المستقلة التي تشاركنا حب التصميم المدروس.',
    sections: [
      { title: 'Riyadh', titleAr: 'الرياض', body: 'Nawra Studio — Al Olaya district. Open Saturday to Thursday, 10:00–20:00.', bodyAr: 'استوديو نورة — حي العليا. مفتوح من السبت إلى الخميس، 10:00–20:00.' },
      { title: 'Jeddah', titleAr: 'جدة', body: 'The Edit — Al Rawdah. A rotating selection of bags and home pieces.', bodyAr: 'ذا إديت — الروضة. تشكيلة متجددة من الحقائب وقطع المنزل.' },
      { title: 'Visit by appointment', titleAr: 'الزيارة بموعد', body: 'For private shopping or wholesale enquiries, reach out and our small team will help.', bodyAr: 'للتسوق الخاص أو استفسارات الجملة، تواصلي معنا وسيساعدك فريقنا.' },
    ],
  },
  journal: {
    eyebrow: 'From the journal',
    eyebrowAr: 'من المجلة',
    title: 'Notes on a slower life.',
    titleAr: 'ملاحظات عن حياة أهدأ.',
    intro: 'A growing collection of practical guides, studio notes, and small ways to make the everyday feel more considered.',
    introAr: 'مجموعة متجددة من الأدلة العملية وملاحظات الاستوديو وطرق بسيطة لجعل يومك أكثر هدوءاً وجمالاً.',
    sections: [
      { title: 'The art of the everyday bag', titleAr: 'فن الحقيبة اليومية', body: 'How to choose a bag that works hard, ages well, and still feels like you.', bodyAr: 'كيف تختارين حقيبة عملية وتزداد جمالاً مع الوقت وتشبه أسلوبك.' },
      { title: 'A five-minute evening ritual', titleAr: 'طقس مسائي لخمس دقائق', body: 'A simple skincare reset for the end of a long day.', bodyAr: 'روتين عناية بسيط لنهاية يوم طويل.' },
      { title: 'Care is part of the design', titleAr: 'العناية جزء من التصميم', body: 'The small habits that help your favourite pieces stay beautiful for longer.', bodyAr: 'عادات صغيرة تساعد قطعك المفضلة على البقاء جميلة لفترة أطول.' },
    ],
  },
  careers: {
    eyebrow: 'Work with us',
    eyebrowAr: 'انضمي إلينا',
    title: 'Make beautiful things matter.',
    titleAr: 'اصنعي أشياء ذات معنى.',
    intro: 'We are a small, thoughtful team building a more intentional way to shop. If you care about good design, kind service, and doing more with less, we would love to hear from you.',
    introAr: 'نحن فريق صغير ومدروس نبني طريقة أكثر وعياً للتسوق. إذا كنت تهتمين بالتصميم الجيد والخدمة اللطيفة وإنجاز المزيد بموارد أقل، يسعدنا التعرف عليك.',
    sections: [
      { title: 'What we value', titleAr: 'ما نقدّره', body: 'Curiosity, craft, clear communication, and a generous approach to working together.', bodyAr: 'الفضول والحرفية والتواصل الواضح وروح التعاون.' },
      { title: 'Our way of working', titleAr: 'طريقة عملنا', body: 'Small teams, calm mornings, honest feedback, and room to take ownership.', bodyAr: 'فرق صغيرة وصباحات هادئة وملاحظات صادقة ومساحة لتحمل المسؤولية.' },
      { title: 'Say hello', titleAr: 'تواصلي معنا', body: 'Tell us what you do well and what you would love to build with us.', bodyAr: 'أخبرينا بما تجيدينه وما تحبين بناءه معنا.' },
    ],
  },
  shipping: {
    eyebrow: 'Shipping & delivery',
    eyebrowAr: 'الشحن والتوصيل',
    title: 'A smooth journey to your door.',
    titleAr: 'رحلة سلسة إلى بابك.',
    intro: 'Every order is wrapped with care and prepared within two business days. We will keep the delivery experience as calm and clear as the rest of Nawra.',
    introAr: 'يتم تغليف كل طلب بعناية وتجهيزه خلال يومي عمل. نحرص على أن تكون تجربة التوصيل هادئة وواضحة مثل كل ما نقدمه في نورة.',
    sections: [
      { title: 'Delivery times', titleAr: 'أوقات التوصيل', body: 'Standard delivery takes 2–4 business days after dispatch. You will receive a confirmation after placing your order.', bodyAr: 'يستغرق التوصيل العادي 2–4 أيام عمل بعد الشحن. ستصلك رسالة تأكيد بعد إتمام الطلب.' },
      { title: 'Shipping fees', titleAr: 'رسوم الشحن', body: 'Shipping is free on orders over $100. A delivery fee is shown clearly during checkout for smaller orders.', bodyAr: 'الشحن مجاني للطلبات فوق 100$. تظهر رسوم التوصيل بوضوح أثناء إتمام الطلبات الأصغر.' },
      { title: 'Need an update?', titleAr: 'تحتاجين إلى تحديث؟', body: 'Keep your order number handy and reach out through our contact page for help.', bodyAr: 'احتفظي برقم طلبك وتواصلي معنا من خلال صفحة التواصل للمساعدة.' },
    ],
  },
  returns: {
    eyebrow: 'Returns & exchanges',
    eyebrowAr: 'الإرجاع والاستبدال',
    title: 'Room to change your mind.',
    titleAr: 'لديك مساحة لتغيير رأيك.',
    intro: 'We want every Nawra piece to feel right. If it does not, you can request a return within 14 days of delivery as long as it is unused and in its original condition.',
    introAr: 'نريد أن تشعرك كل قطعة من نورة بأنها مناسبة لك. إذا لم تكن كذلك، يمكنك طلب الإرجاع خلال 14 يوماً من التوصيل ما دامت غير مستخدمة وبحالته الأصلية.',
    sections: [
      { title: 'Start a return', titleAr: 'ابدئي الإرجاع', body: 'Include your order number and the reason for your return so our team can guide you through the next step.', bodyAr: 'أرسلي رقم طلبك وسبب الإرجاع ليتمكن فريقنا من إرشادك للخطوة التالية.' },
      { title: 'Condition matters', titleAr: 'حالة المنتج مهمة', body: 'Items must be unused, unwashed, and returned with their packaging and tags attached.', bodyAr: 'يجب أن تكون القطع غير مستخدمة وغير مغسولة ومع التغليف والبطاقات.' },
      { title: 'Refunds', titleAr: 'المبالغ المستردة', body: 'Once approved, refunds are issued for the item value. Original delivery fees are not refundable.', bodyAr: 'بعد الموافقة، يتم رد قيمة المنتج. رسوم التوصيل الأصلية غير قابلة للاسترداد.' },
    ],
  },
  'care-guide': {
    eyebrow: 'Care guide',
    eyebrowAr: 'دليل العناية',
    title: 'Keep good things good.',
    titleAr: 'حافظي على جمال قطعك.',
    intro: 'A little attention goes a long way. These simple habits help your Nawra pieces age beautifully and stay part of your daily life.',
    introAr: 'القليل من العناية يصنع فرقاً كبيراً. تساعد هذه العادات البسيطة قطع نورة على الاحتفاظ بجمالها لتبقى جزءاً من حياتك اليومية.',
    sections: [
      { title: 'Leather', titleAr: 'الجلد', body: 'Keep leather away from prolonged moisture and direct heat. Wipe gently with a soft cloth and store it filled to keep its shape.', bodyAr: 'أبعدي الجلد عن الرطوبة والحرارة المباشرة. امسحيه بلطف بقطعة قماش ناعمة واحفظيه محشواً للحفاظ على شكله.' },
      { title: 'Skincare', titleAr: 'العناية بالبشرة', body: 'Close bottles after use and keep them somewhere cool and dry, away from direct sunlight.', bodyAr: 'أغلقي العبوات بعد الاستخدام واحفظيها في مكان بارد وجاف بعيداً عن الشمس المباشرة.' },
      { title: 'Textiles', titleAr: 'الأقمشة', body: 'Follow the care label and spot clean first. Let knit pieces rest between wears to help them keep their shape.', bodyAr: 'اتبعي تعليمات العناية ونظفي البقع أولاً. اتركي قطع التريكو ترتاح بين الاستخدامات لتحافظ على شكلها.' },
    ],
  },
  contact: {
    eyebrow: 'Get in touch',
    eyebrowAr: 'تواصلي معنا',
    title: 'We are here to help.',
    titleAr: 'نحن هنا للمساعدة.',
    intro: 'Whether you have a question about a piece, an order, or a future collaboration, our small team will get back to you with care.',
    introAr: 'سواء كان لديك سؤال عن قطعة أو طلب أو تعاون مستقبلي، سيتواصل معك فريقنا الصغير بعناية.',
    sections: [
      { title: 'Order questions', titleAr: 'أسئلة الطلبات', body: 'Keep your order number ready and include it in your message so we can help quickly.', bodyAr: 'احتفظي برقم طلبك وأرفقيه في رسالتك لنتمكن من مساعدتك بسرعة.' },
      { title: 'Studio hours', titleAr: 'ساعات الاستوديو', body: 'Saturday–Thursday, 10:00–20:00. We respond to messages within one business day.', bodyAr: 'السبت–الخميس، 10:00–20:00. نجيب على الرسائل خلال يوم عمل واحد.' },
      { title: 'A thoughtful note', titleAr: 'رسالة مدروسة', body: 'For the quickest response, tell us what you need help with and how we can reach you.', bodyAr: 'للحصول على رد سريع، أخبرينا بما تحتاجين إليه وكيف يمكننا التواصل معك.' },
    ],
  },
};

export function InfoPage({ slug }: { slug: InfoPageSlug }) {
  const [lang, setLang] = useState<'en' | 'ar'>('en');
  const copy = pageCopy[slug];

  return (
    <PageFrame lang={lang} setLang={setLang}>
      <div dir={lang === 'ar' ? 'rtl' : 'ltr'}>
        <section className="bg-gradient-to-b from-[#F3EDE4] to-[#FAF7F2] px-4 py-16 sm:px-6 sm:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <Link href="/" className="inline-flex items-center gap-2 text-sm text-stone-500 transition-colors hover:text-stone-800">
              <ArrowLeft className="h-4 w-4" />
              {lang === 'ar' ? 'العودة إلى الرئيسية' : 'Back to home'}
            </Link>
            <p className="mt-10 text-xs tracking-[0.2em] text-amber-900 uppercase">{lang === 'ar' ? copy.eyebrowAr : copy.eyebrow}</p>
            <h1 className="mt-4 font-serif text-4xl leading-tight text-stone-800 sm:text-6xl">{lang === 'ar' ? copy.titleAr : copy.title}</h1>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-stone-600 sm:text-lg">{lang === 'ar' ? copy.introAr : copy.intro}</p>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="grid gap-5 md:grid-cols-3">
            {copy.sections.map((section) => (
              <article key={section.title} className="rounded-2xl border border-stone-200/70 bg-white p-6 shadow-sm">
                <Check className="h-6 w-6 text-amber-800" />
                <h2 className="mt-5 font-serif text-2xl text-stone-800">{lang === 'ar' ? section.titleAr : section.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-stone-600">{lang === 'ar' ? section.bodyAr : section.body}</p>
              </article>
            ))}
          </div>
          <Link href="/" className="mx-auto mt-12 flex w-fit items-center gap-2 rounded-full bg-stone-800 px-6 py-3 text-sm text-white transition-colors hover:bg-amber-800">
            {lang === 'ar' ? 'استكشفي المجموعة' : 'Explore the collection'}
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </section>
      </div>
    </PageFrame>
  );
}
