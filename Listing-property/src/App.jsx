import { Routes, Route, NavLink, useLocation, useNavigate, Navigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import Home from './pages/Home.jsx';
import Listings from './pages/Listings.jsx';
import PropertyDetails from './pages/PropertyDetails.jsx';
import Favorites from './pages/Favorites.jsx';
import Profile from './pages/Profile.jsx';
import SavedSearches from './pages/SavedSearches.jsx';
import ProtectedRoute from './components/ProtectedRoute';
import { useAuth } from './context/AuthContext';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import ForgotPassword from './pages/ForgotPassword.jsx';

const PageWrap = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    transition={{ duration: 0.3 }}
  >
    {children}
  </motion.div>
);

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const { currentUser, logout, isAuthenticated } = useAuth();

  const [favCount, setFavCount] = useState(0);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Hide header/footer on Sign In and Sign Up pages
  const hideHeaderFooter = location.pathname === '/signin' || location.pathname === '/signup';

  // Keep favorites count in sync
  useEffect(() => {
    const readFavorites = () => {
      try {
        setFavCount((JSON.parse(localStorage.getItem('pf:favorites')) || []).length);
      } catch {
        setFavCount(0);
      }
    };
    readFavorites();
    const interval = setInterval(readFavorites, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleLogout = () => {
    logout();
    setShowUserMenu(false);
    navigate('/signin');
  };

  const handleFavoritesClick = (e) => {
    if (!isAuthenticated) {
      e.preventDefault();
      navigate('/signin'); 
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      {!hideHeaderFooter && (
        <header className="sticky top-0 z-50 bg-white/70 backdrop-blur border-b border-gray-200">
          <nav className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between relative">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <span className="text-2xl">🏠</span>
              <span className="font-bold text-lg">PropertyFinder</span>
            </div>

            {/* Desktop Nav Links */}
            <div className="hidden lg:flex items-center gap-4">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `px-3 py-2 rounded-md transition-colors ${
                    isActive ? 'font-semibold text-blue-600 bg-blue-50' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`
                }
              >
                Home
              </NavLink>
              <NavLink
                to="/listings"
                className={({ isActive }) =>
                  `px-3 py-2 rounded-md transition-colors ${
                    isActive ? 'font-semibold text-blue-600 bg-blue-50' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`
                }
              >
                Listings
              </NavLink>
              <NavLink
                to="/favorites"
                className={({ isActive }) =>
                  `px-3 py-2 rounded-md transition-colors flex items-center gap-1 ${
                    isActive ? 'font-semibold text-blue-600 bg-blue-50' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`
                }
                onClick={handleFavoritesClick}
              >
                Favorites
                <span className="inline-flex items-center justify-center text-xs rounded-full bg-blue-600 text-white h-5 min-w-5 px-1">
                  {favCount}
                </span>
              </NavLink>
            </div>

            {/* User Menu */}
            <div className="hidden lg:flex items-center gap-4">
              {isAuthenticated && (
                <div className="relative">
                  <button
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    className="flex items-center gap-2 px-3 py-2 rounded-md text-gray-700 hover:bg-gray-100 transition-colors"
                  >
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 font-medium">
                      {currentUser?.name
                        ? currentUser.name.charAt(0).toUpperCase()
                        : currentUser?.email?.charAt(0).toUpperCase()}
                    </div>
                    <span className="hidden sm:block">{currentUser?.name || currentUser?.email}</span>
                    <svg
                      className={`w-4 h-4 transition-transform ${showUserMenu ? 'rotate-180' : ''}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  {showUserMenu && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 border border-gray-200">
                      <div className="px-4 py-2 border-b border-gray-100">
                        <p className="text-sm font-medium text-gray-900">{currentUser?.name || 'User'}</p>
                        <p className="text-xs text-gray-500 truncate">{currentUser?.email}</p>
                      </div>
                      <NavLink
                        to="/profile"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        onClick={() => setShowUserMenu(false)}
                      >
                        Profile
                      </NavLink>
                      <NavLink
                        to="/saved-searches"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        onClick={() => setShowUserMenu(false)}
                      >
                        Saved Searches
                      </NavLink>
                      <button
                        onClick={handleLogout}
                        className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 border-t border-gray-100 mt-1"
                      >
                        Sign out
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 rounded-md text-gray-600 hover:text-gray-900"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              ☰
            </button>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
              <div className="lg:hidden absolute top-full left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50">
                <div className="flex flex-col p-4">
                  <NavLink to="/" className="px-3 py-2 rounded-md transition-colors" onClick={() => setMobileMenuOpen(false)}>
                    Home
                  </NavLink>
                  <NavLink to="/listings" className="px-3 py-2 rounded-md mt-2" onClick={() => setMobileMenuOpen(false)}>
                    Listings
                  </NavLink>
                  <NavLink
                    to="/favorites"
                    className="px-3 py-2 rounded-md mt-2 flex items-center gap-1"
                    onClick={(e) => {
                      handleFavoritesClick(e);
                      setMobileMenuOpen(false);
                    }}
                  >
                    Favorites
                    <span className="inline-flex items-center justify-center text-xs rounded-full bg-blue-600 text-white h-5 min-w-5 px-1">
                      {favCount}
                    </span>
                  </NavLink>
                  {isAuthenticated && (
                    <>
                      <NavLink to="/profile" className="px-3 py-2 mt-2" onClick={() => setMobileMenuOpen(false)}>
                        Profile
                      </NavLink>
                      <NavLink to="/saved-searches" className="px-3 py-2 mt-2" onClick={() => setMobileMenuOpen(false)}>
                        Saved Searches
                      </NavLink>
                      <button
                        onClick={() => {
                          handleLogout();
                          setMobileMenuOpen(false);
                        }}
                        className="px-3 py-2 mt-2 text-left text-gray-700 hover:bg-gray-100"
                      >
                        Sign out
                      </button>
                    </>
                  )}
                </div>
              </div>
            )}
          </nav>
        </header>
      )}

      {/* Main Routes */}
      <main className="flex-grow mx-auto max-w-6xl w-full px-4 py-8">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
  <Route
    path="/"
    element={
      <ProtectedRoute>
        <PageWrap><Home /></PageWrap>
      </ProtectedRoute>
    }
  />
  <Route path="/listings" element={<PageWrap><Listings /></PageWrap>} />
  <Route path="/property/:id" element={<PageWrap><PropertyDetails /></PageWrap>} />
  <Route path="/signin" element={<SignIn />} />
  <Route path="/signup" element={<SignUp />} />
  <Route path="/forgot-password" element={<ForgotPassword />} />

  <Route
    path="/favorites"
    element={
      <ProtectedRoute>
        <PageWrap><Favorites /></PageWrap>
      </ProtectedRoute>
    }
  />
  <Route
    path="/profile"
    element={
      <ProtectedRoute>
        <PageWrap><Profile /></PageWrap>
      </ProtectedRoute>
    }
  />
  <Route
    path="/saved-searches"
    element={
      <ProtectedRoute>
        <PageWrap><SavedSearches /></PageWrap>
      </ProtectedRoute>
    }
  />
</Routes>

        </AnimatePresence>
      </main>

      {/* Footer */}
      {!hideHeaderFooter && (
        <footer className="text-center text-xs text-gray-500 py-8 bg-gray-50 mt-auto">
          <div className="max-w-6xl mx-auto px-4">
            <p>Built with React + Vite + Tailwind + Framer Motion</p>
            <p className="mt-2">© {new Date().getFullYear()} PropertyFinder. All rights reserved.</p>
          </div>
        </footer>
      )}
    </div>
  );
}
