import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { mockProducts } from '../data/products'

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const initialCategory = searchParams.get('category') || ''
  
  const [selectedCategory, setSelectedCategory] = useState(initialCategory)
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('newest')
  
  const categories = ['All', 'Laptop', 'Phone', 'Audio', 'Tablet', 'Gaming']
  
  const filteredProducts = mockProducts
    .filter(product => {
      const matchesCategory = selectedCategory === 'All' || !selectedCategory || product.category === selectedCategory
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase())
      return matchesCategory && matchesSearch
    })
    .sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price
      if (sortBy === 'price-high') return b.price - a.price
      return 0
    })
  
  const handleCategoryChange = (category) => {
    const value = category === 'All' ? '' : category
    setSelectedCategory(value)
    if (value) {
      setSearchParams({ category: value })
    } else {
      setSearchParams({})
    }
  }
  
  return (
    <div className="min-h-screen pt-20 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-charcoal mb-2">Semua Produk</h1>
          <p className="text-gray-500">Temukan gadget berkualitas sesuai kebutuhanmu</p>
        </div>
        
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="lg:w-64 flex-shrink-0">
            <div className="bg-white rounded-xl p-6 sticky top-24">
              <h3 className="font-semibold text-charcoal mb-4">Cari Produk</h3>
              <input
                type="text"
                placeholder="Nama produk..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input-field mb-6"
              />
              
              <h3 className="font-semibold text-charcoal mb-4">Kategori</h3>
              <div className="space-y-2 mb-6">
                {categories.map(category => (
                  <button
                    key={category}
                    onClick={() => handleCategoryChange(category)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                      (selectedCategory === category || (!selectedCategory && category === 'All'))
                        ? 'bg-sage-100 text-sage-700 font-medium'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    {category === 'All' ? 'Semua Kategori' : category}
                  </button>
                ))}
              </div>
              
              <h3 className="font-semibold text-charcoal mb-4">Urutkan</h3>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="input-field"
              >
                <option value="newest">Terbaru</option>
                <option value="price-low">Harga: Rendah ke Tinggi</option>
                <option value="price-high">Harga: Tinggi ke Rendah</option>
              </select>
            </div>
          </div>
          
          {/* Products Grid */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <p className="text-gray-500">
                Menampilkan {filteredProducts.length} produk
              </p>
            </div>
            
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-charcoal mb-2">Produk tidak ditemukan</h3>
                <p className="text-gray-500">Coba ubah filter atau kata kunci pencarianmu</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Products