import Image from 'next/image';

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-brown-900 font-[family-name:var(--font-playfair)] mb-4">
          About 7ally_ad
        </h1>
        <p className="text-lg text-brown-600 max-w-3xl mx-auto">
          Bringing sweetness to every corner of Algeria with handcrafted desserts made with love
        </p>
      </div>

      {/* Our Story */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
        <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-xl">
          <Image
            src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&q=80"
            alt="Our bakery"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
        <div className="space-y-4">
          <h2 className="text-3xl font-bold text-brown-900 font-[family-name:var(--font-playfair)]">
            Our Story
          </h2>
          <p className="text-brown-700 leading-relaxed">
            Founded with a passion for creating memorable moments through exceptional desserts, 
            7ally_ad has become a trusted name for quality sweets across Algeria. Our journey began 
            with a simple belief: everyone deserves access to premium, delicious desserts made with 
            the finest ingredients.
          </p>
          <p className="text-brown-700 leading-relaxed">
            Today, we proudly serve all 58 wilayas of Algeria, delivering happiness one dessert at 
            a time. Each product is crafted by skilled artisans who pour their expertise and passion 
            into every creation.
          </p>
        </div>
      </div>

      {/* Our Values */}
      <div className="bg-cream-100 rounded-2xl p-8 md:p-12 mb-16">
        <h2 className="text-3xl font-bold text-brown-900 text-center font-[family-name:var(--font-playfair)] mb-12">
          Our Values
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-20 h-20 bg-primary-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-brown-900 mb-2">Quality</h3>
            <p className="text-brown-600">
              We use only premium ingredients to ensure every bite is perfect
            </p>
          </div>
          <div className="text-center">
            <div className="w-20 h-20 bg-primary-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-brown-900 mb-2">Passion</h3>
            <p className="text-brown-600">
              Every dessert is made with care, love, and attention to detail
            </p>
          </div>
          <div className="text-center">
            <div className="w-20 h-20 bg-primary-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-brown-900 mb-2">Community</h3>
            <p className="text-brown-600">
              Serving all Algerians with dedication and excellent service
            </p>
          </div>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="space-y-4">
          <h2 className="text-3xl font-bold text-brown-900 font-[family-name:var(--font-playfair)]">
            Why Choose Us?
          </h2>
          <ul className="space-y-4">
            <li className="flex items-start space-x-3">
              <svg className="w-6 h-6 text-primary-600 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span className="text-brown-700">Nationwide delivery across all 58 wilayas</span>
            </li>
            <li className="flex items-start space-x-3">
              <svg className="w-6 h-6 text-primary-600 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span className="text-brown-700">Fresh, handcrafted desserts daily</span>
            </li>
            <li className="flex items-start space-x-3">
              <svg className="w-6 h-6 text-primary-600 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span className="text-brown-700">Premium ingredients, no compromises</span>
            </li>
            <li className="flex items-start space-x-3">
              <svg className="w-6 h-6 text-primary-600 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span className="text-brown-700">Custom orders for special occasions</span>
            </li>
            <li className="flex items-start space-x-3">
              <svg className="w-6 h-6 text-primary-600 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span className="text-brown-700">Fast and reliable service</span>
            </li>
          </ul>
        </div>
        <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-xl">
          <Image
            src="https://images.unsplash.com/photo-1587241321921-91a834d82ffc?w=800&q=80"
            alt="Delicious desserts"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
      </div>
    </div>
  );
}
