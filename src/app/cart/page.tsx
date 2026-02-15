'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart();

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <svg
            className="w-24 h-24 mx-auto text-brown-300 mb-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
            />
          </svg>
          <h1 className="text-3xl font-bold text-brown-900 mb-4">Your Cart is Empty</h1>
          <p className="text-brown-600 mb-8">Add some delicious desserts to your cart!</p>
          <Link href="/shop" className="btn-primary">
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold text-brown-900 font-[family-name:var(--font-playfair)] mb-8">
        Shopping Cart
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item) => (
            <div key={item.id} className="bg-white rounded-xl shadow-md p-4 md:p-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="relative w-full md:w-32 h-32 flex-shrink-0 rounded-lg overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover"
                    sizes="128px"
                  />
                </div>
                <div className="flex-grow space-y-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-xl font-semibold text-brown-900">{item.name}</h3>
                      <p className="text-brown-600 text-sm">{item.category}</p>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-500 hover:text-red-700 transition-colors"
                      aria-label="Remove item"
                    >
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                        />
                      </svg>
                    </button>
                  </div>
                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-8 h-8 bg-cream-200 hover:bg-cream-300 rounded font-bold text-brown-800 transition-colors"
                      >
                        -
                      </button>
                      <span className="text-lg font-semibold text-brown-900 w-8 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-8 bg-cream-200 hover:bg-cream-300 rounded font-bold text-brown-800 transition-colors"
                      >
                        +
                      </button>
                    </div>
                    <p className="text-xl font-bold text-primary-600">
                      {item.price * item.quantity} DA
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
          <button
            onClick={clearCart}
            className="text-red-500 hover:text-red-700 font-medium transition-colors"
          >
            Clear Cart
          </button>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-md p-6 sticky top-24">
            <h2 className="text-2xl font-bold text-brown-900 mb-6">Order Summary</h2>
            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-brown-700">
                <span>Subtotal</span>
                <span>{getCartTotal()} DA</span>
              </div>
              <div className="flex justify-between text-brown-700">
                <span>Delivery</span>
                <span>Calculated at checkout</span>
              </div>
              <div className="border-t border-cream-300 pt-4 flex justify-between items-center">
                <span className="text-xl font-bold text-brown-900">Total</span>
                <span className="text-2xl font-bold text-primary-600">
                  {getCartTotal()} DA
                </span>
              </div>
            </div>
            <Link href="/checkout" className="block w-full btn-primary text-center">
              Proceed to Checkout
            </Link>
            <Link
              href="/shop"
              className="block w-full text-center mt-4 text-primary-600 hover:text-primary-700 font-medium transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
