import { useLocation, useSearchParams, Link, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { updateOrderStatus, fetchOrderByMidtransId } from '../lib/supabase'

const Success = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { orderId, customerName, total, transactionStatus } = location.state || {}
  const [status, setStatus] = useState('processing')
  const [order, setOrder] = useState(null)

  // Resolve order ID from either router state or Midtrans redirect query param
  const resolvedOrderId = orderId || searchParams.get('order_id')

  useEffect(() => {
    const orderIdParam = searchParams.get('order_id')
    const statusId = searchParams.get('transaction_status')

    // Case 1: Midtrans redirect (URL has query params)
    if (orderIdParam && statusId) {
      console.log('Midtrans redirect:', { orderId: orderIdParam, status: statusId })

      let resolvedStatus
      if (statusId === 'capture' || statusId === 'settlement') {
        resolvedStatus = 'success'
      } else if (statusId === 'pending') {
        resolvedStatus = 'pending'
      } else {
        resolvedStatus = 'unknown'
      }
      setStatus(resolvedStatus)

      // Fetch the full order so invoice button has data
      fetchOrderByMidtransId(orderIdParam).then((data) => {
        if (data) setOrder(data)
      })
      return
    }

    // Case 2: Navigated from Checkout via router state
    if (transactionStatus === 'success') setStatus('success')
    else if (transactionStatus === 'pending') setStatus('pending')
    else setStatus('processing')

    // Fetch full order for invoice
    if (resolvedOrderId) {
      fetchOrderByMidtransId(resolvedOrderId).then((data) => {
        if (data) setOrder(data)
      })
    }
  }, [searchParams, transactionStatus, resolvedOrderId])

  const handleViewInvoice = () => {
    navigate(`/invoice/${resolvedOrderId}`, { state: { order } })
  }

  const getStatusConfig = () => {
    if (status === 'success') {
      return {
        title: 'Pesanan Berhasil! 🎉',
        desc: 'Pembayaran telah dikonfirmasi. Pesananmu sedang diproses.',
        icon: (
          <svg className="w-12 h-12 text-sage-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        ),
        iconBg: 'bg-sage-100',
      }
    } else if (status === 'pending') {
      return {
        title: 'Menunggu Pembayaran ⏳',
        desc: 'Pesananmu telah dibuat. Silakan selesaikan pembayaran sesuai instruksi.',
        icon: (
          <svg className="w-12 h-12 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        ),
        iconBg: 'bg-yellow-100',
      }
    } else if (status === 'unknown') {
      return {
        title: 'Status Tidak Diketahui',
        desc: 'Silakan hubungi kami untuk konfirmasi pesanan.',
        icon: (
          <svg className="w-12 h-12 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        ),
        iconBg: 'bg-gray-100',
      }
    }
    // processing / default
    return {
      title: 'Pesanan Diterima! 📦',
      desc: 'Pesananmu sedang diproses. Kami akan menghubungimu segera.',
      icon: (
        <svg className="w-12 h-12 text-sage-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      ),
      iconBg: 'bg-sage-100',
    }
  }

  const cfg = getStatusConfig()

  return (
    <div className="min-h-screen pt-20 bg-cream flex items-center justify-center">
      <div className="max-w-md mx-auto text-center px-4 py-8">

        {/* Icon */}
        <div className={`w-24 h-24 ${cfg.iconBg} rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse`}>
          {cfg.icon}
        </div>

        <h1 className="text-3xl font-bold text-charcoal mb-3">{cfg.title}</h1>
        <p className="text-gray-600 mb-6">
          Terima kasih{customerName ? `, ${customerName}` : ''}! {cfg.desc}
        </p>

        {/* Order detail card */}
        {resolvedOrderId && (
          <div className="bg-white rounded-xl p-5 mb-8 border border-gray-100 text-left">
            <div className="flex justify-between mb-3">
              <span className="text-gray-500 text-sm">Order ID</span>
              <span className="font-semibold text-charcoal text-sm">{resolvedOrderId}</span>
            </div>
            {total && (
              <div className="flex justify-between mb-3">
                <span className="text-gray-500 text-sm">Total Pembayaran</span>
                <span className="font-bold text-sage-600">
                  {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(total)}
                </span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-gray-500 text-sm">Status</span>
              <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                status === 'success' ? 'bg-green-100 text-green-700' :
                status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                'bg-gray-100 text-gray-700'
              }`}>
                {status === 'success' ? 'Lunas' : status === 'pending' ? 'Menunggu Pembayaran' : 'Diproses'}
              </span>
            </div>
          </div>
        )}

        {/* Action buttons */}
        <div className="space-y-3">
          {/* Invoice button — show once we have the order */}
          {resolvedOrderId && (
            <button
              onClick={handleViewInvoice}
              disabled={!order}
              className="w-full flex items-center justify-center gap-2 btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
              </svg>
              {order ? 'Lihat & Cetak Invoice' : 'Memuat Invoice...'}
            </button>
          )}

          <Link to="/products" className="block w-full btn-outline">
            Belanja Lagi
          </Link>
          <Link to="/" className="block text-sage-600 hover:text-sage-700 text-sm">
            Kembali ke Beranda
          </Link>
        </div>

        {/* WhatsApp note */}
        <div className="mt-8 p-4 bg-sage-50 rounded-xl">
          <p className="text-sm text-sage-700">
            <strong>📱 WhatsApp:</strong> Kami akan menghubungimu untuk konfirmasi pesanan dalam 1×24 jam.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Success