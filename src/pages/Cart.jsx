import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import CartItem from '../components/CartItem'

const Cart = () => {
  const { cartItems, cartTotal, clearCart } = useCart()
  
  const shipping = cartTotal > 500000 ? 0 : 25000
  const grandTotal = cartTotal + shipping
  
  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen pt-20 bg-cream flex items-center justify-center">
        <div className="text-center">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-charcoal mb-2">Keranjangmu Kosong</h2>
          <p className="text-gray-500 mb-6">Yuk, mulai shopping!</p>
          <Link to="/products" className="btn-primary inline-block">
            Lihat Produk
          </Link>
        </div>
      </div>
    )
  }
  
  return (
    <div className="min-h-screen pt-20 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-charcoal mb-8">Keranjang Belanja</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map(item => (
              <CartItem key={item.id} item={item} />
            ))}
            
            <button 
              onClick={clearCart}
              className="text-sm text-red-500 hover:text-red-600"
            >
              Hapus semua item
            </button>
          </div>
          
          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl p-6 sticky top-24">
              <h2 className="text-xl font-bold text-charcoal mb-6">Ringkasan Pesanan</h2>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal ({cartItems.length} items)</span>
                  <span className="font-medium text-charcoal">
                    {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(cartTotal)}
                  </span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Ongkir</span>
                  <span className="font-medium text-charcoal">
                    {shipping === 0 ? 'Gratis' : new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(shipping)}
                  </span>
                </div>
                {shipping > 0 && (
                  <p className="text-xs text-sage-600">
                    Gratis ongkir untuk pesanan di atas Rp 500.000
                  </p>
                )}
                <div className="border-t pt-4">
                  <div className="flex justify-between text-lg font-bold text-charcoal">
                    <span>Total</span>
                    <span className="text-sage-600">
                      {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(grandTotal)}
                    </span>
                  </div>
                </div>
              </div>
              
              <Link to="/checkout" className="block w-full btn-primary text-center">
                Lanjut ke Checkout
              </Link>
              
              <Link to="/products" className="block text-center text-sage-600 text-sm mt-4 hover:text-sage-700">
                ← Lanjut Belanja
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart