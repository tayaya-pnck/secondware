export const mockProducts = [
  {
    id: '1',
    name: 'MacBook Pro 2020 M1',
    description: 'Apple MacBook Pro 13" with M1 chip, 8GB RAM, 256GB SSD. Kondisi excellent, jarang dipakai, masih dalam garansi Apple hingga 2025. Baterai health 98%.',
    price: 12500000,
    category: 'Laptop',
    condition: 'Excellent',
    image_url: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&h=400&fit=crop',
  },
  {
    id: '2',
    name: 'iPhone 13 Pro 128GB',
    description: 'iPhone 13 Pro Sierra Blue, 128GB. Kondisi good, ada sedikit baret halus di frame. Layar sempurna, Face ID berfungsi normal. Include charger original.',
    price: 7800000,
    category: 'Phone',
    condition: 'Good',
    image_url: 'https://images.unsplash.com/photo-1632661674596-df8be070a5c5?w=600&h=400&fit=crop',
  },
  {
    id: '3',
    name: 'Sony WH-1000XM4',
    description: 'Sony WH-1000XM4 Wireless Noise Cancelling Headphones. Kondisi excellent, jarang dipakai. Include hardcase, cable, dan box. Baterai tahan 30 jam.',
    price: 2200000,
    category: 'Audio',
    condition: 'Excellent',
    image_url: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=600&h=400&fit=crop',
  },
  {
    id: '4',
    name: 'iPad Air 4 64GB',
    description: 'iPad Air 4th Gen 64GB Space Gray. Kondisi good, layar tidak cacat. Include Smart Keyboard dan Apple Pencil. USB-C charging.',
    price: 5500000,
    category: 'Tablet',
    condition: 'Good',
    image_url: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&h=400&fit=crop',
  },
  {
    id: '5',
    name: 'Samsung Galaxy S21',
    description: 'Samsung Galaxy S21 5G 128GB Phantom Gray. Kondisi fair, ada bekas pakai di body tapi berfungsi 100%. Layar AMOLED mulus.',
    price: 4200000,
    category: 'Phone',
    condition: 'Fair',
    image_url: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&h=400&fit=crop',
  },
  {
    id: '6',
    name: 'AirPods Pro 2nd Gen',
    description: 'Apple AirPods Pro 2nd Generation. Kondisi excellent, baru 2 bulan dibeli. Include ear tips dan charging case. Noise cancellation works perfectly.',
    price: 1800000,
    category: 'Audio',
    condition: 'Excellent',
    image_url: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=600&h=400&fit=crop',
  },
  {
    id: '7',
    name: 'Dell XPS 13 9310',
    description: 'Dell XPS 13 9310, Intel i7 11th Gen, 16GB RAM, 512GB SSD. Kondisi good, ada sedikit baret di bottom. Layar 4K touchscreen beautiful.',
    price: 9500000,
    category: 'Laptop',
    condition: 'Good',
    image_url: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&h=400&fit=crop',
  },
  {
    id: '8',
    name: 'Nintendo Switch OLED',
    description: 'Nintendo Switch OLED Model White. Kondisi excellent, играл hanya 50 jam. Include 2 controller dan dock. Bonus: 3 game digital.',
    price: 3200000,
    category: 'Gaming',
    condition: 'Excellent',
    image_url: 'https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=600&h=400&fit=crop',
  },
]

export const getCategoryLabel = (category) => {
  const labels = {
    Laptop: 'Laptop',
    Phone: 'HP',
    Audio: 'Audio',
    Tablet: 'Tablet',
    Gaming: 'Gaming',
    Accessories: 'Aksesoris',
  }
  return labels[category] || category
}

export const getConditionColor = (condition) => {
  const colors = {
    Excellent: 'bg-green-100 text-green-700',
    Good: 'bg-blue-100 text-blue-700',
    Fair: 'bg-yellow-100 text-yellow-700',
  }
  return colors[condition] || 'bg-gray-100 text-gray-700'
}