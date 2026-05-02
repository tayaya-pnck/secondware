export const processPayment = async (orderData) => {
  console.log('Processing payment for:', orderData)
  
  return new Promise((resolve) => {
    const modal = document.createElement('div')
    modal.className = 'payment-modal-overlay'
    modal.innerHTML = `
      <div class="payment-modal">
        <h3>Pembayaran</h3>
        <p class="payment-amount">${formatRupiah(orderData.amount)}</p>
        <p class="payment-order-id">Order: ${orderData.orderId}</p>
        <div class="payment-buttons">
          <button class="pay-success">Bayar Sekarang</button>
          <button class="pay-cancel">Batal</button>
        </div>
      </div>
    `
    document.body.appendChild(modal)
    
    const style = document.createElement('style')
    style.textContent = `
      .payment-modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; z-index: 9999; }
      .payment-modal { background: white; padding: 32px; border-radius: 16px; text-align: center; max-width: 400px; }
      .payment-modal h3 { color: #2D2D2D; margin-bottom: 16px; }
      .payment-amount { font-size: 28px; font-weight: 700; color: #6B8E6B; margin-bottom: 8px; }
      .payment-order-id { color: #666; font-size: 14px; margin-bottom: 24px; }
      .payment-buttons { display: flex; gap: 12px; justify-content: center; }
      .pay-success { background: #6B8E6B; color: white; border: none; padding: 12px 24px; border-radius: 8px; cursor: pointer; font-weight: 600; }
      .pay-cancel { background: #eee; color: #666; border: none; padding: 12px 24px; border-radius: 8px; cursor: pointer; font-weight: 600; }
    `
    document.head.appendChild(style)
    
    modal.querySelector('.pay-success').onclick = () => {
      document.body.removeChild(modal)
      resolve({ status: 'success', transaction_id: 'TEST-' + Date.now() })
    }
    
    modal.querySelector('.pay-cancel').onclick = () => {
      document.body.removeChild(modal)
      resolve({ status: 'cancel' })
    }
  })
}

export const formatRupiah = (amount) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(amount)
}