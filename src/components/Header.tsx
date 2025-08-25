import React, { useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Search, History, User, Home, LogIn, UserPlus, LogOut, Crown } from 'lucide-react';
import { useAuthContext } from '../context/AuthProvider';

const Header: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, user, logout } = useAuthContext();

  // Monitor auth state changes and navigate to login when user becomes unauthenticated
  useEffect(() => {
    if (!isAuthenticated && location.pathname !== '/login' && location.pathname !== '/register') {
      navigate('/login');
    }
  }, [isAuthenticated, location.pathname, navigate]);

  const handleLogout = async () => {
    try {
      const result = await logout();
      if (result.success) {
        // The useEffect above will handle navigation when auth state changes
      } else {
        console.error('Logout failed:', result.error);
      }
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex flex-col items-start">
            <h1 className="text-2xl font-bold text-blue-600 leading-tight">BookYolo</h1>
            <span className="text-xs text-gray-500 font-normal uppercase tracking-wider">
              Airbnb Reality Check
            </span>
          </Link>
          
          {isAuthenticated && (
            <nav className="flex gap-8">
              <Link to="/" className={`flex items-center gap-2 px-3 py-2 rounded-md font-medium transition-all duration-200 ${
                isActive('/') 
                  ? 'text-blue-600 bg-blue-50 border-b-2 border-blue-600' 
                  : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50'
              }`}>
                <Home size={18} />
                <span className="hidden sm:inline">Scan</span>
              </Link>
              <Link to="/history" className={`flex items-center gap-2 px-3 py-2 rounded-md font-medium transition-all duration-200 ${
                isActive('/history') 
                  ? 'text-blue-600 bg-blue-50 border-b-2 border-blue-600' 
                  : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50'
              }`}>
                <History size={18} />
                <span className="hidden sm:inline">History</span>
              </Link>
              <Link to="/account" className={`flex items-center gap-2 px-3 py-2 rounded-md font-medium transition-all duration-200 ${
                isActive('/account') 
                  ? 'text-blue-600 bg-blue-50 border-b-2 border-blue-600' 
                  : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50'
              }`}>
                <User size={18} />
                <span className="hidden sm:inline">Account</span>
              </Link>
            </nav>
          )}

          <div className="flex gap-4">
            {isAuthenticated ? (
              <>
                <div className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600">
                  <span className="hidden sm:inline">Plan:</span>
                  <span className="font-medium capitalize">{user?.plan}</span>
                </div>
                {user?.plan === 'free' && (
                  <Link 
                    to="/upgrade" 
                    className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <Crown size={16} />
                    <span className="hidden sm:inline">Upgrade</span>
                  </Link>
                )}
                <button 
                  onClick={handleLogout}
                  className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <LogOut size={16} />
                  <span className="hidden sm:inline">Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-blue-600 hover:bg-gray-50 rounded-lg transition-colors">
                  <LogIn size={16} />
                  <span className="hidden sm:inline">Login</span>
                </Link>
                <Link to="/register" className="btn btn-primary flex items-center gap-2 px-4 py-2">
                  <UserPlus size={16} />
                  <span className="hidden sm:inline">Sign Up</span>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;