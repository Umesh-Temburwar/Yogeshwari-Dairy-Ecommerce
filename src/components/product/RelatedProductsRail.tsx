import React, { useMemo } from 'react';
import { Product } from '@/types/ecommerce';
import { ProductCard } from '@/components/product/ProductCard';

interface RelatedProductsRailProps {
  currentProduct: Product;
  allProducts: Product[];
  onOpenDetails: (product: Product) => void;
  className?: string;
}

export const RelatedProductsRail: React.FC<RelatedProductsRailProps> = ({
  currentProduct,
  allProducts,
  onOpenDetails,
  className = '',
}) => {
  const related = useMemo(() => {
    return allProducts
      .filter((p) => p.id !== currentProduct.id && p.inStock)
      .map((p) => {
        let score = 0;
        if (p.category === currentProduct.category) score += 10;
        if (p.brand && currentProduct.brand && p.brand === currentProduct.brand) score += 5;
        if (p.tags && currentProduct.tags) {
          const common = p.tags.filter((t) => currentProduct.tags?.includes(t));
          score += common.length * 3;
        }
        return { product: p, score };
      })
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 8)
      .map((item) => item.product);
  }, [currentProduct, allProducts]);

  if (related.length === 0) return null;

  return (
    <section className={`bg-white rounded-3xl border border-slate-100 p-4 sm:p-6 shadow-xs ${className}`}>
      <div className="flex items-center justify-between mb-3 px-1">
        <div>
          <h3 className="text-sm sm:text-base font-black text-slate-900 tracking-tight">
            Similar Fresh Dairy Items
          </h3>
          <p className="text-[11px] text-emerald-800 font-bold">
            संबंधित ताजी उत्पादने
          </p>
        </div>
        <span className="text-xs font-bold text-slate-500">
          {related.length} items
        </span>
      </div>

      <div className="flex items-stretch gap-2.5 sm:gap-3.5 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory py-1">
        {related.map((prod) => (
          <div
            key={prod.id}
            className="w-[140px] xs:w-[150px] sm:w-[170px] snap-start shrink-0 flex"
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
};
