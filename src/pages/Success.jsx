import { useLocation, useSearchParams, Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { updateOrderStatus } from '../lib/supabase'

const Success = () => {
  const location = useLocation()
  const [searchParams] = useSearchParams()
  const { orderId, customerName, total } = location.state || {}
  const [status, setStatus] = useState('processing')
  
  useEffect(() => {
    const orderIdParam = searchParams.get('order_id')
    const statusId = searchParams.get('transaction_status')
    
    if (orderIdParam) {
      console.log('Midtrans redirect:', { orderId: orderIdParam, status: statusId })
      
      if (statusId === 'capture' || statusId === 'settlement') {
        setStatus('success')
      } else if (statusId === 'pending') {
        setStatus('pending')
      } else {
        setStatus('unknown')
      }
    }
  }, [searchParams])
  
  const getStatusMessage = () => {
    if (status === 'success') {
      return { title: 'Pesanan Berhasil!', desc: 'Pembayaran telah dikonfirmasi.' }
    } else if (status === 'pending') {
      return { title: 'Menunggu Pembayaran', desc: 'Silakan lakukan pembayaran.' }
    } else if (status === 'unknown') {
      return { title: 'Status Tidak Diketahui', desc: 'Silakan hubungi kami.' }
    }
    return { title: 'Pesanan Diterima', desc: 'Pesanan sedang diproses.' }
  }
  
  const msg = getStatusMessage()
  
  return (
    <div className="min-h-screen pt-20 bg-cream flex items-center justify-center">
      <div className="max-w-md mx-auto text-center px-4">
        <div className="w-24 h-24 bg-sage-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-12 h-12 text-sage-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        
        <h1 className="text-3xl font-bold text-charcoal mb-4">{msg.title}</h1>
        <p className="text-gray-600 mb-6">
          Terima kasih{customerName ? `, ${customerName}` : ''}! {msg.desc}
        </p>
        
        {(orderId || searchParams.get('order_id')) && (
          <div className="bg-white rounded-xl p-4 mb-8 border border-gray-100">
            <div className="flex justify-between mb-2">
              <span className="text-gray-500">Order ID</span>
              <span className="font-medium text-charcoal">{orderId || searchParams.get('order_id')}</span>
            </div>
            {total && (
              <div className="flex justify-between">
                <span className="text-gray-500">Total</span>
                <span className="font-semibold text-sage-600">
                  {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(total)}
                </span>
              </div>
            )}
          </div>
        )}
        
        <div className="space-y-4">
          <Link to="/products" className="block w-full btn-primary">
            Belanja Lagi
          </Link>
          <Link to="/" className="block text-sage-600 hover:text-sage-700">
            Kembali ke Beranda
          </Link>
        </div>
        
        <div className="mt-8 p-4 bg-sage-50 rounded-xl">
          <p className="text-sm text-sage-700">
            <strong>WhatsApp:</strong> Kami akan menghubungi kamu untuk konfirmasi pesanan dalam 1x24 jam.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Success