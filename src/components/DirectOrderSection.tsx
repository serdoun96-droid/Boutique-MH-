import { FormEvent, useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Minus, Plus } from 'lucide-react';
import {
  CartItem,
  DeliveryMethod,
  OrderRecord,
  PRODUCTS,
  STORE_INFO,
  WILAYAS,
  formatDZD,
} from '../data/store';

interface DirectOrderSectionProps {
  cartItems: CartItem[];
  preselectedProductId?: string;
  preselectedColor?: string;
  preselectedSize?: string;
  preselectedQty?: number;
  onOrderCreated: (order: OrderRecord, usedCart: boolean) => void;
}

export function DirectOrderSection({
  cartItems,
  preselectedProductId,
  preselectedColor,
  preselectedSize,
  preselectedQty,
  onOrderCreated,
}: DirectOrderSectionProps) {
  const [mode, setMode] = useState<'single' | 'cart'>(cartItems.length > 0 ? 'cart' : 'single');
  const [productId, setProductId] = useState(preselectedProductId || PRODUCTS[0].id);
  const selectedProduct = useMemo(
    () => PRODUCTS.find((p) => p.id === productId) || PRODUCTS[0],
    [productId]
  );

  const [color, setColor] = useState(preselectedColor || selectedProduct.colors[0].name);
  const [size, setSize] = useState(preselectedSize || selectedProduct.sizes[0]);
  const [qty, setQty] = useState(preselectedQty || 1);

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [wilayaCode, setWilayaCode] = useState('16');
  const [commune, setCommune] = useState('');
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>('home');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  useEffect(() => {
    if (preselectedProductId) {
      const found = PRODUCTS.find((p) => p.id === preselectedProductId);
      if (found) {
        setMode('single');
        setProductId(found.id);
        setColor(preselectedColor || found.colors[0].name);
        setSize(preselectedSize || found.sizes[0]);
        setQty(preselectedQty || 1);
        setConfirmedOrder(null);
      }
    }
  }, [preselectedProductId, preselectedColor, preselectedSize, preselectedQty]);

  useEffect(() => {
    if (cartItems.length > 0 && !preselectedProductId) {
      setMode('cart');
    } else if (cartItems.length === 0 && mode === 'cart') {
      setMode('single');
    }
  }, [cartItems.length, preselectedProductId, mode]);

  const handleProductChange = (newId: string) => {
    setProductId(newId);
    const next = PRODUCTS.find((p) => p.id === newId) || PRODUCTS[0];
    setColor(next.colors[0].name);
    setSize(next.sizes[0]);
    setConfirmedOrder(null);
  };

  const wilaya = WILAYAS.find((w) => w.code === wilayaCode) || WILAYAS[15];

  const orderItems = useMemo(() => {
    if (mode === 'cart' && cartItems.length > 0) {
      return cartItems.map((i) => ({
        name: i.name,
        color: i.color,
        size: i.size,
        quantity: i.quantity,
        price: i.price,
      }));
    }
    return [
      {
        name: selectedProduct.name,
        color,
        size,
        quantity: qty,
        price: selectedProduct.price,
      },
    ];
  }, [mode, cartItems, selectedProduct, color, size, qty]);

  const subtotal = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const qualifiesForFree = subtotal >= STORE_INFO.freeDeliveryThreshold;
  const deliveryFee = qualifiesForFree
    ? 0
    : deliveryMethod === 'home'
      ? wilaya.homeFee
      : wilaya.deskFee;
  const total = subtotal + deliveryFee;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = customerName.trim();
    const cleanPhone = phone.replace(/\s+/g, '');
    const trimmedCommune = commune.trim();

    if (trimmedName.length < 3) {
      setError('يرجى إدخال الاسم الكامل بشكل صحيح.');
      return;
    }
    if (!/^0[567]\d{8}$/.test(cleanPhone)) {
      setError('يرجى إدخال رقم هاتف جزائري صحيح مكون من 10 أرقام (يبدأ بـ 05 أو 06 أو 07).');
      return;
    }
    if (trimmedCommune.length < 2) {
      setError('يرجى تحديد البلدية أو عنوان الاستلام.');
      return;
    }

    setError('');
    const orderNumber = `#MH-${Math.floor(1000 + Math.random() * 9000)}`;
    const now = new Date();
    const formattedDate = `${now.getFullYear()}/${String(now.getMonth() + 1).padStart(2, '0')}/${String(now.getDate()).padStart(2, '0')}`;

    const newOrder: OrderRecord = {
      id: orderNumber,
      createdAt: formattedDate,
      customerName: trimmedName,
      phone: cleanPhone,
      wilaya: `${wilaya.code} - ${wilaya.name}`,
      commune: trimmedCommune,
      deliveryMethod,
      notes: notes.trim(),
      items: orderItems,
      subtotal,
      deliveryFee,
      total,
    };

    onOrderCreated(newOrder, mode === 'cart' && cartItems.length > 0);
    setConfirmedOrder(newOrder);
    setCustomerName('');
    setPhone('');
    setCommune('');
    setNotes('');
  };

  return (
    <section
      id="order"
      className="py-20 sm:py-24 border-t border-[#E2DFD9] bg-[#ECEAE6]/55"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="mb-10 pb-7 border-b border-[#E2DFD9] grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl">
          <div className="space-y-1">
            <h3 className="text-[15px] font-semibold text-[#181716]">التوصيل لـ 69 ولاية</h3>
            <p className="text-[13px] text-[#66625C] leading-relaxed">
              شحن للمنزل أو مكتب التوصيل
            </p>
          </div>
          <div className="space-y-1">
            <h3 className="text-[15px] font-semibold text-[#181716]">الدفع عند الاستلام</h3>
            <p className="text-[13px] text-[#66625C] leading-relaxed">
              ادفع نقداً عند استلام طلبيتك
            </p>
          </div>
        </div>

        <div className="max-w-2xl mb-12">
          <p className="text-[13px] text-[#66625C] mb-2">طلب مباشر · الدفع عند الاستلام</p>
          <h2
            style={{ fontFamily: 'var(--font-serif-ar)' }}
            className="text-3xl sm:text-[38px] font-bold text-[#181716] leading-tight"
          >
            أكمل طلبك في دقيقة واحدة
          </h2>
          <p className="text-[15px] text-[#66625C] mt-3 leading-relaxed">
            أدخل معلومات التوصيل وسيتواصل معك فريقنا لتأكيد الطلب قبل الشحن لـ 69 ولاية.
          </p>
        </div>

        {confirmedOrder ? (
          <div className="bg-white border border-[#E2DFD9] p-8 sm:p-10 max-w-2xl">
            <div className="flex items-start gap-4">
              <CheckCircle2 className="w-7 h-7 text-[#6E2B38] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="flex-1">
                <p className="text-[13px] text-[#66625C] tabular-nums">
                  رقم الطلب {confirmedOrder.id} · {confirmedOrder.createdAt}
                </p>
                <h3
                  style={{ fontFamily: 'var(--font-serif-ar)' }}
                  className="text-2xl font-bold text-[#181716] mt-1"
                >
                  تم تسجيل طلبك بنجاح
                </h3>
                <p className="text-[14px] text-[#66625C] mt-2 leading-relaxed">
                  شكراً لك {confirmedOrder.customerName}. سنتصل بك عبر الرقم{' '}
                  <span dir="ltr" className="inline-block font-medium text-[#181716] tabular-nums">
                    {confirmedOrder.phone}
                  </span>{' '}
                  لتأكيد الشحن إلى {confirmedOrder.wilaya} ({confirmedOrder.commune}).
                </p>

                <dl className="mt-6 pt-5 border-t border-[#E2DFD9] space-y-2.5 text-[14px]">
                  {confirmedOrder.items.map((item, idx) => (
                    <div key={idx} className="flex justify-between gap-4">
                      <dt className="text-[#66625C]">
                        {item.quantity}× {item.name} · {item.color} · {item.size}
                      </dt>
                      <dd className="font-medium text-[#181716] tabular-nums shrink-0">
                        {formatDZD(item.price * item.quantity)}
                      </dd>
                    </div>
                  ))}
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#66625C]">
                      التوصيل ({confirmedOrder.deliveryMethod === 'home' ? 'إلى المنزل' : 'مكتب التوصيل'})
                    </dt>
                    <dd className="font-medium text-[#181716] tabular-nums">
                      {confirmedOrder.deliveryFee === 0 ? 'مجاني' : formatDZD(confirmedOrder.deliveryFee)}
                    </dd>
                  </div>
                  <div className="pt-3 border-t border-[#E2DFD9] flex justify-between gap-4 text-[16px]">
                    <dt className="font-semibold text-[#181716]">المبلغ المستحق عند الاستلام</dt>
                    <dd className="font-bold text-[#6E2B38] tabular-nums">
                      {formatDZD(confirmedOrder.total)}
                    </dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={() => setConfirmedOrder(null)}
                  className="mt-7 h-11 px-6 bg-[#181716] hover:bg-[#6E2B38] text-[#F8F7F5] text-[14px] font-medium transition-colors cursor-pointer"
                >
                  تسجيل طلب جديد
                </button>
              </div>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            <div className="lg:col-span-7 bg-white border border-[#E2DFD9] p-6 sm:p-8 space-y-6">
              {cartItems.length > 0 && (
                <div className="flex items-center gap-1 p-1 bg-[#ECEAE6] w-fit">
                  <button
                    type="button"
                    onClick={() => setMode('cart')}
                    className={`px-4 py-2 text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      mode === 'cart'
                        ? 'bg-white text-[#181716]'
                        : 'text-[#66625C] hover:text-[#181716]'
                    }`}
                  >
                    طلب محتويات السلة ({cartItems.reduce((s, i) => s + i.quantity, 0)})
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('single')}
                    className={`px-4 py-2 text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      mode === 'single'
                        ? 'bg-white text-[#181716]'
                        : 'text-[#66625C] hover:text-[#181716]'
                    }`}
                  >
                    اختيار قطعة واحدة
                  </button>
                </div>
              )}

              {mode === 'single' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-6 border-b border-[#E2DFD9]">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="order-product"
                      className="block text-[13px] font-medium text-[#181716] mb-2"
                    >
                      اختر القطعة
                    </label>
                    <select
                      id="order-product"
                      value={productId}
                      onChange={(e) => handleProductChange(e.target.value)}
                      className="w-full h-11 px-3.5 bg-[#F8F7F5] border border-[#E2DFD9] text-[14px] text-[#181716] focus:outline-none focus:border-[#6E2B38]"
                    >
                      {PRODUCTS.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name} — {formatDZD(p.price)}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="order-color"
                      className="block text-[13px] font-medium text-[#181716] mb-2"
                    >
                      اللون
                    </label>
                    <select
                      id="order-color"
                      value={color}
                      onChange={(e) => setColor(e.target.value)}
                      className="w-full h-11 px-3.5 bg-[#F8F7F5] border border-[#E2DFD9] text-[14px] text-[#181716] focus:outline-none focus:border-[#6E2B38]"
                    >
                      {selectedProduct.colors.map((c) => (
                        <option key={c.name} value={c.name}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="order-size"
                        className="block text-[13px] font-medium text-[#181716] mb-2"
                      >
                        المقاس
                      </label>
                      <select
                        id="order-size"
                        value={size}
                        onChange={(e) => setSize(e.target.value)}
                        className="w-full h-11 px-3 bg-[#F8F7F5] border border-[#E2DFD9] text-[14px] text-[#181716] focus:outline-none focus:border-[#6E2B38]"
                      >
                        {selectedProduct.sizes.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <span className="block text-[13px] font-medium text-[#181716] mb-2">
                        الكمية
                      </span>
                      <div className="flex items-center border border-[#E2DFD9] bg-[#F8F7F5] h-11">
                        <button
                          type="button"
                          onClick={() => setQty((q) => Math.max(1, q - 1))}
                          aria-label="إنقاص الكمية"
                          className="w-9 h-full flex items-center justify-center hover:bg-[#ECEAE6] cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="flex-1 text-center text-[14px] font-medium tabular-nums">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => setQty((q) => Math.min(10, q + 1))}
                          aria-label="زيادة الكمية"
                          className="w-9 h-full flex items-center justify-center hover:bg-[#ECEAE6] cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="customer-name"
                    className="block text-[13px] font-medium text-[#181716] mb-2"
                  >
                    الاسم الكامل
                  </label>
                  <input
                    id="customer-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="مثال: أمينة بوعلام"
                    className="w-full h-11 px-3.5 bg-[#F8F7F5] border border-[#E2DFD9] text-[14px] text-[#181716] placeholder:text-[#66625C]/65 focus:outline-none focus:border-[#6E2B38]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="customer-phone"
                    className="block text-[13px] font-medium text-[#181716] mb-2"
                  >
                    رقم الهاتف
                  </label>
                  <input
                    id="customer-phone"
                    type="tel"
                    dir="ltr"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0550 00 00 00"
                    className="w-full h-11 px-3.5 bg-[#F8F7F5] border border-[#E2DFD9] text-[14px] text-[#181716] text-right tabular-nums placeholder:text-[#66625C]/65 focus:outline-none focus:border-[#6E2B38]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="customer-wilaya"
                    className="block text-[13px] font-medium text-[#181716] mb-2"
                  >
                    الولاية
                  </label>
                  <select
                    id="customer-wilaya"
                    value={wilayaCode}
                    onChange={(e) => setWilayaCode(e.target.value)}
                    className="w-full h-11 px-3.5 bg-[#F8F7F5] border border-[#E2DFD9] text-[14px] text-[#181716] focus:outline-none focus:border-[#6E2B38]"
                  >
                    {WILAYAS.map((w) => (
                      <option key={w.code} value={w.code}>
                        {w.code} - {w.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="customer-commune"
                    className="block text-[13px] font-medium text-[#181716] mb-2"
                  >
                    البلدية / العنوان
                  </label>
                  <input
                    id="customer-commune"
                    type="text"
                    required
                    value={commune}
                    onChange={(e) => setCommune(e.target.value)}
                    placeholder="اسم البلدية أو الحي"
                    className="w-full h-11 px-3.5 bg-[#F8F7F5] border border-[#E2DFD9] text-[14px] text-[#181716] placeholder:text-[#66625C]/65 focus:outline-none focus:border-[#6E2B38]"
                  />
                </div>
              </div>

              <div>
                <span className="block text-[13px] font-medium text-[#181716] mb-2">
                  طريقة التوصيل
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('home')}
                    aria-pressed={deliveryMethod === 'home'}
                    className={`p-3.5 border text-right transition-colors cursor-pointer ${
                      deliveryMethod === 'home'
                        ? 'border-[#181716] bg-[#F8F7F5]'
                        : 'border-[#E2DFD9] bg-white hover:border-[#181716]/40'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-[14px]">
                      <span className="font-medium text-[#181716]">توصيل إلى المنزل</span>
                      <span className="tabular-nums text-[#66625C]">
                        {qualifiesForFree ? 'مجاني' : formatDZD(wilaya.homeFee)}
                      </span>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('desk')}
                    aria-pressed={deliveryMethod === 'desk'}
                    className={`p-3.5 border text-right transition-colors cursor-pointer ${
                      deliveryMethod === 'desk'
                        ? 'border-[#181716] bg-[#F8F7F5]'
                        : 'border-[#E2DFD9] bg-white hover:border-[#181716]/40'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-[14px]">
                      <span className="font-medium text-[#181716]">مكتب التوصيل</span>
                      <span className="tabular-nums text-[#66625C]">
                        {qualifiesForFree ? 'مجاني' : formatDZD(wilaya.deskFee)}
                      </span>
                    </div>
                  </button>
                </div>
              </div>

              <div>
                <label
                  htmlFor="order-notes"
                  className="block text-[13px] font-medium text-[#181716] mb-2"
                >
                  ملاحظات إضافية (اختياري)
                </label>
                <textarea
                  id="order-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="الوقت المناسب للاتصال أو أي تفاصيل أخرى"
                  className="w-full p-3.5 bg-[#F8F7F5] border border-[#E2DFD9] text-[14px] text-[#181716] placeholder:text-[#66625C]/65 focus:outline-none focus:border-[#6E2B38] resize-none"
                />
              </div>

              {error && (
                <p role="alert" className="text-[13px] text-[#6E2B38] font-medium">
                  {error}
                </p>
              )}
            </div>

            <div className="lg:col-span-5 bg-white border border-[#E2DFD9] p-6 sm:p-8 lg:sticky lg:top-28 space-y-5">
              <h3 className="text-[16px] font-semibold text-[#181716]">ملخص الطلب</h3>

              <ul className="divide-y divide-[#E2DFD9] text-[14px]">
                {orderItems.map((item, idx) => (
                  <li key={idx} className="py-3 first:pt-0 flex items-start justify-between gap-4">
                    <div>
                      <p className="font-medium text-[#181716]">{item.name}</p>
                      <p className="text-[12px] text-[#66625C] mt-0.5">
                        {item.color} · {item.size} · الكمية {item.quantity}
                      </p>
                    </div>
                    <span className="font-medium text-[#181716] tabular-nums shrink-0">
                      {formatDZD(item.price * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>

              <dl className="pt-4 border-t border-[#E2DFD9] space-y-2.5 text-[14px]">
                <div className="flex justify-between gap-4">
                  <dt className="text-[#66625C]">المجموع الفرعي</dt>
                  <dd className="text-[#181716] font-medium tabular-nums">
                    {formatDZD(subtotal)}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#66625C]">
                    سعر التوصيل ({wilaya.name})
                  </dt>
                  <dd className="text-[#181716] font-medium tabular-nums">
                    {deliveryFee === 0 ? 'مجاني' : formatDZD(deliveryFee)}
                  </dd>
                </div>
                <div className="pt-3 border-t border-[#E2DFD9] flex justify-between gap-4 text-[16px]">
                  <dt className="font-semibold text-[#181716]">المجموع الكلي</dt>
                  <dd className="font-bold text-[#181716] tabular-nums">
                    {formatDZD(total)}
                  </dd>
                </div>
              </dl>

              <button
                type="submit"
                className="w-full h-12 bg-[#6E2B38] hover:bg-[#57202B] text-[#F8F7F5] text-[14px] font-medium transition-colors cursor-pointer"
              >
                تأكيد الطلب · الدفع عند الاستلام
              </button>

              <p className="text-[12px] text-[#66625C] leading-relaxed text-center">
                لا يُطلب أي دفع إلكتروني مسبق. تُدفع القيمة نقداً عند استلام طلبيتك.
              </p>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
