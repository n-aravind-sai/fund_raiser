import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Heart, Menu, X } from 'lucide-react';
import { useAuthStore } from '../store/authStore';

const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const location = useLocation();
  const { isAuthenticated, user, logout, toggleModal } = useAuthStore();

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const handleAuthAction = () => {
    if (isAuthenticated) {
      logout();
    } else {
      toggleModal(true);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <div className="flex items-center">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
              <Heart className="w-6 h-6 text-primary-700" />
            </div>
            <span className="text-xl font-display font-semibold text-gray-800">Helping hands</span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          <Link
            to="/browse"
            className={`text-sm font-medium transition-colors hover:text-primary-700 ${
              location.pathname === '/browse' ? 'text-primary-700' : 'text-gray-600'
            }`}
          >
            Browse Fundraisers
          </Link>
          
          {isAuthenticated && (
            <>
              <Link
                to="/my-fundraisers"
                className={`text-sm font-medium transition-colors hover:text-primary-700 ${
                  location.pathname === '/my-fundraisers' ? 'text-primary-700' : 'text-gray-600'
                }`}
              >
                My Fundraisers
              </Link>
              <Link
                to="/create"
                className={`text-sm font-medium transition-colors hover:text-primary-700 ${
                  location.pathname === '/create' ? 'text-primary-700' : 'text-gray-600'
                }`}
              >
                Create Fundraiser
              </Link>
            </>
          )}
          
          <button
            onClick={handleAuthAction}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              isAuthenticated
                ? 'bg-white text-primary-700 border border-primary-700 hover:bg-primary-50'
                : 'bg-primary-700 text-white hover:bg-primary-800'
            }`}
          >
            {isAuthenticated ? 'Logout' : 'Login/Sign Up'}
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMobileMenu}
          className="md:hidden flex items-center text-gray-700"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white px-4 pt-2 pb-4 shadow-md animate-slide-down">
          <div className="flex flex-col space-y-4">
            <Link
              to="/browse"
              onClick={toggleMobileMenu}
              className={`px-4 py-2 text-sm font-medium transition-colors rounded-md ${
                location.pathname === '/browse'
                  ? 'bg-primary-50 text-primary-700'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              Browse Fundraisers
            </Link>
            
            {isAuthenticated && (
              <>
                <Link
                  to="/my-fundraisers"
                  onClick={toggleMobileMenu}
                  className={`px-4 py-2 text-sm font-medium transition-colors rounded-md ${
                    location.pathname === '/my-fundraisers'
                      ? 'bg-primary-50 text-primary-700'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  My Fundraisers
                </Link>
                <Link
                  to="/create"
                  onClick={toggleMobileMenu}
                  className={`px-4 py-2 text-sm font-medium transition-colors rounded-md ${
                    location.pathname === '/create'
                      ? 'bg-primary-50 text-primary-700'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  Create Fundraiser
                </Link>
              </>
            )}
            
            <button
              onClick={() => {
                handleAuthAction();
                toggleMobileMenu();
              }}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                isAuthenticated
                  ? 'bg-white text-primary-700 border border-primary-700 hover:bg-primary-50'
                  : 'bg-primary-700 text-white hover:bg-primary-800'
              }`}
            >
              {isAuthenticated ? 'Logout' : 'Login/Sign Up'}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;