import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { createOrder, updateOrderStatus } from '../lib/supabase'
import { getSnapToken, openSnapPayment, formatRupiah } from '../lib/midtrans'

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
      // 1. Generate unique order ID
      const orderId = 'SW-' + Date.now()

      // 2. Save order to Supabase with status 'pending'
      const orderData = {
        customer_name: formData.name,
        customer_email: formData.email,
        customer_phone: formData.phone,
        customer_address: formData.address,
        items: JSON.stringify(
          cartItems.map((item) => ({
            id: item.id,
            name: item.name,
            price: item.price,
            quantity: item.quantity,
          }))
        ),
        total_amount: grandTotal,
        payment_status: 'pending',
        midtrans_order_id: orderId,
      }

      const order = await createOrder(orderData)

      if (!order) {
        throw new Error('Gagal membuat pesanan. Silakan coba lagi.')
      }

      // 3. Build Midtrans item_details
      const itemDetails = cartItems.map((item) => ({
        id: String(item.id),
        price: item.price,
        quantity: item.quantity,
        name: item.name.substring(0, 50), // Midtrans max 50 chars
      }))

      // Add shipping as line item if applicable
      if (shipping > 0) {
        itemDetails.push({
          id: 'SHIPPING',
          price: shipping,
          quantity: 1,
          name: 'Ongkos Kirim',
        })
      }

      // 4. Get Snap token from Midtrans (via backend proxy)
      const snapToken = await getSnapToken({
        orderId,
        grossAmount: grandTotal,
        customerDetails: {
          first_name: formData.name.split(' ')[0],
          last_name: formData.name.split(' ').slice(1).join(' ') || '',
          email: formData.email,
          phone: formData.phone,
          billing_address: {
            address: formData.address,
          },
        },
        itemDetails,
      })

      setIsProcessing(false)

      // 5. Open real Midtrans Snap popup
      openSnapPayment(snapToken, {
        onSuccess: async (result) => {
          await updateOrderStatus(order.id, 'paid')
          clearCart()
          navigate('/success', {
            state: {
              orderId,
              customerName: formData.name,
              total: grandTotal,
              transactionStatus: 'success',
            },
          })
        },

        onPending: async (result) => {
          await updateOrderStatus(order.id, 'pending')
          clearCart()
          navigate('/success', {
            state: {
              orderId,
              customerName: formData.name,
              total: grandTotal,
              transactionStatus: 'pending',
            },
          })
        },

        onError: async (result) => {
          console.error('Payment error:', result)
          await updateOrderStatus(order.id, 'failed')
          alert('Pembayaran gagal. Silakan coba lagi atau pilih metode pembayaran lain.')
        },

        onClose: () => {
          // Order stays 'pending' — user can try again
          alert(
            'Pembayaran belum diselesaikan. Pesananmu disimpan. Kamu bisa menyelesaikan pembayaran kapan saja.'
          )
        },
      })
    } catch (error) {
      console.error('Checkout error:', error)
      setIsProcessing(false)
      alert(
        error.message ||
          'Terjadi kesalahan saat memproses pembayaran. Silakan coba lagi.'
      )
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
                {cartItems.map((item) => (
                  <div key={item.id} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                    <img
                      src={item.image_url}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h4 className="font-medium text-charcoal">{item.name}</h4>
                      <p className="text-sm text-gray-500">
                        {item.quantity} x {formatRupiah(item.price)}
                      </p>
                    </div>
                    <span className="font-semibold text-charcoal">
                      {formatRupiah(item.price * item.quantity)}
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
                  <span>{formatRupiah(cartTotal)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Ongkir</span>
                  <span>{shipping === 0 ? 'Gratis' : formatRupiah(shipping)}</span>
                </div>
                {shipping > 0 && (
                  <p className="text-xs text-gray-400">Gratis ongkir untuk pembelian {'>'} Rp500.000</p>
                )}
                <div className="border-t pt-3 flex justify-between text-lg font-bold text-charcoal">
                  <span>Total</span>
                  <span className="text-sage-600">{formatRupiah(grandTotal)}</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={isProcessing}
                className="w-full btn-primary text-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isProcessing ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Memproses...
                  </span>
                ) : (
                  'Bayar Sekarang'
                )}
              </button>

              <p className="text-xs text-gray-500 text-center mt-4">
                🔒 Pembayaran aman via Midtrans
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