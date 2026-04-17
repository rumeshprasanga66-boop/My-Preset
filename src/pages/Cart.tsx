import React from 'react';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { Trash2, Plus, Minus, ArrowLeft, ShieldCheck, X } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { formatCurrency } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export const CartPage: React.FC = () => {
  const { items, removeItem, updateQuantity, total, itemCount } = useCart();
  const { user, signIn } = useAuth();
  const [isCheckingOut, setIsCheckingOut] = React.useState(false);
  const navigate = useNavigate();

  const handleCheckout = async () => {
    if (!user) {
      signIn();
      return;
    }

    setIsCheckingOut(true);
    try {
      const response = await fetch('/api/create-checkout-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: items.map(i => ({
            name: i.name,
            price: i.price,
            image: i.image,
            quantity: i.quantity
          })),
          customerEmail: user.email,
          successUrl: `${window.location.origin}/order-success`,
          cancelUrl: `${window.location.origin}/cart`,
          metadata: {
            userId: user.uid
          }
        })
      });

      const session = await response.json();
      if (session.url) {
        window.location.href = session.url;
      }
    } catch (error) {
      console.error('Checkout error:', error);
      alert('Failed to initiate checkout. Please try again.');
    } finally {
      setIsCheckingOut(false);
    }
  };

  if (itemCount === 0) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center p-4">
        <div className="w-24 h-24 bg-stone-100 rounded-full flex items-center justify-center mb-8">
          <ShoppingBag className="w-10 h-10 text-stone-300" />
        </div>
        <h2 className="text-3xl font-display font-bold mb-4">Your bag is empty</h2>
        <p className="text-stone-500 mb-8 max-w-sm text-center">Looks like you haven't added anything to your bag yet. Start exploring our collections.</p>
        <Link to="/marketplace" className="btn-primary">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="flex flex-col lg:flex-row gap-20">
        <div className="flex-1 space-y-12">
          <div className="flex justify-between items-end border-b border-stone-100 pb-10">
            <h1 className="text-6xl font-display font-black tracking-tighter">BAG</h1>
            <span className="font-mono text-sm text-stone-400 mb-2">({itemCount} ITEMS)</span>
          </div>

          <div className="space-y-10">
            <AnimatePresence>
              {items.map(item => (
                <motion.div 
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="flex gap-8 group"
                >
                  <div className="w-32 h-40 bg-stone-100 rounded-2xl overflow-hidden shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 flex flex-col justify-between py-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-xl font-bold text-stone-900">{item.name}</h3>
                        <p className="text-sm text-stone-400 mt-1 uppercase tracking-widest font-bold">{item.category}</p>
                      </div>
                      <span className="font-mono font-bold">{formatCurrency(item.price * item.quantity)}</span>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-4 bg-stone-100 rounded-full px-4 py-2">
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1 hover:text-stone-900 text-stone-400 transition-colors"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="font-mono text-sm font-bold min-w-[1.5rem] text-center">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1 hover:text-stone-900 text-stone-400 transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                      <button 
                        onClick={() => removeItem(item.id)}
                        className="p-2 text-stone-300 hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        <div className="lg:w-[400px]">
          <div className="bg-stone-900 text-white rounded-[32px] p-10 sticky top-32 space-y-10">
            <h3 className="text-2xl font-display font-bold">Summary</h3>
            
            <div className="space-y-4 border-b border-white/10 pb-10">
              <div className="flex justify-between text-stone-400 text-sm">
                <span>Subtotal</span>
                <span className="font-mono">{formatCurrency(total)}</span>
              </div>
              <div className="flex justify-between text-stone-400 text-sm">
                <span>Shipping</span>
                <span className="text-green-400 font-bold uppercase tracking-widest text-[10px] mt-1">Calculated at next step</span>
              </div>
              <div className="flex justify-between text-lg font-bold pt-4 border-t border-white/10">
                <span>Total</span>
                <span className="font-mono">{formatCurrency(total)}</span>
              </div>
            </div>

            <button 
              onClick={handleCheckout}
              disabled={isCheckingOut}
              className="w-full py-5 bg-white text-stone-900 rounded-full font-black text-sm uppercase tracking-widest hover:bg-stone-100 transition-all disabled:opacity-50 active:scale-[0.98]"
            >
              {isCheckingOut ? 'Loading...' : 'Checkout Now'}
            </button>

            <div className="flex items-center justify-center gap-3 text-stone-500 text-[10px] uppercase tracking-widest font-bold">
              <ShieldCheck className="w-4 h-4" />
              Secure Encrypted Payment
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ShoppingBag: React.FC<any> = (props) => (
  <svg {...props} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>
  </svg>
);
