import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { mockProducts, getConditionColor } from '../data/products'

const ProductDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const [quantity, setQuantity] = useState(1)
  
  const product = mockProducts.find(p => p.id === id)
  
  if (!product) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-charcoal mb-4">Produk tidak ditemukan</h2>
          <Link to="/products" className="text-sage-600 hover:text-sage-700">
            Kembali ke produk
          </Link>
        </div>
      </div>
    )
  }
  
  const handleAddToCart = () => {
    addToCart(product, quantity)
    navigate('/cart')
  }
  
  return (
    <div className="min-h-screen pt-20 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
          <Link to="/" className="hover:text-sage-600">Beranda</Link>
          <span>/</span>
          <Link to="/products" className="hover:text-sage-600">Produk</Link>
          <span>/</span>
          <span className="text-charcoal">{product.name}</span>
        </nav>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image */}
          <div className="bg-white rounded-2xl overflow-hidden">
            <img 
              src={product.image_url} 
              alt={product.name}
              className="w-full h-96 lg:h-[500px] object-cover"
            />
          </div>
          
          {/* Info */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="px-3 py-1 bg-sage-100 text-sage-700 text-sm font-medium rounded-full">
                  {product.category}
                </span>
                <span className={`px-3 py-1 text-sm font-medium rounded-full ${getConditionColor(product.condition)}`}>
                  {product.condition}
                </span>
              </div>
              <h1 className="text-3xl font-bold text-charcoal">{product.name}</h1>
            </div>
            
            <div className="text-4xl font-bold text-sage-600">
              {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(product.price)}
            </div>
            
            <div className="bg-white rounded-xl p-6 border border-gray-100">
              <h3 className="font-semibold text-charcoal mb-4">Deskripsi</h3>
              <p className="text-gray-600 leading-relaxed">{product.description}</p>
            </div>
            
            <div className="bg-white rounded-xl p-6 border border-gray-100">
              <h3 className="font-semibold text-charcoal mb-4">Spesifikasi</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-500">Kategori</span>
                  <span className="text-charcoal font-medium">{product.category}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Kondisi</span>
                  <span className="text-charcoal font-medium">{product.condition}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Garansi</span>
                  <span className="text-charcoal font-medium">30 Hari Toko</span>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-6 border border-gray-100">
              <h3 className="font-semibold text-charcoal mb-4">Jumlah</h3>
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-gray-200 rounded-lg">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 flex items-center justify-center text-gray-500 hover:text-sage-600"
                  >
                    -
                  </button>
                  <span className="w-12 text-center font-medium">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 flex items-center justify-center text-gray-500 hover:text-sage-600"
                  >
                    +
                  </button>
                </div>
                <span className="text-gray-500">
                  Total: <span className="text-charcoal font-semibold">
                    {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(product.price * quantity)}
                  </span>
                </span>
              </div>
            </div>
            
            <button 
              onClick={handleAddToCart}
              className="w-full btn-primary text-lg"
            >
              Tambah ke Keranjang
            </button>
            
            <p className="text-sm text-gray-500 text-center">
              ✓ Garansi 30 Hari  ✓ CekSebelum Checkout  ✓ Gratis Ongkir Jabodetabek
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail