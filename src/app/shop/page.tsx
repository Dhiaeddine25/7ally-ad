'use client';

import { useState } from 'react';
import ProductCard from '@/components/ProductCard';
import { products, getProductsByCategory } from '@/data/products';

type Category = 'all' | 'cakes' | 'cookies' | 'pastries';

export default function ShopPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category>('all');

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-brown-900 font-[family-name:var(--font-playfair)] mb-4">
          Our Shop
        </h1>
        <p className="text-lg text-brown-600 max-w-2xl mx-auto">
          Browse our selection of handcrafted desserts and treats
        </p>
      </div>

      {/* Search and Filter */}
      <div className="mb-8 space-y-4">
        {/* Search Bar */}
        <div className="relative max-w-xl mx-auto">
          <input
            type="text"
            placeholder="Search for desserts..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="input-field pl-12"
          />
          <svg
            className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-brown-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-6 py-2 rounded-full font-medium transition-all ${
              selectedCategory === 'all'
                ? 'bg-primary-500 text-white shadow-lg'
                : 'bg-white text-brown-700 hover:bg-cream-100'
            }`}
          >
            All Products
          </button>
          <button
            onClick={() => setSelectedCategory('cakes')}
            className={`px-6 py-2 rounded-full font-medium transition-all ${
              selectedCategory === 'cakes'
                ? 'bg-primary-500 text-white shadow-lg'
                : 'bg-white text-brown-700 hover:bg-cream-100'
            }`}
          >
            Cakes
          </button>
          <button
            onClick={() => setSelectedCategory('cookies')}
            className={`px-6 py-2 rounded-full font-medium transition-all ${
              selectedCategory === 'cookies'
                ? 'bg-primary-500 text-white shadow-lg'
                : 'bg-white text-brown-700 hover:bg-cream-100'
            }`}
          >
            Cookies
          </button>
          <button
            onClick={() => setSelectedCategory('pastries')}
            className={`px-6 py-2 rounded-full font-medium transition-all ${
              selectedCategory === 'pastries'
                ? 'bg-primary-500 text-white shadow-lg'
                : 'bg-white text-brown-700 hover:bg-cream-100'
            }`}
          >
            Pastries
          </button>
        </div>
      </div>

      {/* Products Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-xl text-brown-600">No products found matching your criteria.</p>
        </div>
      )}
    </div>
  );
}
