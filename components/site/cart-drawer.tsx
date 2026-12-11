'use client';

import { useState } from 'react';
import { X, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { toast } from 'sonner';
import { useCart, updateQuantity, removeFromCart, setCartOpen, clearCart, cartTotal } from '@/lib/cart';
import { saveOrder } from '@/lib/mock-api';

export function CartDrawer({ lang }: { lang: 'en' | 'ar' }) {
  const { items, open } = useCart();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [placing, setPlacing] = useState(false);
  const [done, setDone] = useState(false);
  const [confirmation, setConfirmation] = useState<{
    id: number;
    name: string;
    address: string;
    city: string;
    total: number;
  } | null>(null);

  const total = cartTotal(items);

  async function placeOrder() {
    if (!name.trim() || !phone.trim() || !address.trim() || !city.trim()) {
      toast.error(lang === 'ar' ? 'يرجى إدخال بيانات التوصيل كاملة' : 'Please enter all delivery details');
      return;
    }
    setPlacing(true);
    const order = saveOrder({
      customerName: name.trim(),
      customerPhone: phone.trim(),
      deliveryAddress: address.trim(),
      city: city.trim(),
      items: items.map((i) => ({
        id: i.product.id,
        name: i.product.name,
        price: i.product.price,
        quantity: i.quantity,
      })),
      totalAmount: total,
    });
    setPlacing(false);
    setConfirmation({
      id: order.id,
      name: order.customerName,
      address: order.deliveryAddress,
      city: order.city,
      total: order.totalAmount,
    });
    clearCart();
    setDone(true);
    toast.success(lang === 'ar' ? 'تم استلام طلبك' : 'Order received');
  }

  function close() {
    setCartOpen(false);
    setTimeout(() => {
      setDone(false);
      setConfirmation(null);
    }, 300);
  }

  const t = (en: string, ar: string) => (lang === 'ar' ? ar : en);

  return (
    <>
      {/* backdrop */}
      <div
        onClick={close}
        className={`fixed inset-0 z-40 bg-stone-900/40 transition-opacity duration-300 ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />
      {/* panel */}
      <aside
        dir={lang === 'ar' ? 'rtl' : 'ltr'}
        className={`fixed inset-y-0 z-50 flex w-full max-w-md flex-col bg-[#FAF7F2] shadow-xl transition-transform duration-300 ease-out ${
          open ? 'translate-x-0' : '-translate-x-full'
        } left-0`}
      >
        <div className="flex items-center justify-between border-b border-stone-200 px-5 py-4">
          <h2 className="font-serif text-lg text-stone-800">{t('Your bag', 'حقيبتك')}</h2>
          <button onClick={close} className="rounded-full p-1.5 text-stone-500 hover:bg-stone-200" aria-label={t('Close', 'إغلاق')}>
            <X className="h-5 w-5" />
          </button>
        </div>

        {done ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-8 text-center">
            <ShoppingBag className="h-10 w-10 text-amber-800" />
            <p className="font-serif text-xl text-stone-800">{t('Order confirmed', 'تم تأكيد الطلب')}</p>
            <p className="text-sm text-stone-500">
              {t(`Thank you, ${confirmation?.name}. Your order #${String(confirmation?.id).padStart(4, '0')} is confirmed.`, `شكراً لك ${confirmation?.name}. تم تأكيد طلبك رقم ${String(confirmation?.id).padStart(4, '0')}.`)}
            </p>
            <div className="w-full rounded-xl border border-stone-200 bg-white p-4 text-left text-sm text-stone-600" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
              <p className="font-medium text-stone-800">{t('Delivery details', 'تفاصيل التوصيل')}</p>
              <p className="mt-2">{confirmation?.address}</p>
              <p>{confirmation?.city}</p>
              <p className="mt-2">{t('Estimated delivery: 2–4 business days', 'التوصيل المتوقع: خلال 2–4 أيام عمل')}</p>
              <p className="mt-2 font-medium text-stone-800">{t('Order total', 'إجمالي الطلب')}: ${confirmation?.total}</p>
            </div>
            <button onClick={close} className="mt-4 rounded-full bg-stone-800 px-6 py-2 text-sm text-white hover:bg-stone-700">
              {t('Continue shopping', 'متابعة التسوق')}
            </button>
          </div>
        ) : items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 text-center">
            <ShoppingBag className="h-10 w-10 text-stone-300" />
            <p className="text-stone-500">{t('Your bag is empty', 'حقيبتك فارغة')}</p>
          </div>
        ) : (
          <>
            <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
              {items.map((i) => (
                <div key={i.product.id} className="flex gap-3 rounded-xl border border-stone-200 bg-white p-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={i.product.image} alt="" className="h-20 w-20 rounded-lg object-cover" />
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-sm font-medium text-stone-800">
                        {lang === 'ar' ? i.product.nameAr : i.product.name}
                      </span>
                      <button
                        onClick={() => removeFromCart(i.product.id)}
                        className="text-stone-400 hover:text-red-600"
                        aria-label={t('Remove', 'حذف')}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="mt-auto flex items-center justify-between">
                      <div className="flex items-center gap-2 rounded-full border border-stone-200 px-2 py-0.5">
                        <button onClick={() => updateQuantity(i.product.id, i.quantity - 1)} aria-label={t('Decrease', 'تقليل')}>
                          <Minus className="h-3.5 w-3.5 text-stone-600" />
                        </button>
                        <span className="min-w-4 text-center text-sm">{i.quantity}</span>
                        <button onClick={() => updateQuantity(i.product.id, i.quantity + 1)} aria-label={t('Increase', 'زيادة')}>
                          <Plus className="h-3.5 w-3.5 text-stone-600" />
                        </button>
                      </div>
                      <span className="text-sm text-stone-700">${i.product.price * i.quantity}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-3 border-t border-stone-200 px-5 py-4">
              <div className="rounded-xl bg-[#F3EDE4] px-4 py-3 text-sm text-stone-600">
                <p className="font-medium text-stone-800">{t('Shipping details', 'تفاصيل الشحن')}</p>
                <p className="mt-1">{t('Delivery in 2–4 business days. Free shipping on orders over $100.', 'التوصيل خلال 2–4 أيام عمل. شحن مجاني للطلبات فوق 100$.')}</p>
              </div>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t('Full name', 'الاسم الكامل')}
                className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm outline-none focus:border-stone-800"
              />
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder={t('Phone number', 'رقم الهاتف')}
                type="tel"
                dir="ltr"
                className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm outline-none focus:border-stone-800"
              />
              <input
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder={t('Street address', 'عنوان الشارع')}
                className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm outline-none focus:border-stone-800"
              />
              <input
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder={t('City', 'المدينة')}
                className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm outline-none focus:border-stone-800"
              />
              <div className="flex items-center justify-between text-sm text-stone-700">
                <span>{t('Total', 'الإجمالي')}</span>
                <span className="font-medium">${total}</span>
              </div>
              <button
                onClick={placeOrder}
                disabled={placing}
                className="w-full rounded-full bg-stone-800 py-3 text-sm text-white transition-colors hover:bg-amber-800 disabled:opacity-60"
              >
                {placing ? t('Placing order…', 'جارٍ إتمام الطلب…') : t('Place order', 'إتمام الطلب')}
              </button>
              <p className="text-center text-xs text-stone-400">
                {t('Demo checkout — no payment is taken.', 'تجربة إتمام طلب — بدون دفع فعلي.')}
              </p>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
