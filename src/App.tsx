import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Header } from './components/Header';
import { ProductCard } from './components/ProductCard';
import { ProductImage } from './components/ProductImage';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';
import { DirectOrderSection } from './components/DirectOrderSection';
import {
  ATELIER_IMAGE,
  CATEGORY_TABS,
  CartItem,
  HERO_IMAGE,
  OrderRecord,
  PRODUCTS,
  Product,
  ProductCategory,
  STORE_INFO,
} from './data/store';

const CART_STORAGE_KEY = 'boutique_mh_cart';
const ORDERS_STORAGE_KEY = 'boutique_mh_orders';

const FABRIC_QUALITY_HIGHLIGHT = {
  title: 'جودة قماش ممتازة',
  detail: 'Fabriqué en France · Tissu d’excellente qualité, durable et résistant',
};

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('all');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>(() =>
    loadFromStorage<CartItem[]>(CART_STORAGE_KEY, [])
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    loadFromStorage<OrderRecord[]>(ORDERS_STORAGE_KEY, [])
  );
  const [toast, setToast] = useState<string | null>(null);
  const [directSelection, setDirectSelection] = useState<{
    productId: string;
    color: string;
    size: string;
    qty: number;
    stamp: number;
  } | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors
    }
  }, [orders]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'all') return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const handleAddToCart = (
    product: Product,
    color: string,
    size: string,
    quantity: number
  ) => {
    const key = `${product.id}__${color}__${size}`;
    setCartItems((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) =>
          i.key === key ? { ...i, quantity: Math.min(10, i.quantity + quantity) } : i
        );
      }
      const colorObj = product.colors.find((c) => c.name === color);
      return [
        ...prev,
        {
          key,
          productId: product.id,
          name: product.name,
          image: colorObj?.image || product.image,
          price: product.price,
          color,
          size,
          quantity,
        },
      ];
    });
    setSelectedProduct(null);
    setToast(`أُضيفت "${product.name}" إلى السلة`);
  };

  const handleDirectOrder = (
    product: Product,
    color: string,
    size: string,
    qty: number
  ) => {
    setDirectSelection({
      productId: product.id,
      color,
      size,
      qty,
      stamp: Date.now(),
    });
    setSelectedProduct(null);
    const el = document.getElementById('order');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handleProceedToCheckout = () => {
    setCartOpen(false);
    setDirectSelection(null);
    const el = document.getElementById('order');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOrderCreated = (order: OrderRecord, usedCart: boolean) => {
    setOrders((prev) => [order, ...prev].slice(0, 25));
    if (usedCart) {
      setCartItems([]);
    }
    setToast(`تم تأكيد طلبك ${order.id}`);
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#F8F7F5] text-[#181716]">
      <Header cartCount={cartCount} onOpenCart={() => setCartOpen(true)} />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-8 pb-10 sm:pt-12 sm:pb-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center py-2 lg:py-8">
              <p className="text-[13px] text-[#66625C] mb-4">
                المجموعة الموسمية · 2026 ·{' '}
                <span dir="ltr" className="inline-block font-medium text-[#6E2B38]">
                  Fabriqué en France
                </span>
              </p>
              <p
                dir="ltr"
                style={{ fontFamily: 'var(--font-brand)' }}
                className="text-[22px] sm:text-[26px] font-medium text-[#6E2B38] tracking-[0.02em] mb-2 text-right"
              >
                Bienvenue chez Boutique MH
              </p>
              <h1
                style={{ fontFamily: 'var(--font-serif-ar)' }}
                className="text-[32px] sm:text-[40px] lg:text-[44px] font-bold text-[#181716] leading-[1.3] tracking-tight"
              >
                اختيارات أنيقة لكل امرأة تحب التميز
                <br />
                جمال الإطلالة يبدأ من اختيار القطعة المناسبة
              </h1>
              <p className="text-[15px] sm:text-[16px] text-[#66625C] leading-[1.8] mt-5 max-w-md">
                فساتين مطرّزة، سترات شتوية وأطقم بليسيه بألوان متعددة ومقاسات من S إلى XXL. اطلبي مباشرة وادفعي عند الاستلام.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#collection"
                  className="h-12 px-7 bg-[#181716] hover:bg-[#6E2B38] text-[#F8F7F5] text-[14px] font-medium inline-flex items-center gap-2 transition-colors duration-150 whitespace-nowrap"
                >
                  <span>تسوّق التشكيلة</span>
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="#order"
                  className="h-12 px-4 text-[14px] font-medium text-[#181716] hover:text-[#6E2B38] underline underline-offset-8 decoration-[#181716]/30 hover:decoration-[#6E2B38] inline-flex items-center transition-colors whitespace-nowrap"
                >
                  اطلب مباشرة
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 bg-[#ECEAE6] overflow-hidden aspect-[4/5] max-h-[640px] w-full">
              <ProductImage
                src={HERO_IMAGE}
                alt="فستان أسود مطرّز بالأحجار من تشكيلة M&H Boutique"
                fallbackLabel="M&H Boutique"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          {/* Fabric quality note */}
          <div className="mt-12 sm:mt-14 pt-7 border-t border-[#E2DFD9] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <h2 className="text-[15px] font-semibold text-[#181716]">
              {FABRIC_QUALITY_HIGHLIGHT.title}
            </h2>
            <p
              dir="ltr"
              className="text-[14px] font-medium text-[#6E2B38] tracking-[0.01em] text-right"
            >
              {FABRIC_QUALITY_HIGHLIGHT.detail}
            </p>
          </div>
        </section>

        {/* Featured Collection */}
        <section
          id="collection"
          className="py-16 sm:py-22 border-t border-[#E2DFD9]"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <p className="text-[13px] text-[#66625C] mb-2">التشكيلة المختارة</p>
                <h2
                  dir="ltr"
                  style={{ fontFamily: 'var(--font-brand)' }}
                  className="text-3xl sm:text-[42px] font-semibold text-[#181716] leading-tight text-right"
                >
                  Pièces de saison aux finitions de haute qualité
                </h2>
              </div>

              <div
                role="tablist"
                aria-label="تصنيف المنتجات"
                className="flex items-center gap-1 p-1 bg-[#ECEAE6] overflow-x-auto max-w-full"
              >
                {CATEGORY_TABS.map((tab) => {
                  const active = activeCategory === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveCategory(tab.id)}
                      className={`px-3.5 py-2 text-[13px] font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-white text-[#181716]'
                          : 'text-[#66625C] hover:text-[#181716]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              className={`grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8 ${
                activeCategory === 'all'
                  ? 'lg:grid-cols-4'
                  : activeCategory === 'sets'
                    ? 'lg:grid-cols-2 max-w-4xl mx-auto'
                    : 'lg:grid-cols-3'
              }`}
            >
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onOpenDetails={setSelectedProduct}
                  onAddToCart={handleAddToCart}
                  onDirectOrder={handleDirectOrder}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Story & Customer Reviews */}
        <section id="story" className="py-16 sm:py-22 border-t border-[#E2DFD9]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 bg-[#ECEAE6] overflow-hidden aspect-square">
                <ProductImage
                  src={ATELIER_IMAGE}
                  alt="جميع ألوان فستان M&H Boutique المطرّز بالأحجار"
                  fallbackLabel="M&H Boutique"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="lg:col-span-6 flex flex-col justify-center py-2">
                <p className="text-[13px] text-[#66625C] mb-2">قصّة المتجر</p>
                <h2
                  style={{ fontFamily: 'var(--font-serif-ar)' }}
                  className="text-3xl sm:text-[38px] font-bold text-[#181716] leading-tight"
                >
                  نفس الموديل ونفس القماش اللي في الصور
                </h2>
                <p className="text-[15px] text-[#66625C] leading-[1.85] mt-5">
                  في M&H Boutique نختار القطع بعناية قبل عرضها؛ كل فستان، سترة أو طقم يتوفر بعدة ألوان ومقاسات من S حتى XXL، ونراجع كل طلبية مليح قبل ما نبعثوها ليك.
                </p>
                <p
                  dir="ltr"
                  className="mt-4 text-[14px] font-medium text-[#6E2B38] text-right tracking-[0.01em]"
                >
                  Fabriqué en France · Tissu d’excellente qualité, résistant et conçu pour durer.
                </p>

                <p className="mt-8 pt-6 border-t border-[#E2DFD9] text-[15px] font-semibold text-[#181716]">
                  التوصيل لـ 69 ولاية · الدفع عند الاستلام
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Direct COD Order Form */}
        <DirectOrderSection
          cartItems={cartItems}
          preselectedProductId={directSelection?.productId}
          preselectedColor={directSelection?.color}
          preselectedSize={directSelection?.size}
          preselectedQty={directSelection?.qty}
          key={directSelection ? directSelection.stamp : 'default-order'}
          onOrderCreated={handleOrderCreated}
        />
        {/* Direct Contact Channels */}
        <section id="contact" className="py-16 sm:py-20 border-t border-[#E2DFD9] bg-[#F8F7F5]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="max-w-xl mb-10">
              <p className="text-[13px] text-[#66625C] mb-2">التواصل المباشر</p>
              <h2
                style={{ fontFamily: 'var(--font-serif-ar)' }}
                className="text-3xl sm:text-[36px] font-bold text-[#181716] leading-tight"
              >
                نحن هنا للإجابة عن كل استفسار
              </h2>
              <p className="text-[14px] text-[#66625C] mt-2.5 leading-relaxed">
                للاستفسار عن المقاسات، الألوان المتوفرة، أو متابعة طلبيتك تواصل معنا عبر القناة التي تفضّلها.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <a
                href={STORE_INFO.instagramHref}
                target="_blank"
                rel="noreferrer"
                className="group bg-white border border-[#E2DFD9] hover:border-[#181716] p-6 sm:p-7 flex flex-col justify-between gap-6 transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#6E2B38]"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <p className="text-[12px] text-[#66625C]">صفحة إنستغرام</p>
                    <p dir="ltr" className="text-[18px] font-semibold text-[#181716] text-right">
                      {STORE_INFO.instagram}
                    </p>
                    <p className="text-[13px] text-[#66625C] leading-relaxed">
                      تابع أحدث الإصدارات والصور الواقعية للقطع.
                    </p>
                  </div>
                  <Instagram
                    className="w-5 h-5 stroke-[1.6] text-[#181716] group-hover:text-[#6E2B38] transition-colors shrink-0"
                    aria-hidden="true"
                  />
                </div>
                <span className="inline-flex items-center gap-2 text-[13px] font-medium text-[#181716] group-hover:text-[#6E2B38] transition-colors pt-4 border-t border-[#E2DFD9]">
                  <span>زيارة الصفحة</span>
                  <ArrowLeft className="w-4 h-4 transition-transform duration-150 group-hover:-translate-x-0.5" aria-hidden="true" />
                </span>
              </a>

              <a
                href={STORE_INFO.phoneHref}
                className="group bg-white border border-[#E2DFD9] hover:border-[#181716] p-6 sm:p-7 flex flex-col justify-between gap-6 transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#6E2B38]"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <p className="text-[12px] text-[#66625C]">رقم الهاتف</p>
                    <p
                      dir="ltr"
                      className="text-[18px] font-semibold text-[#181716] tabular-nums text-right"
                    >
                      {STORE_INFO.phone}
                    </p>
                    <p className="text-[13px] text-[#66625C] leading-relaxed">
                      متاح يومياً من الساعة 09:00 إلى 20:00.
                    </p>
                  </div>
                  <Phone
                    className="w-5 h-5 stroke-[1.6] text-[#181716] group-hover:text-[#6E2B38] transition-colors shrink-0"
                    aria-hidden="true"
                  />
                </div>
                <span className="inline-flex items-center gap-2 text-[13px] font-medium text-[#181716] group-hover:text-[#6E2B38] transition-colors pt-4 border-t border-[#E2DFD9]">
                  <span>اتصال مباشر</span>
                  <ArrowLeft className="w-4 h-4 transition-transform duration-150 group-hover:-translate-x-0.5" aria-hidden="true" />
                </span>
              </a>

              <a
                href={STORE_INFO.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="group bg-white border border-[#E2DFD9] hover:border-[#181716] p-6 sm:p-7 flex flex-col justify-between gap-6 transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#6E2B38]"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <p className="text-[12px] text-[#66625C]">واتساب</p>
                    <p
                      dir="ltr"
                      className="text-[18px] font-semibold text-[#181716] tabular-nums text-right"
                    >
                      {STORE_INFO.phone}
                    </p>
                    <p className="text-[13px] text-[#66625C] leading-relaxed">
                      رد سريع للطلبات والاستشارة حول المقاس المناسب.
                    </p>
                  </div>
                  <MessageCircle
                    className="w-5 h-5 stroke-[1.6] text-[#181716] group-hover:text-[#6E2B38] transition-colors shrink-0"
                    aria-hidden="true"
                  />
                </div>
                <span className="inline-flex items-center gap-2 text-[13px] font-medium text-[#181716] group-hover:text-[#6E2B38] transition-colors pt-4 border-t border-[#E2DFD9]">
                  <span>مراسلة عبر واتساب</span>
                  <ArrowLeft className="w-4 h-4 transition-transform duration-150 group-hover:-translate-x-0.5" aria-hidden="true" />
                </span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#E2DFD9] bg-[#F8F7F5]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
            <div className="md:col-span-5 space-y-3">
              <p
                dir="ltr"
                style={{ fontFamily: 'var(--font-brand)' }}
                className="text-2xl font-semibold text-[#181716] w-fit"
              >
                {STORE_INFO.brand}
              </p>
              <p className="text-[14px] text-[#66625C] leading-relaxed max-w-sm">
                متجر أزياء راقية يجمع بين البساطة وجودة الخامة مع خدمة توصيل موثوقة والدفع عند الاستلام في جميع ولايات الجزائر.
              </p>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h3 className="text-[13px] font-semibold text-[#181716]">روابط سريعة</h3>
              <ul className="space-y-2 text-[14px] text-[#66625C]">
                <li>
                  <a href="#collection" className="hover:text-[#181716] transition-colors">
                    التشكيلة المختارة
                  </a>
                </li>
                <li>
                  <a href="#story" className="hover:text-[#181716] transition-colors">
                    قصّة المتجر
                  </a>
                </li>
                <li>
                  <a href="#order" className="hover:text-[#181716] transition-colors">
                    الطلب المباشر
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3">
              <h3 className="text-[13px] font-semibold text-[#181716]">التواصل</h3>
              <ul className="space-y-2.5 text-[14px] text-[#66625C]">
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <a
                    href={STORE_INFO.phoneHref}
                    dir="ltr"
                    className="hover:text-[#181716] tabular-nums transition-colors"
                  >
                    {STORE_INFO.phone}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <a
                    href={STORE_INFO.whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#181716] transition-colors"
                  >
                    تواصل عبر واتساب
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Instagram className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <a
                    href={STORE_INFO.instagramHref}
                    target="_blank"
                    rel="noreferrer"
                    dir="ltr"
                    className="hover:text-[#181716] transition-colors"
                  >
                    {STORE_INFO.instagram}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{STORE_INFO.city}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-[#E2DFD9] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[12px] text-[#66625C]">
            <p>© 2026 {STORE_INFO.brand}. جميع الحقوق محفوظة.</p>
            <p>الدفع عند الاستلام · خدمة الزبائن يومياً من 09:00 إلى 20:00</p>
          </div>
        </div>
      </footer>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
        onDirectOrder={handleDirectOrder}
      />

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        orders={orders}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onProceedToCheckout={handleProceedToCheckout}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-5 right-5 sm:left-auto sm:right-6 sm:w-auto z-50 bg-[#181716] text-[#F8F7F5] px-5 py-3 text-[13px] font-medium border border-white/10"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
