import { useEffect, useState } from 'react';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { CartItem, OrderRecord, STORE_INFO, formatDZD } from '../data/store';
import { ProductImage } from './ProductImage';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  orders: OrderRecord[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onProceedToCheckout: () => void;
}

export function CartDrawer({
  open,
  items,
  orders,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onProceedToCheckout,
}: CartDrawerProps) {
  const [tab, setTab] = useState<'cart' | 'orders'>('cart');

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const remainingForFree = Math.max(0, STORE_INFO.freeDeliveryThreshold - subtotal);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#181716]/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="سلة التسوق والطلبات"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-md bg-[#F8F7F5] h-full border-r border-[#E2DFD9] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-[#E2DFD9] flex items-center justify-between gap-4">
          <div className="flex items-center gap-1 p-1 bg-[#ECEAE6]">
            <button
              type="button"
              onClick={() => setTab('cart')}
              className={`px-3.5 py-1.5 text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                tab === 'cart'
                  ? 'bg-[#F8F7F5] text-[#181716]'
                  : 'text-[#66625C] hover:text-[#181716]'
              }`}
            >
              السلة ({items.reduce((s, i) => s + i.quantity, 0)})
            </button>
            <button
              type="button"
              onClick={() => setTab('orders')}
              className={`px-3.5 py-1.5 text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                tab === 'orders'
                  ? 'bg-[#F8F7F5] text-[#181716]'
                  : 'text-[#66625C] hover:text-[#181716]'
              }`}
            >
              طلباتي ({orders.length})
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق السلة"
            className="w-9 h-9 flex items-center justify-center text-[#66625C] hover:text-[#181716] hover:bg-[#ECEAE6] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {tab === 'cart' ? (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <ShoppingBag className="w-8 h-8 stroke-[1.25] text-[#66625C] mb-3" />
                  <p className="text-[16px] font-medium text-[#181716]">سلتك فارغة حالياً</p>
                  <p className="text-[13px] text-[#66625C] mt-1.5 max-w-xs">
                    تصفح القطع المختارة وأضف ما يناسبك لإتمام الطلب مع الدفع عند الاستلام.
                  </p>
                  <a
                    href="#collection"
                    onClick={onClose}
                    className="mt-6 h-11 px-6 bg-[#181716] text-[#F8F7F5] text-[13px] font-medium inline-flex items-center justify-center hover:bg-[#6E2B38] transition-colors"
                  >
                    استعراض التشكيلة
                  </a>
                </div>
              ) : (
                <ul className="divide-y divide-[#E2DFD9]">
                  {items.map((item) => (
                    <li key={item.key} className="py-5 first:pt-0 flex gap-4">
                      <div className="w-20 aspect-[4/5] bg-[#ECEAE6] shrink-0 overflow-hidden">
                        <ProductImage
                          src={item.image}
                          alt={item.name}
                          fallbackLabel={item.name}
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-[14px] font-semibold text-[#181716] truncate">
                            {item.name}
                          </h3>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.key)}
                            aria-label={`إزالة ${item.name}`}
                            className="text-[#66625C] hover:text-[#6E2B38] p-1 transition-colors shrink-0 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-[12px] text-[#66625C] mt-1">
                          {item.color} · {item.size}
                        </p>
                        <div className="mt-3 flex items-center justify-between gap-3">
                          <div className="inline-flex items-center border border-[#E2DFD9] bg-white">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.key, -1)}
                              aria-label="إنقاص الكمية"
                              className="w-8 h-8 flex items-center justify-center hover:bg-[#ECEAE6] transition-colors cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-8 text-center text-[13px] font-medium tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.key, 1)}
                              aria-label="زيادة الكمية"
                              className="w-8 h-8 flex items-center justify-center hover:bg-[#ECEAE6] transition-colors cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <span className="text-[14px] font-semibold text-[#181716] tabular-nums">
                            {formatDZD(item.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="px-6 py-5 border-t border-[#E2DFD9] bg-white space-y-4">
                <p className="text-[12px] text-[#66625C]">
                  {remainingForFree === 0
                    ? 'طلبك مؤهل للتوصيل المجاني إلى جميع الولايات.'
                    : `أضف بقيمة ${formatDZD(remainingForFree)} للحصول على توصيل مجاني.`}
                </p>
                <div className="flex items-center justify-between text-[15px]">
                  <span className="text-[#66625C]">المجموع الفرعي</span>
                  <span className="font-semibold text-[#181716] tabular-nums">
                    {formatDZD(subtotal)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onProceedToCheckout}
                  className="w-full h-12 bg-[#6E2B38] hover:bg-[#57202B] text-[#F8F7F5] text-[14px] font-medium transition-colors cursor-pointer"
                >
                  إتمام الطلب · الدفع عند الاستلام
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="flex-1 overflow-y-auto px-6 py-5">
            {orders.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <p className="text-[16px] font-medium text-[#181716]">لا توجد طلبات مسجّلة بعد</p>
                <p className="text-[13px] text-[#66625C] mt-1.5 max-w-xs">
                  ستظهر هنا إيصالات طلباتك المؤكدة لمتابعتها بسهولة.
                </p>
              </div>
            ) : (
              <ul className="space-y-4">
                {orders.map((order) => (
                  <li key={order.id} className="border border-[#E2DFD9] bg-white p-4 space-y-3">
                    <div className="flex items-center justify-between text-[13px]">
                      <span className="font-semibold text-[#181716] tabular-nums">{order.id}</span>
                      <span className="text-[#66625C]">{order.createdAt}</span>
                    </div>
                    <p className="text-[13px] text-[#66625C]">
                      {order.customerName} · {order.wilaya} — {order.commune}
                    </p>
                    <ul className="border-t border-[#E2DFD9] pt-2.5 space-y-1.5 text-[13px]">
                      {order.items.map((it, idx) => (
                        <li key={idx} className="flex justify-between gap-2">
                          <span className="text-[#181716] truncate">
                            {it.quantity}× {it.name} ({it.size})
                          </span>
                          <span className="text-[#66625C] tabular-nums shrink-0">
                            {formatDZD(it.price * it.quantity)}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <div className="border-t border-[#E2DFD9] pt-2.5 flex items-center justify-between text-[14px]">
                      <span className="text-[#66625C]">
                        المجموع ({order.deliveryMethod === 'home' ? 'توصيل للمنزل' : 'مكتب التوصيل'})
                      </span>
                      <span className="font-semibold text-[#181716] tabular-nums">
                        {formatDZD(order.total)}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
