import React, { useState, useMemo } from 'react';
import { ChevronRight } from 'lucide-react';
import { Product } from '@/types/ecommerce';
import { ProductCard } from '@/components/product/ProductCard';
import { SubcategoryTabs } from '@/components/category/SubcategoryTabs';
import { triggerHaptic } from '@/utils/haptics';

export interface CategoryRailGroup {
  slug: string;
  name: string;
  marathiName?: string;
  icon?: string;
  imageUrl?: string;
  items: Product[];
}

interface CategoryProductRailProps {
  group: CategoryRailGroup;
  onSelectCategory: (slug: string) => void;
  onOpenDetails: (product: Product) => void;
}

export const CategoryProductRail: React.FC<CategoryProductRailProps> = React.memo(
  ({ group, onSelectCategory, onOpenDetails }) => {
    const [selectedVariety, setSelectedVariety] = useState<string>('all');

    const visibleItems = useMemo(() => {
      if (group.slug !== 'milk-cream' || selectedVariety === 'all') {
        return group.items;
      }
      const regexMap: Record<string, RegExp> = {
        cow: /cow|गाय|gai/i,
        buffalo: /buffalo|म्हैस|mhais/i,
        a2: /a2|gir|गीर/i,
        toned: /toned|low.?fat|टोन्ड/i,
      };
      const reg = regexMap[selectedVariety];
      if (!reg) return group.items;
      return group.items.filter(
        (p) => reg.test(p.name) || (p.tags && p.tags.some((t) => reg.test(t)))
      );
    }, [group.slug, group.items, selectedVariety]);

    return (
      <section
        id={`category-section-${group.slug}`}
        className="bg-white rounded-2xl border border-slate-100 p-2.5 sm:p-4 shadow-2xs [content-visibility:auto] [contain-intrinsic-size:auto_260px]"
      >
        {/* Rail Header: Category Name + Marathi + Count + See all > */}
        <div className="flex items-center justify-between mb-2 sm:mb-3 px-1">
          <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl overflow-hidden bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0">
              {group.imageUrl ? (
                <img
                  src={group.imageUrl}
                  alt={group.name}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              ) : (
                <span className="text-xs sm:text-sm">{group.icon || '🥛'}</span>
              )}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <h3 className="font-extrabold text-xs sm:text-base text-slate-900 tracking-tight truncate">
                  {group.name}
                </h3>
                <span className="text-[9.5px] sm:text-[10px] font-bold px-1.5 py-0.2 sm:px-2 sm:py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200/80 shrink-0">
                  {group.items.length}
                </span>
              </div>
              {group.marathiName && (
                <p className="text-[10px] sm:text-[10.5px] text-slate-400 font-medium leading-none mt-0.5 hidden xs:block truncate">
                  {group.marathiName}
                </p>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              triggerHaptic('light');
              onSelectCategory(group.slug);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-0.5 cursor-pointer group shrink-0 ml-2"
            aria-label={`See all ${group.name}`}
          >
            <span>See all</span>
            <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

        {/* Subcategory variety tabs for milk & cream rail */}
        {group.slug === 'milk-cream' && (
          <div className="mb-2 px-1">
            <SubcategoryTabs
              selectedVariety={selectedVariety}
              onSelectVariety={setSelectedVariety}
            />
          </div>
        )}

        {/* Horizontally scrollable snap row of compact cards (~140px on mobile) */}
        <div className="flex items-stretch gap-2 sm:gap-3 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory py-0.5 px-0.5">
          {visibleItems.map((prod) => (
            <div
              key={prod.id}
              className="w-[136px] xs:w-[144px] sm:w-[160px] snap-start shrink-0 flex"
            >
              <ProductCard
                product={prod}
                onOpenDetails={onOpenDetails}
              />
            </div>
          ))}
        </div>
      </section>
    );
  },
  (prev, next) => {
    if (prev.group.slug !== next.group.slug) return false;
    if (prev.group.items.length !== next.group.items.length) return false;
    // Check if any product item reference or stock has changed
    for (let i = 0; i < prev.group.items.length; i++) {
      if (
        prev.group.items[i].id !== next.group.items[i].id ||
        prev.group.items[i].price !== next.group.items[i].price ||
        prev.group.items[i].stockQuantity !== next.group.items[i].stockQuantity ||
        prev.group.items[i].inStock !== next.group.items[i].inStock
      ) {
        return false;
      }
    }
    return true;
  }
);
