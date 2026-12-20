import { useState } from 'react';
import { Product, formatDZD } from '../data/store';
import { ProductImage } from './ProductImage';

interface ProductCardProps {
  product: Product;
  onOpenDetails: (product: Product) => void;
  onAddToCart: (product: Product, color: string, size: string, quantity: number) => void;
  onDirectOrder: (product: Product, color: string, size: string, quantity: number) => void;
}

export function ProductCard({
  product,
  onOpenDetails,
  onAddToCart,
  onDirectOrder,
}: ProductCardProps) {
  const [selectedColor, setSelectedColor] = useState(product.colors[0].name);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);

  const activeColorObj =
    product.colors.find((c) => c.name === selectedColor) || product.colors[0];
  const displayImage = activeColorObj.image || product.image;

  return (
    <article className="group flex flex-col bg-white border border-[#E2DFD9] transition-colors duration-200 hover:border-[#181716]/45">
      <button
        type="button"
        onClick={() => onOpenDetails(product)}
        className="block w-full aspect-[4/5] bg-[#ECEAE6] overflow-hidden text-right cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#6E2B38]"
        aria-label={`عرض تفاصيل ${product.name}`}
      >
        <ProductImage
          src={displayImage}
          alt={product.name}
          fallbackLabel={product.name}
          className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </button>

      <div className="p-4 flex-1 flex flex-col gap-3">
        <div>
          <p className="text-[12px] text-[#66625C]">
            {product.categoryLabel} · {product.tag}
          </p>
          <button
            type="button"
            dir="ltr"
            onClick={() => onOpenDetails(product)}
            className="block w-full text-right mt-1 text-[15px] font-semibold text-[#181716] group-hover:text-[#6E2B38] transition-colors cursor-pointer leading-snug"
          >
            {product.name}
          </button>
          <div className="mt-1.5 flex items-baseline gap-2.5">
            <span className="text-[15px] font-semibold text-[#6E2B38] tabular-nums">
              {formatDZD(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-[13px] font-normal text-[#66625C] line-through tabular-nums">
                {formatDZD(product.originalPrice)}
              </span>
            )}
          </div>
        </div>

        {/* Inline Color Selector */}
        <div className="pt-2.5 border-t border-[#E2DFD9]/80 space-y-1.5">
          <div className="flex items-center justify-between gap-2 text-[12px]">
            <span className="text-[#66625C]">اللون</span>
            <span dir="ltr" className="text-[#181716] font-medium truncate">
              {selectedColor}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {product.colors.map((c) => {
              const active = selectedColor === c.name;
              return (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => setSelectedColor(c.name)}
                  title={c.name}
                  aria-label={`اختر اللون ${c.name}`}
                  aria-pressed={active}
                  className={`w-6 h-6 rounded-full border transition-all cursor-pointer flex items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#6E2B38] ${
                    active
                      ? 'border-[#181716] ring-1 ring-[#181716] ring-offset-1'
                      : 'border-black/20 hover:border-[#181716]/70'
                  }`}
                >
                  <span
                    className="w-4 h-4 rounded-full border border-black/10"
                    style={{ backgroundColor: c.hex }}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Inline Size Selector */}
        <div className="space-y-1.5">
          <span className="block text-[12px] text-[#66625C]">المقاس</span>
          <div className="flex flex-wrap items-center gap-1.5">
            {product.sizes.map((size) => {
              const active = selectedSize === size;
              return (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  aria-pressed={active}
                  className={`min-w-[38px] h-8 px-2 text-[12px] font-medium border transition-colors cursor-pointer whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#6E2B38] ${
                    active
                      ? 'border-[#181716] bg-[#181716] text-[#F8F7F5]'
                      : 'border-[#E2DFD9] bg-[#F8F7F5] text-[#181716] hover:border-[#181716]/60'
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-auto pt-3 flex items-center gap-2">
          <button
            type="button"
            onClick={() => onDirectOrder(product, selectedColor, selectedSize, 1)}
            className="flex-1 h-10 px-3 bg-[#6E2B38] hover:bg-[#57202B] text-[#F8F7F5] text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap"
          >
            اطلب الآن
          </button>
          <button
            type="button"
            onClick={() => onAddToCart(product, selectedColor, selectedSize, 1)}
            className="h-10 px-3 border border-[#181716] text-[#181716] hover:bg-[#181716] hover:text-[#F8F7F5] text-[12px] font-medium transition-colors cursor-pointer whitespace-nowrap"
          >
            أضف للسلة
          </button>
        </div>
      </div>
    </article>
  );
}
