import { useEffect, useState } from 'react';
import { Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { Product, formatDZD } from '../data/store';
import { ProductImage } from './ProductImage';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, color: string, size: string, quantity: number) => void;
  onDirectOrder: (product: Product, color: string, size: string, quantity: number) => void;
}

export function ProductModal({
  product,
  onClose,
  onAddToCart,
  onDirectOrder,
}: ProductModalProps) {
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState('');

  useEffect(() => {
    if (product) {
      setSelectedColor(product.colors[0].name);
      setSelectedSize(product.sizes[0]);
      setQuantity(1);
      setActiveImage(product.colors[0].image || product.image);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const gallery = product.gallery && product.gallery.length > 0 ? product.gallery : [product.image];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#181716]/55 backdrop-blur-[2px] p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      onClick={onClose}
    >
      <div
        className="bg-[#F8F7F5] w-full max-w-4xl max-h-[92vh] overflow-y-auto border border-[#E2DFD9] grid grid-cols-1 md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#ECEAE6] flex flex-col">
          <div className="relative aspect-[4/5] md:flex-1 w-full overflow-hidden">
            <ProductImage
              src={activeImage || product.image}
              alt={product.name}
              fallbackLabel={product.name}
              className="w-full h-full object-cover object-top"
            />
            <button
              type="button"
              onClick={onClose}
              aria-label="إغلاق النافذة"
              className="md:hidden absolute top-3 left-3 w-10 h-10 bg-[#F8F7F5]/95 border border-[#E2DFD9] flex items-center justify-center text-[#181716]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          {gallery.length > 1 && (
            <div className="flex items-center gap-2 p-3 bg-[#F8F7F5] border-t border-[#E2DFD9]">
              {gallery.map((imgUrl, idx) => (
                <button
                  key={imgUrl}
                  type="button"
                  onClick={() => setActiveImage(imgUrl)}
                  aria-label={`صورة ${idx + 1}`}
                  className={`w-16 aspect-[4/5] overflow-hidden border transition-colors cursor-pointer shrink-0 ${
                    (activeImage || product.image) === imgUrl
                      ? 'border-[#181716]'
                      : 'border-[#E2DFD9] opacity-70 hover:opacity-100'
                  }`}
                >
                  <ProductImage
                    src={imgUrl}
                    alt={`${product.name} ${idx + 1}`}
                    fallbackLabel={product.name}
                    className="w-full h-full object-cover object-top"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[12px] text-[#66625C] mb-1.5">
                  {product.categoryLabel} · {product.tag}
                </p>
                <h2
                  id="modal-product-title"
                  dir="ltr"
                  style={{ fontFamily: 'var(--font-brand)' }}
                  className="text-2xl sm:text-[30px] font-bold text-[#181716] leading-snug text-right"
                >
                  {product.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="إغلاق النافذة"
                className="hidden md:flex w-9 h-9 items-center justify-center text-[#66625C] hover:text-[#181716] hover:bg-[#ECEAE6] transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-3 flex items-baseline gap-3">
              <span className="text-xl font-semibold text-[#6E2B38] tabular-nums">
                {formatDZD(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-[15px] font-normal text-[#66625C] line-through tabular-nums">
                  {formatDZD(product.originalPrice)}
                </span>
              )}
            </div>

            <p className="text-[14px] leading-relaxed text-[#66625C] mt-4">
              {product.description}
            </p>

            <div className="mt-6 pt-5 border-t border-[#E2DFD9] space-y-5">
              <div>
                <p className="text-[13px] font-medium text-[#181716] mb-2.5">
                  اللون:{' '}
                  <span dir="ltr" className="inline-block text-[#66625C] font-normal">
                    {selectedColor}
                  </span>
                </p>
                <div className="flex flex-wrap items-center gap-2.5">
                  {product.colors.map((c) => {
                    const active = selectedColor === c.name;
                    return (
                      <button
                        key={c.name}
                        type="button"
                        onClick={() => {
                          setSelectedColor(c.name);
                          if (c.image) setActiveImage(c.image);
                        }}
                        aria-label={`اختر اللون ${c.name}`}
                        aria-pressed={active}
                        className={`flex items-center gap-2 px-3 py-2 text-[13px] border transition-colors cursor-pointer whitespace-nowrap ${
                          active
                            ? 'border-[#181716] bg-white text-[#181716]'
                            : 'border-[#E2DFD9] bg-transparent text-[#66625C] hover:border-[#181716]/40'
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-black/15 shrink-0"
                          style={{ backgroundColor: c.hex }}
                          aria-hidden="true"
                        />
                        <span>{c.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="text-[13px] font-medium text-[#181716] mb-2.5">المقاس</p>
                <div className="flex flex-wrap items-center gap-2">
                  {product.sizes.map((size) => {
                    const active = selectedSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        aria-pressed={active}
                        className={`min-w-[48px] h-10 px-3 text-[13px] font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                          active
                            ? 'border-[#181716] bg-[#181716] text-[#F8F7F5]'
                            : 'border-[#E2DFD9] bg-white text-[#181716] hover:border-[#181716]/60'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center justify-between gap-4">
                <span className="text-[13px] font-medium text-[#181716]">الكمية</span>
                <div className="inline-flex items-center border border-[#E2DFD9] bg-white">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="إنقاص الكمية"
                    className="w-10 h-10 flex items-center justify-center text-[#181716] hover:bg-[#ECEAE6] transition-colors cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-10 text-center text-[14px] font-medium tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                    aria-label="زيادة الكمية"
                    className="w-10 h-10 flex items-center justify-center text-[#181716] hover:bg-[#ECEAE6] transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            <dl className="mt-6 pt-5 border-t border-[#E2DFD9] space-y-2 text-[13px]">
              <div className="flex justify-between gap-4">
                <dt className="text-[#66625C]">الخامة</dt>
                <dd className="text-[#181716] font-medium text-left">{product.fabric}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#66625C]">القصّة</dt>
                <dd className="text-[#181716] font-medium text-left">{product.fit}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#66625C]">العناية</dt>
                <dd className="text-[#181716] font-medium text-left">{product.care}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#66625C]">المنشأ</dt>
                <dd dir="ltr" className="text-[#181716] font-medium text-left">
                  Fabriqué en France
                </dd>
              </div>
            </dl>
            <p dir="ltr" className="mt-3 text-[12px] font-medium text-[#6E2B38] text-right">
              Fabriqué en France · Tissu d’excellente qualité, durable dans le temps.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="button"
              onClick={() => onDirectOrder(product, selectedColor, selectedSize, quantity)}
              className="flex-1 h-12 px-5 bg-[#6E2B38] hover:bg-[#57202B] text-[#F8F7F5] text-[14px] font-medium transition-colors cursor-pointer whitespace-nowrap"
            >
              اطلب الآن · {formatDZD(product.price * quantity)}
            </button>
            <button
              type="button"
              onClick={() => onAddToCart(product, selectedColor, selectedSize, quantity)}
              className="h-12 px-5 border border-[#181716] text-[#181716] hover:bg-[#181716] hover:text-[#F8F7F5] text-[14px] font-medium transition-colors flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
              <span>أضف للسلة</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
