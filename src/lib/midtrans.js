/**
 * midtrans.js — Real Midtrans Snap integration (Sandbox Mode)
 *
 * Flow:
 * 1. Call getSnapToken() → hits Vite proxy → Midtrans API (signed with server key)
 * 2. Call openSnapPayment(token, callbacks) → window.snap.pay() opens the real Snap popup
 *
 * For production: replace proxy with Supabase Edge Function URL
 */

const MIDTRANS_API_URL = '/api/create-midtrans-token'

/**
 * Request a Snap token from Midtrans via the backend proxy.
 * The server key is attached by the Vite proxy (dev) or Edge Function (prod).
 */
export const getSnapToken = async ({ orderId, grossAmount, customerDetails, itemDetails }) => {
  const response = await fetch(MIDTRANS_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      transaction_details: {
        order_id: orderId,
        gross_amount: grossAmount,
      },
      customer_details: customerDetails,
      item_details: itemDetails,
    }),
  })

  if (!response.ok) {
    const err = await response.json().catch(() => ({}))
    throw new Error(err?.error_messages?.[0] || `Midtrans error: ${response.status}`)
  }

  const data = await response.json()

  if (!data.token) {
    throw new Error('Snap token not received from Midtrans')
  }

  return data.token
}

/**
 * Open the Midtrans Snap payment popup.
 *
 * @param {string} snapToken - Token from getSnapToken()
 * @param {object} callbacks
 * @param {function} callbacks.onSuccess  - Called when payment is confirmed
 * @param {function} callbacks.onPending  - Called when awaiting payment (bank transfer, etc.)
 * @param {function} callbacks.onError    - Called when payment fails
 * @param {function} callbacks.onClose    - Called when user closes popup without paying
 */
export const openSnapPayment = (snapToken, { onSuccess, onPending, onError, onClose }) => {
  if (!window.snap) {
    throw new Error(
      'Midtrans Snap.js not loaded. Check that the <script> tag is present in index.html.'
    )
  }

  window.snap.pay(snapToken, {
    onSuccess: (result) => {
      console.log('[Midtrans] Payment success:', result)
      onSuccess?.(result)
    },
    onPending: (result) => {
      console.log('[Midtrans] Payment pending:', result)
      onPending?.(result)
    },
    onError: (result) => {
      console.error('[Midtrans] Payment error:', result)
      onError?.(result)
    },
    onClose: () => {
      console.log('[Midtrans] Snap popup closed by user')
      onClose?.()
    },
  })
}

/**
 * Utility: Format a number as Indonesian Rupiah
 */
export const formatRupiah = (amount) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(amount)
}