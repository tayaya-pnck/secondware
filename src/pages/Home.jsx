import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { mockProducts } from '../data/products'

const Home = () => {
  const featuredProducts = mockProducts.slice(0, 4)
  
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-sage-50 to-cream pt-24 pb-16 overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #6B8E6B 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-charcoal mb-6">
              Gadget Secondhand{' '}
              <span className="text-sage-500">Berkualitas</span>
              <br />dengan Harga Terjangkau
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              Temukan laptop, hp, audio, dan gadget favoritmu dengan kualitas terbaik dan harga bersahabat.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/products" className="btn-primary">
                Lihat Produk
              </Link>
              <Link to="/products?category=Laptop" className="btn-outline">
                Kategori Laptop
              </Link>
            </div>
          </div>
          
          {/* Stats */}
          <div className="flex justify-center gap-12 mt-12">
            <div className="text-center">
              <div className="text-3xl font-bold text-sage-600">500+</div>
              <div className="text-gray-500 text-sm">Produk Terjual</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-sage-600">98%</div>
              <div className="text-gray-500 text-sm">Kepuasan Klien</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-sage-600">50+</div>
              <div className="text-gray-500 text-sm">Brand Tersedia</div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Why Choose Us */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-center text-charcoal mb-12">
            Mengapa Memilih SecondWare?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-sage-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-sage-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="font-semibold text-charcoal mb-2">Garansi Kualitas</h3>
              <p className="text-gray-500 text-sm">Semua produk melewati pemeriksaan kualitas</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-sage-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-sage-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-semibold text-charcoal mb-2">Harga Bersaing</h3>
              <p className="text-gray-500 text-sm">Kualitas terbaik dengan harga secondhand</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-sage-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-sage-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </div>
              <h3 className="font-semibold text-charcoal mb-2">Garansi Toko</h3>
              <p className="text-gray-500 text-sm">30 hari garansi penggantian</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-sage-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-sage-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <h3 className="font-semibold text-charcoal mb-2">Respons Cepat</h3>
              <p className="text-gray-500 text-sm">Tim support siap membantu 24/7</p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Featured Products */}
      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-charcoal">Produk Unggulan</h2>
            <Link to="/products" className="text-sage-600 font-medium hover:text-sage-700">
              Lihat Semua →
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA */}
      <section className="py-16 bg-sage-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Siap Belanja Gadget Impian?
          </h2>
          <p className="text-sage-100 mb-8 max-w-2xl mx-auto">
            Jelajahi koleksi lengkap gadget secondhand berkualitas kami. Mulai dari laptop, hp, hingga audio.
          </p>
          <Link to="/products" className="inline-block px-8 py-3 bg-white text-sage-600 font-semibold rounded-lg hover:bg-sage-50 transition-colors">
            Belanja Sekarang
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Home