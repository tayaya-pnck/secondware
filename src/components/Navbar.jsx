import { Link, useLocation } from 'react-router-dom'
import { useCart } from '../context/CartContext'

const Navbar = () => {
  const { cartCount } = useCart()
  const location = useLocation()
  
  const isActive = (path) => location.pathname === path
  
  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-md z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-sage-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">SW</span>
            </div>
            <span className="text-xl font-bold text-charcoal">SecondWare</span>
          </Link>
          
          <div className="hidden md:flex items-center gap-8">
            <Link 
              to="/" 
              className={`text-sm font-medium transition-colors ${isActive('/') ? 'text-sage-600' : 'text-gray-600 hover:text-sage-600'}`}
            >
              Beranda
            </Link>
            <Link 
              to="/products" 
              className={`text-sm font-medium transition-colors ${isActive('/products') ? 'text-sage-600' : 'text-gray-600 hover:text-sage-600'}`}
            >
              Produk
            </Link>
            <Link 
              to="/orders" 
              className={`text-sm font-medium transition-colors ${isActive('/orders') ? 'text-sage-600' : 'text-gray-600 hover:text-sage-600'}`}
            >
              Pesanan
            </Link>
          </div>
          
          <Link 
            to="/cart" 
            className="relative p-2 text-gray-600 hover:text-sage-600 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-warm-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  )
}

export default Navbar