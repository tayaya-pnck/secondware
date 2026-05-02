import { useState } from 'react'
import { Link } from 'react-router-dom'
import { fetchOrders } from '../lib/supabase'

const Orders = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [password, setPassword] = useState('')
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(false)
  const [filter, setFilter] = useState('all')
  
  const handleLogin = async (e) => {
    e.preventDefault()
    if (password === 'secondware2025') {
      setIsAuthenticated(true)
      loadOrders()
    } else {
      alert('Password salah!')
    }
  }
  
  const loadOrders = async () => {
    setLoading(true)
    const data = await fetchOrders()
    setOrders(data || [])
    setLoading(false)
  }
  
  const getStatusColor = (status) => {
    const colors = {
      pending: 'bg-yellow-100 text-yellow-700',
      paid: 'bg-green-100 text-green-700',
      failed: 'bg-red-100 text-red-700',
    }
    return colors[status] || 'bg-gray-100 text-gray-700'
  }
  
  const filteredOrders = orders.filter(order => {
    if (filter === 'all') return true
    return order.payment_status === filter
  })
  
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen pt-20 bg-cream flex items-center justify-center">
        <div className="max-w-md w-full">
          <form onSubmit={handleLogin} className="bg-white rounded-xl p-8 border border-gray-100">
            <h2 className="text-2xl font-bold text-charcoal text-center mb-6">Admin Login</h2>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Masukkan password"
              className="input-field mb-6"
            />
            <button type="submit" className="w-full btn-primary">
              Masuk
            </button>
          </form>
        </div>
      </div>
    )
  }
  
  return (
    <div className="min-h-screen pt-20 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-charcoal">Kelola Pesanan</h1>
            <p className="text-gray-500">Lihat dan kelola semua pesanan masuk</p>
          </div>
          <button 
            onClick={loadOrders}
            className="btn-outline"
          >
            Refresh
          </button>
        </div>
        
        {/* Filter */}
        <div className="flex gap-2 mb-6">
          {['all', 'pending', 'paid', 'failed'].map(status => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === status 
                  ? 'bg-sage-500 text-white' 
                  : 'bg-white text-gray-600 hover:bg-gray-50'
              }`}
            >
              {status === 'all' ? 'Semua' : status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>
        
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin w-8 h-8 border-4 border-sage-500 border-t-transparent rounded-full mx-auto"></div>
            <p className="text-gray-500 mt-4">Memuat pesanan...</p>
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-charcoal mb-2">Belum ada pesanan</h3>
            <p className="text-gray-500">Pesanan akan muncul di sini setelah ada yang checkout</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredOrders.map(order => {
              const items = typeof order.items === 'string' ? JSON.parse(order.items) : order.items
              return (
                <div key={order.id} className="bg-white rounded-xl p-6 border border-gray-100">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-4">
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <span className="font-bold text-charcoal">{order.midtrans_order_id || order.id.slice(0, 8)}</span>
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(order.payment_status)}`}>
                          {order.payment_status}
                        </span>
                      </div>
                      <p className="text-sm text-gray-500">
                        {new Date(order.created_at).toLocaleDateString('id-ID', { 
                          weekday: 'long', 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-2xl font-bold text-sage-600">
                        {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(order.total_amount)}
                      </div>
                      <Link
                        to={`/invoice/${order.midtrans_order_id || order.id}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-sage-600 border border-sage-300 rounded-lg hover:bg-sage-50 transition-colors"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                        </svg>
                        Invoice
                      </Link>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-sm">
                    <div>
                      <h4 className="font-medium text-charcoal mb-2">Customer</h4>
                      <p className="text-gray-600">{order.customer_name}</p>
                      <p className="text-gray-600">{order.customer_email}</p>
                      <p className="text-gray-600">{order.customer_phone}</p>
                    </div>
                    <div>
                      <h4 className="font-medium text-charcoal mb-2">Alamat</h4>
                      <p className="text-gray-600">{order.customer_address}</p>
                    </div>
                  </div>
                  
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <h4 className="font-medium text-charcoal mb-2">Items ({items?.length || 0})</h4>
                    <div className="space-y-2">
                      {items?.map((item, idx) => (
                        <div key={idx} className="flex justify-between text-sm">
                          <span className="text-gray-600">{item.name} x{item.quantity}</span>
                          <span className="text-charcoal">
                            {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(item.price * item.quantity)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

export default Orders