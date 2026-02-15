'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { algerianWilayas } from '@/data/wilayas';

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, getCartTotal, clearCart } = useCart();
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    address: '',
    wilaya: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h1 className="text-3xl font-bold text-brown-900 mb-4">Your Cart is Empty</h1>
        <p className="text-brown-600 mb-8">Add items to your cart before checking out.</p>
        <button
          onClick={() => router.push('/shop')}
          className="btn-primary"
        >
          Go to Shop
        </button>
      </div>
    );
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.fullName || !formData.phone || !formData.address || !formData.wilaya) {
      alert('Please fill in all fields');
      return;
    }

    setIsSubmitting(true);
    
    // Simulate order processing
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    // Clear cart and redirect to confirmation
    clearCart();
    router.push('/order-confirmation');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold text-brown-900 font-[family-name:var(--font-playfair)] mb-8">
        Checkout
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Checkout Form */}
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-md p-6 md:p-8 space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-brown-900 mb-6">Delivery Information</h2>
              
              <div className="space-y-4">
                <div>
                  <label htmlFor="fullName" className="block text-brown-800 font-medium mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    className="input-field"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-brown-800 font-medium mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+213"
                    className="input-field"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="wilaya" className="block text-brown-800 font-medium mb-2">
                    Wilaya *
                  </label>
                  <select
                    id="wilaya"
                    name="wilaya"
                    value={formData.wilaya}
                    onChange={handleInputChange}
                    className="input-field"
                    required
                  >
                    <option value="">Select a wilaya</option>
                    {algerianWilayas.map((wilaya) => (
                      <option key={wilaya.code} value={wilaya.name}>
                        {wilaya.code} - {wilaya.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="address" className="block text-brown-800 font-medium mb-2">
                    Delivery Address *
                  </label>
                  <textarea
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    rows={4}
                    className="input-field"
                    placeholder="Enter your complete delivery address"
                    required
                  />
                </div>
              </div>
            </div>

            <div className="pt-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Processing Order...' : 'Place Order'}
              </button>
            </div>
          </form>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-md p-6 sticky top-24">
            <h2 className="text-2xl font-bold text-brown-900 mb-6">Order Summary</h2>
            <div className="space-y-3 mb-6 max-h-64 overflow-y-auto">
              {cart.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span className="text-brown-700">
                    {item.name} × {item.quantity}
                  </span>
                  <span className="font-semibold text-brown-900">
                    {item.price * item.quantity} DA
                  </span>
                </div>
              ))}
            </div>
            <div className="border-t border-cream-300 pt-4 space-y-2">
              <div className="flex justify-between text-brown-700">
                <span>Subtotal</span>
                <span>{getCartTotal()} DA</span>
              </div>
              <div className="flex justify-between text-brown-700">
                <span>Delivery Fee</span>
                <span>Free</span>
              </div>
              <div className="border-t border-cream-300 pt-2 flex justify-between items-center">
                <span className="text-xl font-bold text-brown-900">Total</span>
                <span className="text-2xl font-bold text-primary-600">
                  {getCartTotal()} DA
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
