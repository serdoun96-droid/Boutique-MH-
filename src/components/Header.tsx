import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { STORE_INFO, formatDZD } from '../data/store';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { href: '#collection', label: 'التشكيلة' },
  { href: '#story', label: 'القصّة' },
  { href: '#order', label: 'اطلب الآن' },
  { href: '#contact', label: 'تواصل معنا' },
];

export function Header({ cartCount, onOpenCart }: HeaderProps) {
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="sticky top-0 z-40 w-full">
      {showAnnouncement && (
        <div className="bg-[#181716] text-[#F8F7F5] h-8 px-4 flex items-center justify-between text-[12px] tracking-[0.01em]">
          <div className="w-6 shrink-0" aria-hidden="true" />
          <p className="truncate text-center font-normal">
            التوصيل لـ 69 ولاية · الدفع عند الاستلام · توصيل مجاني للطلبات فوق{' '}
            <span className="tabular-nums font-medium">
              {formatDZD(STORE_INFO.freeDeliveryThreshold)}
            </span>
          </p>
          <button
            type="button"
            onClick={() => setShowAnnouncement(false)}
            aria-label="إغلاق الشريط"
            className="w-6 h-6 flex items-center justify-center text-[#F8F7F5]/75 hover:text-[#F8F7F5] transition-colors shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <header className="bg-[#F8F7F5]/95 backdrop-blur-md border-b border-[#E2DFD9]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            dir="ltr"
            style={{ fontFamily: 'var(--font-brand)' }}
            className="text-2xl sm:text-[26px] font-semibold tracking-tight text-[#181716] whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#6E2B38] rounded-sm"
          >
            {STORE_INFO.brand}
          </a>

          <nav
            aria-label="التنقل الرئيسي"
            className="hidden md:flex items-center gap-8 text-[14px] font-medium text-[#66625C]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-[#181716] transition-colors duration-150 whitespace-nowrap shrink-0 relative py-1 after:content-[''] after:absolute after:bottom-0 after:right-0 after:w-0 after:h-px after:bg-[#6E2B38] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#6E2B38] rounded-sm"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenCart}
              className="h-10 px-4 bg-[#181716] hover:bg-[#6E2B38] text-[#F8F7F5] text-[13px] font-medium transition-colors duration-150 flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6E2B38]"
            >
              <ShoppingBag className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
              <span>السلة</span>
              {cartCount > 0 && (
                <span className="tabular-nums opacity-90">({cartCount})</span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden w-10 h-10 flex items-center justify-center border border-[#E2DFD9] text-[#181716] hover:bg-[#ECEAE6] transition-colors shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#6E2B38]"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="قائمة الجوال"
            className="md:hidden border-t border-[#E2DFD9] bg-[#F8F7F5] px-5 py-4 flex flex-col gap-1"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 text-[15px] font-medium text-[#181716] border-b border-[#E2DFD9]/60 last:border-b-0 hover:text-[#6E2B38] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}
      </header>
    </div>
  );
}
