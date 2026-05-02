import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { getConditionColor } from '../data/products'

const ProductCard = ({ product }) => {
  const { addToCart } = useCart()
  
  return (
    <div className="card overflow-hidden group">
      <Link to={`/product/${product.id}`}>
        <div className="relative h-48 overflow-hidden bg-gray-100">
          <img 
            src={product.image_url} 
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <span className={`absolute top-3 right-3 px-2 py-1 text-xs font-medium rounded-full ${getConditionColor(product.condition)}`}>
            {product.condition}
          </span>
        </div>
      </Link>
      
      <div className="p-4">
        <Link to={`/product/${product.id}`}>
          <h3 className="font-semibold text-charcoal group-hover:text-sage-600 transition-colors line-clamp-1">
            {product.name}
          </h3>
        </Link>
        <p className="text-sm text-gray-500 mt-1 line-clamp-2">{product.category}</p>
        
        <div className="flex items-center justify-between mt-3">
          <span className="text-lg font-bold text-sage-600">
            {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(product.price)}
          </span>
          <button 
            onClick={() => addToCart(product, 1)}
            className="px-3 py-1.5 bg-sage-500 text-white text-sm rounded-lg hover:bg-sage-600 transition-colors"
          >
            Tambah
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard