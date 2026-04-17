import React, { useEffect, useState } from 'react';
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase';
import { Product } from '../types';
import { formatCurrency, cn } from '../lib/utils';
import { useCart } from '../contexts/CartContext';
import { motion } from 'motion/react';
import { ShoppingBag, Star, MoreHorizontal } from 'lucide-react';
import { handleFirestoreError, OperationType } from '../contexts/AuthContext';

export const Marketplace: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('All');
  const { addItem } = useCart();

  useEffect(() => {
    const q = query(collection(db, 'products'), orderBy('category'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Product[];
      setProducts(data);
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'products');
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const categories = ['All', ...new Set(products.map(p => p.category))];
  const filteredProducts = category === 'All' ? products : products.filter(p => p.category === category);

  if (loading) return <div className="min-h-screen flex items-center justify-center">Browsing Collections...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <header className="mb-20 space-y-8">
        <h1 className="text-7xl font-display font-black tracking-tighter text-stone-900 underline decoration-stone-200 underline-offset-8">THE SHOP</h1>
        <div className="flex flex-wrap gap-4 pt-10 border-t border-stone-100">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={cn(
                "px-8 py-3 rounded-full text-sm font-semibold transition-all border",
                category === cat 
                  ? "bg-stone-900 text-white border-stone-900 shadow-xl shadow-stone-900/10" 
                  : "bg-white text-stone-500 border-stone-200 hover:border-stone-900"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
        {filteredProducts.map((product, idx) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.05 }}
            className="group"
          >
            <div className="relative aspect-[3/4] overflow-hidden rounded-3xl bg-stone-100 mb-6">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <button 
                onClick={() => addItem(product)}
                className="absolute bottom-6 right-6 p-4 bg-white text-stone-900 rounded-full shadow-xl opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-stone-900 hover:text-white"
              >
                <ShoppingBag className="w-6 h-6" />
              </button>
              {product.stock < 5 && (
                <span className="absolute top-6 left-6 px-3 py-1 bg-white/90 backdrop-blur-md text-[10px] font-black uppercase tracking-widest text-red-600 rounded-full">
                  Low Stock
                </span>
              )}
            </div>
            
            <div className="space-y-2 px-2">
              <div className="flex justify-between items-start gap-4">
                <h3 className="text-lg font-bold text-stone-900 leading-snug">{product.name}</h3>
                <span className="font-mono text-sm font-medium">{formatCurrency(product.price)}</span>
              </div>
              <div className="flex items-center gap-2 text-stone-400">
                <div className="flex items-center gap-0.5">
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                  <span className="text-[11px] font-bold text-stone-600">{product.rating || 'New'}</span>
                </div>
                <span className="w-1 h-1 bg-stone-200 rounded-full" />
                <span className="text-[11px] uppercase font-bold tracking-widest">{product.category}</span>
              </div>
              <button 
                onClick={() => addItem(product)}
                className="w-full mt-4 py-3 border border-stone-200 rounded-2xl text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity hover:bg-stone-900 hover:text-white hover:border-stone-900"
              >
                Quick Add
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-40">
           <MoreHorizontal className="w-12 h-12 text-stone-200 mx-auto mb-6" />
           <p className="text-stone-400 italic">No items found in this collection.</p>
        </div>
      )}
    </div>
  );
};
