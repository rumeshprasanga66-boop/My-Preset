import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, LogIn, User, LogOut, Search, Menu, X } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { motion, AnimatePresence } from 'motion/react';

export const Navbar: React.FC = () => {
  const { user, profile, signIn, logout, isAdmin } = useAuth();
  const { itemCount } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const navigate = useNavigate();

  return (
    <nav className="sticky top-0 z-50 glass">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-8">
            <Link to="/" className="text-3xl font-display font-black tracking-tighter text-stone-900">
              LUMINA
            </Link>
            
            <div className="hidden md:flex items-center gap-6 text-sm font-medium text-stone-600">
              <Link to="/marketplace" className="hover:text-stone-900 transition-colors">Marketplace</Link>
              <Link to="/blog" className="hover:text-stone-900 transition-colors">Journal</Link>
              {isAdmin && <Link to="/admin" className="text-stone-900 bg-stone-100 px-3 py-1 rounded-full">Admin</Link>}
            </div>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <div className="relative group">
              <input 
                type="text" 
                placeholder="Search..." 
                className="pl-10 pr-4 py-2 bg-stone-100 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-stone-200 transition-all w-48 group-focus-within:w-64"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
            </div>

            <Link to="/cart" className="relative p-2 text-stone-600 hover:text-stone-900 transition-colors">
              <ShoppingCart className="w-6 h-6" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-stone-900 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full ring-2 ring-white">
                  {itemCount}
                </span>
              )}
            </Link>

            {user ? (
              <div className="flex items-center gap-3">
                <Link to="/profile" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                  <img 
                    src={profile?.photoURL || `https://ui-avatars.com/api/?name=${user.displayName}`} 
                    alt={user.displayName || 'User'} 
                    className="w-8 h-8 rounded-full border border-stone-200"
                    referrerPolicy="no-referrer"
                  />
                </Link>
                <button 
                  onClick={() => logout()}
                  className="p-2 text-stone-600 hover:text-red-600 transition-colors"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <button 
                onClick={() => signIn()}
                className="flex items-center gap-2 px-5 py-2.5 bg-stone-900 text-white rounded-full text-sm font-semibold hover:bg-stone-800 transition-all"
              >
                <LogIn className="w-4 h-4" /> Sign In
              </button>
            )}
          </div>

          <button 
            className="md:hidden p-2 text-stone-600"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-stone-100 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4">
              <Link to="/marketplace" className="block text-lg font-medium" onClick={() => setIsMobileMenuOpen(false)}>Marketplace</Link>
              <Link to="/blog" className="block text-lg font-medium" onClick={() => setIsMobileMenuOpen(false)}>Journal</Link>
              <Link to="/profile" className="block text-lg font-medium" onClick={() => setIsMobileMenuOpen(false)}>My Profile</Link>
              {isAdmin && <Link to="/admin" className="block text-lg font-medium text-stone-500" onClick={() => setIsMobileMenuOpen(false)}>Admin Panel</Link>}
              {!user && (
                <button onClick={() => { signIn(); setIsMobileMenuOpen(false); }} className="w-full btn-primary mt-4">Sign In</button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-stone-100 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="space-y-6">
            <Link to="/" className="text-2xl font-display font-black tracking-tighter">LUMINA</Link>
            <p className="text-stone-500 text-sm leading-relaxed">
              Curating high-quality products and sharing insights on the intersection of design, technology, and culture.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider mb-6">Explore</h4>
            <ul className="space-y-4 text-sm text-stone-500">
              <li><Link to="/marketplace" className="hover:text-stone-900 transition-colors">Collections</Link></li>
              <li><Link to="/blog" className="hover:text-stone-900 transition-colors">The Journal</Link></li>
              <li><Link to="/about" className="hover:text-stone-900 transition-colors">Our Story</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider mb-6">Support</h4>
            <ul className="space-y-4 text-sm text-stone-500">
              <li><Link to="/shipping" className="hover:text-stone-900 transition-colors">Shipping & Returns</Link></li>
              <li><Link to="/faq" className="hover:text-stone-900 transition-colors">FAQ</Link></li>
              <li><Link to="/contact" className="hover:text-stone-900 transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider mb-6">Newsletter</h4>
            <div className="space-y-4">
              <p className="text-sm text-stone-500">Stay updated with our latest releases and editorial.</p>
              <form className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Email address" 
                  className="flex-1 px-4 py-2 bg-stone-100 rounded-full text-sm focus:outline-none"
                />
                <button className="px-4 py-2 bg-stone-900 text-white rounded-full text-sm font-medium">Join</button>
              </form>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-stone-50 text-[10px] uppercase tracking-widest text-stone-400 font-semibold">
          <p>© 2026 LUMINA PLATFORM. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-stone-900 transition-colors">Instagram</a>
            <a href="#" className="hover:text-stone-900 transition-colors">Twitter</a>
            <a href="#" className="hover:text-stone-900 transition-colors">Pinterest</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
