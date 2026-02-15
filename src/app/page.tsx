import Link from 'next/link';
import Image from 'next/image';
import ProductCard from '@/components/ProductCard';
import { getFeaturedProducts } from '@/data/products';

export default function Home() {
  const featuredProducts = getFeaturedProducts();

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-100 via-cream-100 to-primary-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-fade-in">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-brown-900 font-[family-name:var(--font-playfair)] leading-tight">
                Delicious Sweets
                <span className="block text-gradient mt-2">
                  Delivered to Your Door
                </span>
              </h1>
              <p className="text-lg md:text-xl text-brown-700">
                Experience the finest cakes, pastries, and desserts across all 58 wilayas of Algeria. 
                Freshly made with love, delivered with care.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link href="/shop" className="btn-primary text-center">
                  Shop Now
                </Link>
                <Link href="/about" className="btn-secondary text-center">
                  Learn More
                </Link>
              </div>
            </div>
            <div className="relative h-[400px] md:h-[500px]">
              <Image
                src="https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=800&q=80"
                alt="Delicious desserts"
                fill
                className="object-cover rounded-3xl shadow-2xl"
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-primary-200 rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-cream-300 rounded-full opacity-20 blur-3xl"></div>
      </section>

      {/* Featured Products Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-brown-900 font-[family-name:var(--font-playfair)] mb-4">
            Featured Products
          </h2>
          <p className="text-lg text-brown-600 max-w-2xl mx-auto">
            Discover our most popular desserts, crafted with premium ingredients and traditional recipes
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="text-center mt-12">
          <Link href="/shop" className="btn-primary">
            View All Products
          </Link>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="bg-cream-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-brown-900 text-center font-[family-name:var(--font-playfair)] mb-12">
            Why Choose 7ally_ad?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-brown-900 mb-2">Premium Quality</h3>
              <p className="text-brown-600">
                Only the finest ingredients for unforgettable taste
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-brown-900 mb-2">Fast Delivery</h3>
              <p className="text-brown-600">
                Nationwide delivery across all 58 wilayas
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-brown-900 mb-2">Made with Love</h3>
              <p className="text-brown-600">
                Every dessert is crafted with passion and care
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-primary-500 to-primary-700 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white font-[family-name:var(--font-playfair)] mb-4">
            Ready to Satisfy Your Sweet Tooth?
          </h2>
          <p className="text-primary-100 text-lg mb-8 max-w-2xl mx-auto">
            Order now and enjoy our delicious desserts delivered right to your doorstep
          </p>
          <Link
            href="/shop"
            className="inline-block bg-white text-primary-600 font-semibold py-4 px-8 rounded-lg hover:bg-cream-50 transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Start Shopping
          </Link>
        </div>
      </section>
    </div>
  );
}
