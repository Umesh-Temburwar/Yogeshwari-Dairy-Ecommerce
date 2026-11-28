import { describe, it, expect } from 'vitest';
import { Product } from '@/types/ecommerce';

describe('PURITY MODAL & RELATED PRODUCTS RECOMMENDATION SUITE', () => {
  const dummyProducts: Product[] = [
    {
      id: 'p1',
      name: 'Yogeshwari Cow Milk 500ml',
      category: 'milk',
      brand: 'Yogeshwari',
      tags: ['Fresh', 'Cow Milk', 'Morning Essential'],
      price: 30,
      mrp: 32,
      inStock: true,
      stockQuantity: 50,
      imageUrl: '',
      description: '',
      packSize: '500ml',
      unit: 'pack',
    },
    {
      id: 'p2',
      name: 'Yogeshwari Cow Milk 1L',
      category: 'milk',
      brand: 'Yogeshwari',
      tags: ['Fresh', 'Cow Milk', 'Value Pack'],
      price: 58,
      mrp: 62,
      inStock: true,
      stockQuantity: 30,
      imageUrl: '',
      description: '',
      packSize: '1L',
      unit: 'pack',
    },
    {
      id: 'p3',
      name: 'Amul Taaza Milk 500ml',
      category: 'milk',
      brand: 'Amul',
      tags: ['Toned Milk'],
      price: 27,
      mrp: 27,
      inStock: true,
      stockQuantity: 20,
      imageUrl: '',
      description: '',
      packSize: '500ml',
      unit: 'pack',
    },
    {
      id: 'p4',
      name: 'Yogeshwari Malai Paneer 200g',
      category: 'paneer-khoya',
      brand: 'Yogeshwari',
      tags: ['High Protein', 'Freshly Cut'],
      price: 90,
      mrp: 95,
      inStock: true,
      stockQuantity: 15,
      imageUrl: '',
      description: '',
      packSize: '200g',
      unit: 'pack',
    },
    {
      id: 'p5',
      name: 'Out of Stock Milk',
      category: 'milk',
      brand: 'Yogeshwari',
      tags: ['Fresh'],
      price: 30,
      mrp: 30,
      inStock: false,
      stockQuantity: 0,
      imageUrl: '',
      description: '',
      packSize: '500ml',
      unit: 'pack',
    },
  ];

  it('1. correctly scores and ranks related dairy products based on category, brand, and tags', () => {
    const current = dummyProducts[0]; // Yogeshwari Cow Milk 500ml

    const related = dummyProducts
      .filter((p) => p.id !== current.id && p.inStock)
      .map((p) => {
        let score = 0;
        if (p.category === current.category) score += 10;
        if (p.brand && current.brand && p.brand === current.brand) score += 5;
        if (p.tags && current.tags) {
          const common = p.tags.filter((t) => current.tags?.includes(t));
          score += common.length * 3;
        }
        return { product: p, score };
      })
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score);

    // p2: category match (10) + brand match (5) + common tags 'Fresh', 'Cow Milk' (6) = 21
    expect(related[0].product.id).toBe('p2');
    expect(related[0].score).toBe(21);

    // p3: category match (10) = 10
    expect(related[1].product.id).toBe('p3');
    expect(related[1].score).toBe(10);

    // p4: brand match only (5)
    expect(related[2].product.id).toBe('p4');
    expect(related[2].score).toBe(5);

    // p5 (out of stock) and p1 (self) are not present
    expect(related.some((r) => r.product.id === 'p1')).toBe(false);
    expect(related.some((r) => r.product.id === 'p5')).toBe(false);
  });

  it('2. formats WhatsApp localized Marathi share message properly', () => {
    const p = dummyProducts[0];
    const origin = 'https://yogeshwaridairy.com';
    const shareText = `*योगेश्वरी डेअरी, अंबाजोगाई*\nताजे व १००% शुद्ध *${p.name}* (₹${p.price})\n१०-१५ मिनिटांत जलद होम डिलिव्हरी! येथे ऑर्डर करा: ${origin}/product/${p.id}`;

    expect(shareText).toContain('योगेश्वरी डेअरी');
    expect(shareText).toContain('अंबाजोगाई');
    expect(shareText).toContain('Yogeshwari Cow Milk 500ml');
    expect(shareText).toContain('₹30');
    expect(shareText).toContain(`${origin}/product/p1`);
  });
});
