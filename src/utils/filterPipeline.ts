import { Product } from '@/types/ecommerce';
import { FilterFacets, SortOption } from '@/types/flipkart';
import { getCategorySlugForProduct } from '@/constants/categories';
import { getProductBrand } from '@/utils/brands';
import { searchAndRankProducts } from './searchScorer';

export interface FilterParams {
  products: Product[];
  selectedCategory: string;
  selectedBrand: string;
  searchQuery: string;
  facets: FilterFacets;
  sortOption: SortOption;
}

export function applyProductFilters({
  products,
  selectedCategory,
  selectedBrand,
  searchQuery,
  facets,
  sortOption,
}: FilterParams): Product[] {
  // 1. Search Query & Scoring
  let list = searchQuery ? searchAndRankProducts(products, searchQuery) : [...products];

  // 2. Category Filter
  if (selectedCategory && selectedCategory !== 'all') {
    list = list.filter((p) => {
      const slug = getCategorySlugForProduct(p.category, p.name);
      return slug === selectedCategory || p.category === selectedCategory;
    });
  }

  // 3. Selected Brand (Hero/Strip selection)
  if (selectedBrand && selectedBrand !== 'All') {
    const brandLower = selectedBrand.toLowerCase();
    list = list.filter((p) => getProductBrand(p).toLowerCase() === brandLower);
  }

  // 4. Facet Brands Multi-Select
  if (facets.selectedBrands && facets.selectedBrands.length > 0) {
    const lowerBrands = facets.selectedBrands.map((b) => b.toLowerCase());
    list = list.filter((p) => lowerBrands.includes(getProductBrand(p).toLowerCase()));
  }

  // 5. Price Range
  const [minPrice, maxPrice] = facets.priceRange;
  if (minPrice > 0 || maxPrice < 2000) {
    list = list.filter((p) => p.price >= minPrice && p.price <= maxPrice);
  }

  // 6. Discount Threshold
  if (facets.minDiscount !== null && facets.minDiscount !== undefined) {
    list = list.filter((p) => {
      const disc =
        p.discountPercentage ||
        (p.mrp > p.price ? Math.round(((p.mrp - p.price) / p.mrp) * 100) : 0);
      return disc >= (facets.minDiscount || 0);
    });
  }

  // 7. In-Stock Only
  if (facets.inStockOnly) {
    list = list.filter((p) => p.inStock && p.stockQuantity > 0);
  }

  // 8. Fast Delivery Only (<= 15 mins)
  if (facets.fastDeliveryOnly) {
    list = list.filter((p) => (p.deliveryEtaMins || 10) <= 15);
  }

  // 9. Sorting (Relevance, Price, Popularity, Newest)
  switch (sortOption) {
    case 'price_asc':
      list.sort((a, b) => a.price - b.price);
      break;
    case 'price_desc':
      list.sort((a, b) => b.price - a.price);
      break;
    case 'popularity':
      list.sort((a, b) => (b.isBestseller ? 1 : 0) - (a.isBestseller ? 1 : 0));
      break;
    case 'newest':
      list.sort((a, b) => String(b.id).localeCompare(String(a.id)));
      break;
    case 'relevance':
    default:
      if (!searchQuery) {
        list.sort((a, b) => (b.isFreshToday ? 1 : 0) - (a.isFreshToday ? 1 : 0));
      }
      break;
  }

  return list;
}
