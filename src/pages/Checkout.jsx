import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { createOrder, updateOrderStatus } from '../lib/supabase'
import { processPayment } from '../lib/midtrans'

const Checkout = () => {
  const navigate = useNavigate()
  const { cartItems, cartTotal, clearCart } = useCart()
  const [isProcessing, setIsProcessing] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
  })
  
  const shipping = cartTotal > 500000 ? 0 : 25000
  const grandTotal = cartTotal + shipping
  
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }
  
  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (cartItems.length === 0) {
      alert('Keranjang kosong!')
      return
    }
    
    setIsProcessing(true)
    
    try {
      const orderId = 'SW-' + Date.now()
      
      const orderData = {
        customer_name: formData.name,
        customer_email: formData.email,
        customer_phone: formData.phone,
        customer_address: formData.address,
        items: JSON.stringify(cartItems.map(item => ({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
        }))),
        total_amount: grandTotal,
        payment_status: 'pending',
        midtrans_order_id: orderId,
      }
      
      const order = await createOrder(orderData)
      
      if (order) {
        const paymentResult = await processPayment({
          orderId,
          amount: grandTotal,
          customerName: formData.name,
          customerEmail: formData.email,
          customerPhone: formData.phone,
        })
        
        if (paymentResult.status === 'success' || paymentResult.status === 'pending') {
          await updateOrderStatus(order.id, paymentResult.status === 'success' ? 'paid' : 'pending')
          clearCart()
          navigate('/success', { 
            state: { 
              orderId, 
              customerName: formData.name,
              total: grandTotal 
            } 
          })
        } else if (paymentResult.status === 'redirect') {
          alert('Silakan lakukan pembayaran di halaman yang terbuka. Setelah selesai, kembali ke website.')
          await updateOrderStatus(order.id, 'pending')
          clearCart()
          navigate('/success', { 
            state: { 
              orderId, 
              customerName: formData.name,
              total: grandTotal,
              note: 'Silakan selesaikan pembayaran di halaman baru'
            } 
          })
        } else {
          alert('Pembayaran dibatalkan atau gagal')
        }
      }
    } catch (error) {
      console.error('Checkout error:', error)
      alert('Terjadi kesalahan. Silakan coba lagi.')
    } finally {
      setIsProcessing(false)
    }
  }
  
  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-charcoal mb-4">Keranjang kosong</h2>
          <Link to="/products" className="text-sage-600 hover:text-sage-700">
            Belanja dulu
          </Link>
        </div>
      </div>
    )
  }
  
  return (
    <div className="min-h-screen pt-20 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-charcoal mb-8">Checkout</h1>
        
        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-xl p-6 border border-gray-100">
              <h2 className="text-xl font-semibold text-charcoal mb-6">Informasi Pembeli</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nama Lengkap *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="input-field"
                    placeholder="John Doe"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="input-field"
                    placeholder="john@example.com"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    No. WhatsApp *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="input-field"
                    placeholder="0812 3456 7890"
                  />
                </div>
                
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Alamat Lengkap *
                  </label>
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                    rows={3}
                    className="input-field"
                    placeholder="Jl. example No. 123, Jakarta Selatan..."
                  />
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-6 border border-gray-100">
              <h2 className="text-xl font-semibold text-charcoal mb-6">Produk yang Dibeli</h2>
              
              <div className="space-y-4">
                {cartItems.map(item => (
                  <div key={item.id} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                    <img 
                      src={item.image_url} 
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h4 className="font-medium text-charcoal">{item.name}</h4>
                      <p className="text-sm text-gray-500">{item.quantity} x {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(item.price)}</p>
                    </div>
                    <span className="font-semibold text-charcoal">
                      {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl p-6 border border-gray-100 sticky top-24">
              <h2 className="text-xl font-semibold text-charcoal mb-6">Ringkasan Pembayaran</h2>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>{new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(cartTotal)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Ongkir</span>
                  <span>{shipping === 0 ? 'Gratis' : new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(shipping)}</span>
                </div>
                <div className="border-t pt-3 flex justify-between text-lg font-bold text-charcoal">
                  <span>Total</span>
                  <span className="text-sage-600">
                    {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(grandTotal)}
                  </span>
                </div>
              </div>
              
              <button
                type="submit"
                disabled={isProcessing}
                className="w-full btn-primary text-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isProcessing ? 'Memproses...' : 'Bayar Sekarang'}
              </button>
              
              <p className="text-xs text-gray-500 text-center mt-4">
                ✓ Pembayaran aman via Midtrans
              </p>
              
              <Link to="/cart" className="block text-center text-sage-600 text-sm mt-4 hover:text-sage-700">
                ← Kembali ke Keranjang
              </Link>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Checkout