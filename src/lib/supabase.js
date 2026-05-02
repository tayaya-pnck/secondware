import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://aenmolfiyatqioqaufpm.supabase.co'
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFlbm1vbGZpeWF0cWlvcWF1ZnBtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc3MTc3NzYsImV4cCI6MjA5MzI5Mzc3Nn0.yfD7Q8XPFc7T6fPET5_tB_185HmNZbWHU8k_H1kJT4Y'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export const fetchProducts = async () => {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: false })
  
  if (error) {
    console.error('Error fetching products:', error)
    return null
  }
  return data
}

export const fetchProductById = async (id) => {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('id', id)
    .single()
  
  if (error) {
    console.error('Error fetching product:', error)
    return null
  }
  return data
}

export const createOrder = async (orderData) => {
  const { data, error } = await supabase
    .from('orders')
    .insert([orderData])
    .select()
  
  if (error) {
    console.error('Error creating order:', error)
    return null
  }
  return data[0]
}

export const fetchOrders = async () => {
  const { data, error } = await supabase
    .from('orders')
    .select('*')
    .order('created_at', { ascending: false })
  
  if (error) {
    console.error('Error fetching orders:', error)
    return null
  }
  return data
}

export const updateOrderStatus = async (orderId, status) => {
  const { data, error } = await supabase
    .from('orders')
    .update({ payment_status: status })
    .eq('id', orderId)
    .select()
  
  if (error) {
    console.error('Error updating order:', error)
    return null
  }
  return data[0]
}

export const fetchOrderByMidtransId = async (midtransOrderId) => {
  const { data, error } = await supabase
    .from('orders')
    .select('*')
    .eq('midtrans_order_id', midtransOrderId)
    .single()

  if (error) {
    console.error('Error fetching order by midtrans ID:', error)
    return null
  }
  return data
}