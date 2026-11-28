import React, { useState } from 'react';
import { SlidersHorizontal, ArrowUpDown, X, Check } from 'lucide-react';
import { FilterFacets, SortOption } from '@/types/flipkart';
import { triggerHaptic } from '@/utils/haptics';
import { PriceRangePresets } from './PriceRangePresets';

interface MobileFilterDrawerProps {
  facets: FilterFacets;
  onUpdateFacets: (updater: (prev: FilterFacets) => FilterFacets) => void;
  onResetFacets: () => void;
  availableBrands: { name: string; count: number }[];
  sortOption: SortOption;
  onSelectSort: (sort: SortOption) => void;
  totalFilteredCount: number;
}

export const MobileFilterDrawer: React.FC<MobileFilterDrawerProps> = ({
  facets,
  onUpdateFacets,
  onResetFacets,
  availableBrands,
  sortOption,
  onSelectSort,
  totalFilteredCount,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'price' | 'brand' | 'discount'>('price');

  const activeFilterCount =
    facets.selectedBrands.length +
    (facets.minDiscount ? 1 : 0) +
    (facets.priceRange[0] > 0 || facets.priceRange[1] < 2000 ? 1 : 0) +
    (facets.fastDeliveryOnly ? 1 : 0);

  const sortOptionsList: { value: SortOption; label: string }[] = [
    { value: 'relevance', label: 'Relevance' },
    { value: 'popularity', label: 'Popularity' },
    { value: 'price_asc', label: 'Price -- Low to High' },
    { value: 'price_desc', label: 'Price -- High to Low' },
    { value: 'newest', label: 'Newest First' },
  ];

  return (
    <>
      {/* Mobile Sticky Floating Filter & Sort Bar (Blinkit Style) */}
      <div className="md:hidden fixed bottom-14 left-3 right-3 z-30 bg-white/95 backdrop-blur-md border border-slate-200/90 rounded-2xl shadow-float p-1.5 flex items-center justify-around">
        <button
          type="button"
          onClick={() => {
            triggerHaptic('light');
            setIsSortOpen(true);
          }}
          className="flex-1 min-h-[44px] flex items-center justify-center gap-1.5 py-2.5 text-xs font-bold text-slate-800 border-r border-slate-200 cursor-pointer"
        >
          <ArrowUpDown className="w-4 h-4 text-emerald-700" />
          <span>Sort</span>
        </button>

        <button
          type="button"
          onClick={() => {
            triggerHaptic('light');
            setIsOpen(true);
          }}
          className="flex-1 min-h-[44px] flex items-center justify-center gap-1.5 py-2.5 text-xs font-bold text-slate-800 cursor-pointer relative"
        >
          <SlidersHorizontal className="w-4 h-4 text-emerald-700" />
          <span>Filter</span>
          {activeFilterCount > 0 && (
            <span className="w-4.5 h-4.5 rounded-full bg-emerald-700 text-white text-[10px] font-black flex items-center justify-center leading-none">
              {activeFilterCount}
            </span>
          )}
        </button>
      </div>

      {/* Mobile Sort Modal */}
      {isSortOpen && (
        <div className="fixed inset-0 z-50 flex items-end bg-black/60 backdrop-blur-xs animate-fade-in">
          <div className="w-full bg-white rounded-t-3xl p-4 animate-slide-up pb-safe">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <span className="font-extrabold text-sm text-slate-900 uppercase tracking-wide">Sort By</span>
              <button
                type="button"
                onClick={() => setIsSortOpen(false)}
                className="w-11 h-11 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:text-slate-800 cursor-pointer"
                aria-label="Close sort dialog"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="py-2 space-y-1">
              {sortOptionsList.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => {
                    triggerHaptic('light');
                    onSelectSort(opt.value);
                    setIsSortOpen(false);
                  }}
                  className={`w-full py-3 px-3.5 rounded-xl text-left text-xs font-semibold flex items-center justify-between cursor-pointer transition-colors ${
                    sortOption === opt.value
                      ? 'text-emerald-800 bg-emerald-50 font-bold'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span>{opt.label}</span>
                  {sortOption === opt.value && <Check className="w-4 h-4 text-emerald-700" />}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Filter Bottom Sheet Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end bg-black/60 backdrop-blur-xs animate-fade-in">
          <div className="w-full max-h-[82vh] bg-white rounded-t-3xl flex flex-col animate-slide-up overflow-hidden pb-safe">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-slate-200">
              <div>
                <span className="font-extrabold text-sm text-slate-900 uppercase">Filters</span>
                <span className="text-xs text-slate-500 ml-2">({totalFilteredCount} items)</span>
              </div>
              <div className="flex items-center gap-3">
                {activeFilterCount > 0 && (
                  <button
                    type="button"
                    onClick={() => onResetFacets()}
                    className="text-xs font-bold text-emerald-700 uppercase cursor-pointer hover:underline"
                  >
                    Clear All
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="w-11 h-11 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:text-slate-800 cursor-pointer"
                  aria-label="Close filters dialog"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Split view: Left tabs, Right options */}
            <div className="flex flex-1 overflow-hidden min-h-[300px]">
              {/* Left Tabs */}
              <div className="w-1/3 bg-slate-50 border-r border-slate-200 text-xs font-semibold">
                {[
                  { key: 'price', label: 'Price' },
                  { key: 'brand', label: 'Brand' },
                  { key: 'discount', label: 'Discount' },
                ].map((t) => (
                  <button
                    key={t.key}
                    type="button"
                    onClick={() => setActiveTab(t.key as any)}
                    className={`w-full min-h-[44px] py-3 px-3 text-left transition-colors cursor-pointer border-b border-slate-100 flex items-center ${
                      activeTab === t.key
                        ? 'bg-white text-emerald-700 font-bold border-l-4 border-l-emerald-600'
                        : 'text-slate-700'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {/* Right Content */}
              <div className="w-2/3 p-3 overflow-y-auto text-xs space-y-2">
                {activeTab === 'price' && (
                  <div className="p-1">
                    <PriceRangePresets
                      currentRange={facets.priceRange}
                      onSelectRange={(range) => {
                        onUpdateFacets((prev) => ({ ...prev, priceRange: range }));
                      }}
                    />
                  </div>
                )}

                {activeTab === 'brand' && (
                  <div className="space-y-1.5 max-h-60 overflow-y-auto">
                    {availableBrands
                      .filter((b) => b.name !== 'All')
                      .map((b) => {
                        const isChecked = facets.selectedBrands.includes(b.name);
                        return (
                          <label
                            key={b.name}
                            className="flex items-center justify-between min-h-[44px] p-2.5 rounded-xl border border-slate-100 cursor-pointer hover:bg-slate-50"
                          >
                            <span className="font-medium text-slate-800">{b.name}</span>
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => {
                                onUpdateFacets((prev) => ({
                                  ...prev,
                                  selectedBrands: isChecked
                                    ? prev.selectedBrands.filter((n) => n !== b.name)
                                    : [...prev.selectedBrands, b.name],
                                }));
                              }}
                              className="w-4 h-4 text-emerald-600 rounded focus:ring-emerald-500"
                            />
                          </label>
                        );
                      })}
                  </div>
                )}

                {activeTab === 'discount' && (
                  <div className="space-y-2">
                    {[30, 20, 10].map((disc) => (
                      <button
                        key={disc}
                        type="button"
                        onClick={() =>
                          onUpdateFacets((prev) => ({
                            ...prev,
                            minDiscount: prev.minDiscount === disc ? null : disc,
                          }))
                        }
                        className={`w-full py-2.5 px-3 rounded-xl text-left border flex items-center justify-between transition-colors ${
                          facets.minDiscount === disc
                            ? 'bg-emerald-50 border-emerald-600 text-emerald-900 font-bold'
                            : 'border-slate-200 text-slate-700'
                        }`}
                      >
                        <span>{disc}% or more</span>
                        {facets.minDiscount === disc && <Check className="w-4 h-4 text-emerald-700" />}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Bottom Apply Action */}
            <div className="p-3 border-t border-slate-200 bg-slate-50 flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  triggerHaptic('medium');
                  setIsOpen(false);
                }}
                className="flex-1 py-3 bg-[#0C831F] hover:bg-[#086617] text-white text-xs font-extrabold rounded-xl cursor-pointer shadow-xs text-center transition-colors"
              >
                Apply Filters ({totalFilteredCount} Items)
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
