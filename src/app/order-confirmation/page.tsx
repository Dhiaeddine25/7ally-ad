import Link from 'next/link';

export default function OrderConfirmationPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 text-center">
        <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        
        <h1 className="text-3xl md:text-4xl font-bold text-brown-900 font-[family-name:var(--font-playfair)] mb-4">
          Order Confirmed!
        </h1>
        
        <p className="text-lg text-brown-700 mb-8">
          Thank you for your order! We've received your request and will process it shortly.
        </p>
        
        <div className="bg-cream-100 rounded-xl p-6 mb-8 text-left">
          <h2 className="text-xl font-semibold text-brown-900 mb-4">What happens next?</h2>
          <ul className="space-y-3">
            <li className="flex items-start space-x-3">
              <svg className="w-6 h-6 text-primary-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-brown-700">You will receive a confirmation call within 24 hours</span>
            </li>
            <li className="flex items-start space-x-3">
              <svg className="w-6 h-6 text-primary-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-brown-700">Our team will prepare your fresh desserts</span>
            </li>
            <li className="flex items-start space-x-3">
              <svg className="w-6 h-6 text-primary-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-brown-700">Your order will be delivered to your address</span>
            </li>
          </ul>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/" className="btn-primary">
            Back to Home
          </Link>
          <Link href="/shop" className="btn-secondary">
            Continue Shopping
          </Link>
        </div>
        
        <div className="mt-8 pt-8 border-t border-cream-300">
          <p className="text-brown-600 mb-2">Need help with your order?</p>
          <Link href="/contact" className="text-primary-600 hover:text-primary-700 font-medium">
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}
