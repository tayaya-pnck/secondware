import { useEffect, useState, useRef } from 'react'
import { useParams, useLocation, Link } from 'react-router-dom'
import { fetchOrderByMidtransId } from '../lib/supabase'
import { formatRupiah } from '../lib/midtrans'

/* ─────────────────────────────────────────────
   Helper: format date to Indonesian long format
───────────────────────────────────────────── */
const formatDate = (isoString) =>
  new Date(isoString).toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Asia/Jakarta',
  }) + ' WIB'

/* ─────────────────────────────────────────────
   Status badge
───────────────────────────────────────────── */
const StatusBadge = ({ status }) => {
  const map = {
    paid:    { label: 'LUNAS',   bg: '#dcfce7', color: '#166534', icon: '✓' },
    pending: { label: 'PENDING', bg: '#fef9c3', color: '#854d0e', icon: '⏳' },
    failed:  { label: 'GAGAL',   bg: '#fee2e2', color: '#991b1b', icon: '✗' },
  }
  const s = map[status] || { label: status?.toUpperCase() || '-', bg: '#f3f4f6', color: '#374151', icon: '•' }
  return (
    <span
      style={{
        background: s.bg,
        color: s.color,
        padding: '4px 12px',
        borderRadius: '999px',
        fontWeight: 700,
        fontSize: '12px',
        letterSpacing: '0.05em',
        display: 'inline-flex',
        alignItems: 'center',
        gap: '4px',
      }}
    >
      {s.icon} {s.label}
    </span>
  )
}

/* ─────────────────────────────────────────────
   Main Invoice Component
───────────────────────────────────────────── */
const Invoice = () => {
  const { orderId } = useParams()
  const location = useLocation()
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const invoiceRef = useRef(null)

  // Try to get order from router state first (instant), then fetch from DB
  useEffect(() => {
    const stateOrder = location.state?.order
    if (stateOrder) {
      setOrder(stateOrder)
      setLoading(false)
      return
    }

    if (!orderId) {
      setError('Order ID tidak ditemukan.')
      setLoading(false)
      return
    }

    fetchOrderByMidtransId(orderId).then((data) => {
      if (data) {
        setOrder(data)
      } else {
        setError('Pesanan tidak ditemukan. Pastikan Order ID benar.')
      }
      setLoading(false)
    })
  }, [orderId, location.state])

  const handlePrint = () => {
    window.print()
  }

  // ── Loading state ──
  if (loading) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center bg-cream">
        <div className="text-center">
          <div className="animate-spin w-10 h-10 border-4 border-sage-500 border-t-transparent rounded-full mx-auto mb-4" />
          <p className="text-gray-500">Memuat invoice...</p>
        </div>
      </div>
    )
  }

  // ── Error state ──
  if (error || !order) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center bg-cream">
        <div className="text-center max-w-md px-4">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-red-500 text-3xl">✕</span>
          </div>
          <h2 className="text-xl font-bold text-charcoal mb-2">Invoice Tidak Ditemukan</h2>
          <p className="text-gray-500 mb-6">{error}</p>
          <Link to="/" className="btn-primary">Kembali ke Beranda</Link>
        </div>
      </div>
    )
  }

  // ── Parse items ──
  const items = typeof order.items === 'string' ? JSON.parse(order.items) : order.items || []
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const shipping = order.total_amount - subtotal
  const invoiceNumber = `INV/${order.midtrans_order_id || order.id.slice(0, 8).toUpperCase()}`

  return (
    <>
      {/* ── Print styles injected inline ── */}
      <style>{`
        @media print {
          body * { visibility: hidden; }
          #invoice-print-area, #invoice-print-area * { visibility: visible; }
          #invoice-print-area {
            position: fixed;
            top: 0; left: 0;
            width: 100%;
            margin: 0;
            padding: 0;
            box-shadow: none !important;
          }
          .no-print { display: none !important; }
          @page {
            margin: 12mm 15mm;
            size: A4;
          }
        }
      `}</style>

      {/* ── Screen: action bar ── */}
      <div className="no-print min-h-screen bg-cream pt-20 pb-12">
        <div className="max-w-3xl mx-auto px-4">

          {/* Back & Print buttons */}
          <div className="flex items-center justify-between mb-6">
            <Link to="/" className="flex items-center gap-2 text-sage-600 hover:text-sage-700 font-medium">
              ← Kembali
            </Link>
            <button
              onClick={handlePrint}
              className="flex items-center gap-2 btn-primary"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
              </svg>
              Cetak / Simpan PDF
            </button>
          </div>

          {/* ── Invoice card ── */}
          <div
            id="invoice-print-area"
            ref={invoiceRef}
            style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
            className="bg-white rounded-2xl shadow-lg overflow-hidden"
          >
            {/* Header band */}
            <div style={{ background: 'linear-gradient(135deg, #5a7a5a 0%, #6B8E6B 60%, #7eb07e 100%)', padding: '32px 40px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                {/* Brand */}
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
                    <div style={{ width: 36, height: 36, background: 'rgba(255,255,255,0.2)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18" />
                      </svg>
                    </div>
                    <span style={{ color: 'white', fontSize: '22px', fontWeight: 700, letterSpacing: '-0.3px' }}>SecondWare</span>
                  </div>
                  <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '13px', marginTop: '4px' }}>
                    Gadget Secondhand Berkualitas
                  </p>
                  <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '12px', marginTop: '2px' }}>
                    Jakarta, Indonesia • support@secondware.id
                  </p>
                </div>

                {/* Invoice label */}
                <div style={{ textAlign: 'right' }}>
                  <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: '12px', fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '4px' }}>Invoice</div>
                  <div style={{ color: 'white', fontSize: '18px', fontWeight: 700 }}>{invoiceNumber}</div>
                  <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '12px', marginTop: '6px' }}>
                    {formatDate(order.created_at)}
                  </div>
                  <div style={{ marginTop: '8px' }}>
                    <StatusBadge status={order.payment_status} />
                  </div>
                </div>
              </div>
            </div>

            {/* Body */}
            <div style={{ padding: '36px 40px' }}>

              {/* Customer info */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px', marginBottom: '32px' }}>
                <div>
                  <p style={{ fontSize: '11px', fontWeight: 600, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '10px' }}>Tagihan Kepada</p>
                  <p style={{ fontWeight: 700, fontSize: '15px', color: '#1f2937', marginBottom: '4px' }}>{order.customer_name}</p>
                  <p style={{ color: '#6b7280', fontSize: '13px', lineHeight: '1.6' }}>{order.customer_email}</p>
                  <p style={{ color: '#6b7280', fontSize: '13px' }}>{order.customer_phone}</p>
                  <p style={{ color: '#6b7280', fontSize: '13px', marginTop: '4px', lineHeight: '1.5' }}>{order.customer_address}</p>
                </div>
                <div>
                  <p style={{ fontSize: '11px', fontWeight: 600, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '10px' }}>Detail Pembayaran</p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                      <span style={{ color: '#9ca3af' }}>No. Order</span>
                      <span style={{ fontWeight: 600, color: '#1f2937' }}>{order.midtrans_order_id}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                      <span style={{ color: '#9ca3af' }}>Metode</span>
                      <span style={{ fontWeight: 600, color: '#1f2937' }}>Midtrans</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                      <span style={{ color: '#9ca3af' }}>Status</span>
                      <StatusBadge status={order.payment_status} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Divider */}
              <div style={{ borderTop: '1px solid #f3f4f6', marginBottom: '24px' }} />

              {/* Items table header */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 90px 110px 110px',
                gap: '8px',
                padding: '10px 14px',
                background: '#f9fafb',
                borderRadius: '8px',
                marginBottom: '8px',
              }}>
                <span style={{ fontSize: '11px', fontWeight: 600, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Produk</span>
                <span style={{ fontSize: '11px', fontWeight: 600, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.06em', textAlign: 'center' }}>Qty</span>
                <span style={{ fontSize: '11px', fontWeight: 600, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.06em', textAlign: 'right' }}>Harga Satuan</span>
                <span style={{ fontSize: '11px', fontWeight: 600, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.06em', textAlign: 'right' }}>Subtotal</span>
              </div>

              {/* Items rows */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', marginBottom: '24px' }}>
                {items.map((item, i) => (
                  <div
                    key={i}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 90px 110px 110px',
                      gap: '8px',
                      padding: '12px 14px',
                      borderRadius: '8px',
                      background: i % 2 === 0 ? 'white' : '#fafafa',
                      alignItems: 'center',
                    }}
                  >
                    <div>
                      <p style={{ fontWeight: 600, fontSize: '14px', color: '#1f2937' }}>{item.name}</p>
                    </div>
                    <p style={{ textAlign: 'center', color: '#6b7280', fontSize: '14px' }}>{item.quantity}</p>
                    <p style={{ textAlign: 'right', color: '#6b7280', fontSize: '14px' }}>{formatRupiah(item.price)}</p>
                    <p style={{ textAlign: 'right', fontWeight: 600, fontSize: '14px', color: '#1f2937' }}>{formatRupiah(item.price * item.quantity)}</p>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <div style={{ width: '280px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #f3f4f6', fontSize: '14px' }}>
                    <span style={{ color: '#6b7280' }}>Subtotal</span>
                    <span style={{ color: '#1f2937' }}>{formatRupiah(subtotal)}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #f3f4f6', fontSize: '14px' }}>
                    <span style={{ color: '#6b7280' }}>Ongkos Kirim</span>
                    <span style={{ color: shipping === 0 ? '#16a34a' : '#1f2937' }}>
                      {shipping === 0 ? 'GRATIS' : formatRupiah(shipping)}
                    </span>
                  </div>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    padding: '14px',
                    marginTop: '8px',
                    background: 'linear-gradient(135deg, #f4f7f4, #e3ebe3)',
                    borderRadius: '10px',
                    fontSize: '16px',
                  }}>
                    <span style={{ fontWeight: 700, color: '#2D2D2D' }}>Total</span>
                    <span style={{ fontWeight: 800, color: '#5a7a5a', fontSize: '18px' }}>{formatRupiah(order.total_amount)}</span>
                  </div>
                </div>
              </div>

              {/* Divider */}
              <div style={{ borderTop: '1px solid #f3f4f6', marginTop: '32px', marginBottom: '24px' }} />

              {/* Footer note */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                <div style={{ maxWidth: '340px' }}>
                  <p style={{ fontSize: '12px', color: '#9ca3af', lineHeight: '1.7' }}>
                    Terima kasih telah berbelanja di <strong>SecondWare</strong>. Semua produk telah melalui inspeksi kualitas dan disertai garansi toko 30 hari. Untuk pertanyaan, hubungi kami via WhatsApp.
                  </p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ fontSize: '11px', color: '#d1d5db', letterSpacing: '0.05em' }}>SECONDWARE</p>
                  <div style={{ marginTop: '4px', width: '80px', height: '2px', background: 'linear-gradient(to right, #6B8E6B, #7eb07e)', borderRadius: '2px', marginLeft: 'auto' }} />
                </div>
              </div>

            </div>

            {/* Bottom band */}
            <div style={{ background: '#f9fafb', borderTop: '1px solid #f3f4f6', padding: '14px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '11px', color: '#d1d5db' }}>Dicetak: {new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
              <span style={{ fontSize: '11px', color: '#d1d5db' }}>secondware.id</span>
            </div>
          </div>

          {/* Extra action buttons below the card */}
          <div className="no-print mt-6 flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={handlePrint}
              className="flex items-center justify-center gap-2 btn-primary"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Simpan sebagai PDF
            </button>
            <Link to="/products" className="flex items-center justify-center gap-2 btn-outline">
              Belanja Lagi
            </Link>
          </div>

          {/* PDF tip */}
          <p className="no-print text-center text-sm text-gray-400 mt-4">
            💡 Tip: Pilih <strong>"Save as PDF"</strong> di dialog print untuk menyimpan sebagai file PDF
          </p>
        </div>
      </div>
    </>
  )
}

export default Invoice
