import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../redux/authSlice.js';
import { FaShoppingCart, FaUser, FaSignOutAlt } from 'react-icons/fa';

export default function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useSelector(state => state.auth);
  const { items } = useSelector(state => state.cart);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  return (
    <nav className="bg-secondary text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-primary hover:text-accent transition">
            🍕 Pizza Palace
          </Link>

          <div className="hidden md:flex gap-6">
            <Link to="/" className="hover:text-primary transition">Home</Link>
            <Link to="/menu" className="hover:text-primary transition">Menu</Link>
            {isAuthenticated && user?.role === 'ADMIN' && (
              <Link to="/admin" className="hover:text-primary transition">Admin</Link>
            )}
          </div>

          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <>
                <Link to="/cart" className="relative hover:text-primary transition">
                  <FaShoppingCart className="text-2xl" />
                  {items.length > 0 && (
                    <span className="absolute -top-2 -right-2 bg-primary text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {items.length}
                    </span>
                  )}
                </Link>
                <Link to="/profile" className="hover:text-primary transition">
                  <FaUser className="text-2xl" />
                </Link>
                <button onClick={handleLogout} className="hover:text-primary transition">
                  <FaSignOutAlt className="text-2xl" />
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="hover:text-primary transition">Login</Link>
                <Link to="/register" className="bg-primary px-4 py-2 rounded hover:bg-accent transition">Register</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
