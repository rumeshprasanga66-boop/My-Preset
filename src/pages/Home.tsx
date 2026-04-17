import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ShoppingBag, BookOpen, ShieldCheck, Zap, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Home: React.FC = () => {
  return (
    <div className="space-y-32 pb-32">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=2070" 
            alt="Hero" 
            className="w-full h-full object-cover grayscale brightness-50"
            referrerPolicy="no-referrer"
          />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <h1 className="text-6xl md:text-8xl font-black text-white leading-tight mb-8">
              DESIGNED FOR THE <br/>
              <span className="italic font-light">FUTURE.</span>
            </h1>
            <p className="text-xl text-stone-300 mb-12 max-w-xl leading-relaxed">
              Explore our curated selection of premium goods and insights from the intersection of technology and minimalist living.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/marketplace" className="px-8 py-4 bg-white text-stone-900 rounded-full font-bold flex items-center gap-2 hover:bg-stone-100 transition-colors group">
                Shop Collection <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/blog" className="px-8 py-4 border border-white/30 text-white rounded-full font-bold backdrop-blur-sm hover:bg-white/10 transition-colors">
                Read Journal
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Link to="/marketplace" className="group relative aspect-[4/5] overflow-hidden rounded-3xl">
            <img 
              src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=1999" 
              alt="Products" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-x-0 bottom-0 p-10 bg-gradient-to-t from-black/80 to-transparent">
              <h3 className="text-3xl font-display font-bold text-white mb-2">Curated Marketplace</h3>
              <p className="text-stone-300">Discover premium tech and lifestyle products.</p>
            </div>
          </Link>
          <div className="space-y-8">
            <Link to="/blog" className="group relative aspect-square overflow-hidden rounded-3xl block">
              <img 
                src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=2070" 
                alt="Journal" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-x-0 bottom-0 p-10 bg-gradient-to-t from-black/80 to-transparent">
                <h3 className="text-3xl font-display font-bold text-white mb-2">Digital Journal</h3>
                <p className="text-stone-300">Insights on design, AI, and modern living.</p>
              </div>
            </Link>
            <div className="grid grid-cols-2 gap-8">
              <div className="p-8 bg-stone-100 rounded-3xl flex flex-col justify-between">
                <ShieldCheck className="w-8 h-8 text-stone-900" />
                <h4 className="font-bold text-lg mt-4">Secure Checkout</h4>
              </div>
              <div className="p-8 bg-stone-900 rounded-3xl flex flex-col justify-between text-white">
                <Zap className="w-8 h-8 text-stone-100" />
                <h4 className="font-bold text-lg mt-4">Fast Delivery</h4>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Prop */}
      <section className="bg-stone-900 py-32 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-20">
            <div className="space-y-6">
              <Globe className="w-12 h-12 text-stone-400" />
              <h3 className="text-3xl font-display font-bold">Global Perspective</h3>
              <p className="text-stone-400 leading-relaxed">
                We source inspiration from around the world, bringing unique perspectives to our editorial and product selection.
              </p>
            </div>
            <div className="space-y-6">
              <ShoppingBag className="w-12 h-12 text-stone-400" />
              <h3 className="text-3xl font-display font-bold">Uncompromising Quality</h3>
              <p className="text-stone-400 leading-relaxed">
                Every item in our marketplace undergoes rigorous quality checks to ensure it meets our high standards of durability and design.
              </p>
            </div>
            <div className="space-y-6">
              <BookOpen className="w-12 h-12 text-stone-400" />
              <h3 className="text-3xl font-display font-bold">Insightful Discourse</h3>
              <p className="text-stone-400 leading-relaxed">
                Our journal isn't just news—it's a deep dive into the cultural and technological trends shaping our collective future.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Community */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-5xl font-display font-bold mb-6">Join the Community</h2>
          <p className="text-stone-500 text-lg">
            Stay ahead of the curve with our weekly dispatch of products and thoughts.
          </p>
        </div>
        <form className="max-w-md mx-auto flex gap-3">
          <input 
            type="email" 
            placeholder="your@email.com" 
            className="flex-1 px-6 py-4 bg-stone-100 rounded-full focus:outline-none focus:ring-2 focus:ring-stone-900/10 transition-all"
          />
          <button className="px-8 py-4 bg-stone-900 text-white rounded-full font-bold hover:bg-stone-800 transition-all">
            Subscribe
          </button>
        </form>
      </section>
    </div>
  );
};
