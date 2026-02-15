'use client';

import { use } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { getProductById } from '@/data/products';
import { useCart } from '@/context/CartContext';

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const product = getProductById(id);
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h1 className="text-3xl font-bold text-brown-900 mb-4">Product Not Found</h1>
        <Link href="/shop" className="btn-primary">
          Back to Shop
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link href="/shop" className="inline-flex items-center text-primary-600 hover:text-primary-700 mb-8">
        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back to Shop
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Product Image */}
        <div className="relative h-[400px] md:h-[600px] rounded-2xl overflow-hidden shadow-2xl">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>

        {/* Product Details */}
        <div className="space-y-6">
          <div>
            <span className="inline-block bg-primary-100 text-primary-700 px-4 py-1 rounded-full text-sm font-medium mb-4">
              {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-brown-900 font-[family-name:var(--font-playfair)] mb-4">
              {product.name}
            </h1>
            <p className="text-lg text-brown-600 leading-relaxed">
              {product.description}
            </p>
          </div>

          <div className="border-t border-b border-cream-300 py-6">
            <p className="text-4xl font-bold text-primary-600">
              {product.price} DA
            </p>
          </div>

          {/* Quantity Selector */}
          <div className="space-y-4">
            <label className="block text-brown-800 font-medium">Quantity</label>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-12 h-12 bg-cream-200 hover:bg-cream-300 rounded-lg font-bold text-brown-800 transition-colors"
              >
                -
              </button>
              <span className="text-2xl font-semibold text-brown-900 w-12 text-center">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-12 h-12 bg-cream-200 hover:bg-cream-300 rounded-lg font-bold text-brown-800 transition-colors"
              >
                +
              </button>
            </div>
          </div>

          {/* Add to Cart Button */}
          <div className="space-y-4">
            <button
              onClick={handleAddToCart}
              className="w-full btn-primary text-lg py-4"
            >
              {addedToCart ? '✓ Added to Cart!' : 'Add to Cart'}
            </button>
            <Link
              href="/cart"
              className="block w-full text-center btn-secondary"
            >
              View Cart
            </Link>
          </div>

          {/* Product Features */}
          <div className="bg-cream-50 rounded-xl p-6 space-y-3">
            <div className="flex items-center space-x-3">
              <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span className="text-brown-700">Fresh ingredients</span>
            </div>
            <div className="flex items-center space-x-3">
              <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span className="text-brown-700">Handmade with care</span>
            </div>
            <div className="flex items-center space-x-3">
              <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span className="text-brown-700">Delivery across Algeria</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
