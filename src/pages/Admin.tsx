import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { auth, db } from '../firebase';
import { collection, query, orderBy, onSnapshot, addDoc, serverTimestamp, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import { Post, Product, Order } from '../types';
import { Plus, Package, FileText, Settings, Users, LayoutDashboard, Trash2, Edit, Save, X } from 'lucide-react';
import { cn, formatCurrency, formatDate } from '../lib/utils';
import { motion } from 'motion/react';
import { handleFirestoreError, OperationType } from '../contexts/AuthContext';

export const AdminPanel: React.FC = () => {
  const { user, profile, isAdmin } = useAuth();
  const [activeTab, setActiveTab] = useState<'dashboard' | 'posts' | 'products' | 'orders'>('dashboard');
  const [posts, setPosts] = useState<Post[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    if (!isAdmin) return;

    const unsubsPosts = onSnapshot(collection(db, 'posts'), (s) => 
      setPosts(s.docs.map(d => ({ id: d.id, ...d.data() })) as Post[]));
    const unsubsProducts = onSnapshot(collection(db, 'products'), (s) => 
      setProducts(s.docs.map(d => ({ id: d.id, ...d.data() })) as Product[]));
    const unsubsOrders = onSnapshot(query(collection(db, 'orders'), orderBy('createdAt', 'desc')), (s) => 
      setOrders(s.docs.map(d => ({ id: d.id, ...d.data() })) as Order[]));

    return () => { unsubsPosts(); unsubsProducts(); unsubsOrders(); };
  }, [isAdmin]);

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="text-center space-y-4">
          <X className="w-12 h-12 text-red-500 mx-auto" />
          <h2 className="text-2xl font-display font-bold">Access Denied</h2>
          <p className="text-stone-500">You do not have administrative privileges.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-stone-100">
      {/* Sidebar */}
      <aside className="w-72 bg-white border-r border-stone-200 sticky top-0 h-screen hidden lg:flex flex-col p-8">
        <div className="mb-12">
          <h1 className="text-2xl font-display font-black tracking-tighter">LUMINA CMS</h1>
          <p className="text-[10px] uppercase tracking-widest font-bold text-stone-400 mt-2">Administrative Console</p>
        </div>

        <nav className="flex-1 space-y-2">
          {[
            { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
            { id: 'posts', label: 'Journal', icon: FileText },
            { id: 'products', label: 'Inventory', icon: Package },
            { id: 'orders', label: 'Sales', icon: ShoppingBagIcon }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all",
                activeTab === tab.id ? "bg-stone-900 text-white shadow-lg" : "text-stone-500 hover:bg-stone-50"
              )}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </nav>

        <div className="pt-8 border-t border-stone-100">
           <div className="flex items-center gap-3">
              <img src={profile?.photoURL} className="w-8 h-8 rounded-full" />
              <div className="text-xs">
                <p className="font-bold">{profile?.displayName}</p>
                <p className="text-stone-400">Primary Admin</p>
              </div>
           </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 lg:p-12 pb-24">
        {activeTab === 'dashboard' && <DashboardOverview stats={{ posts: posts.length, products: products.length, orders: orders.length }} orders={orders} />}
        {activeTab === 'posts' && <ContentManagement title="Posts" items={posts} collection="posts" />}
        {activeTab === 'products' && <ContentManagement title="Products" items={products} collection="products" />}
        {activeTab === 'orders' && <OrderManagement orders={orders} />}
      </main>
    </div>
  );
};

const DashboardOverview = ({ stats, orders }: any) => (
  <div className="space-y-12">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {[
        { label: 'Articles', val: stats.posts, icon: FileText },
        { label: 'Products', val: stats.products, icon: Package },
        { label: 'Orders', val: stats.orders, icon: ShoppingBagIcon }
      ].map(s => (
        <div key={s.label} className="bg-white p-8 rounded-3xl border border-stone-200">
          <div className="w-10 h-10 bg-stone-100 rounded-xl flex items-center justify-center mb-6 text-stone-600">
             <s.icon className="w-5 h-5" />
          </div>
          <p className="text-[10px] tracking-widest uppercase font-bold text-stone-400 mb-1">{s.label}</p>
          <p className="text-4xl font-display font-black">{s.val}</p>
        </div>
      ))}
    </div>

    <div className="bg-white rounded-3xl border border-stone-200 overflow-hidden">
      <div className="p-8 border-b border-stone-100 flex justify-between items-center">
        <h3 className="text-xl font-bold">Recent Inquiries & Orders</h3>
        <button className="text-xs font-bold text-stone-400 uppercase tracking-widest hover:text-stone-900 transition-colors">View All</button>
      </div>
      <div className="divide-y divide-stone-50">
        {orders.slice(0, 5).map((o: any) => (
          <div key={o.id} className="p-6 flex justify-between items-center hover:bg-stone-50 transition-colors">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-green-50 text-green-600 rounded-lg flex items-center justify-center">
                 <ShoppingBagIcon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-bold">{o.customerEmail}</p>
                <p className="text-[10px] text-stone-400 font-bold uppercase tracking-widest">{formatDate(o.createdAt)}</p>
              </div>
            </div>
            <p className="font-mono font-bold text-sm tracking-tight">{formatCurrency(o.total)}</p>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const ContentManagement = ({ title, items, collection: collName }: any) => {
  const [isAdding, setIsAdding] = useState(false);
  
  const handleAddSample = async () => {
    try {
      if (collName === 'products') {
        const samples = [
          { name: 'Minimalist Clock', price: 120, description: 'Brushed aluminum wall clock.', image: 'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?auto=format&fit=crop&q=80&w=2070', category: 'Home', stock: 10, rating: 4.8, reviewCount: 12 },
          { name: 'Mechanical Keyboard', price: 250, description: 'Hot-swappable tactile switches.', image: 'https://images.unsplash.com/photo-1618384881928-020df663227a?auto=format&fit=crop&q=80&w=1974', category: 'Tech', stock: 5, rating: 4.9, reviewCount: 45 },
          { name: 'Linen Journal', price: 35, description: 'Hardbound ivory paper.', image: 'https://images.unsplash.com/photo-1544816153-16ad91fbf62e?auto=format&fit=crop&q=80&w=2070', category: 'Journal', stock: 50, rating: 4.7, reviewCount: 89 }
        ];
        for (const s of samples) await addDoc(collection(db, collName), s);
      } else {
        await addDoc(collection(db, collName), {
          title: 'Hello Future',
          slug: 'hello-future',
          content: 'The future of minimalist design is here...',
          excerpt: 'Short description of progress.',
          authorId: auth.currentUser?.uid,
          authorName: auth.currentUser?.displayName || 'Admin',
          published: true,
          createdAt: serverTimestamp(),
          tags: ['design', 'tech']
        });
      }
    } catch (e) {
      handleFirestoreError(e, OperationType.WRITE, collName);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Delete this item?')) {
      await deleteDoc(doc(db, collName, id)).catch(e => handleFirestoreError(e, OperationType.DELETE, `${collName}/${id}`));
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-4xl font-display font-black tracking-tighter">{title}</h2>
          <p className="text-stone-400 text-sm mt-2">Manage your inventory and journal updates.</p>
        </div>
        <button 
          onClick={handleAddSample}
          className="btn-primary flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> Add Samples
        </button>
      </div>

      <div className="bg-white rounded-3xl border border-stone-200 overflow-hidden">
        <div className="grid grid-cols-1 divide-y divide-stone-50">
           {items.map((item: any) => (
             <div key={item.id} className="p-6 flex items-center justify-between group hover:bg-stone-50 transition-colors">
                <div className="flex items-center gap-6">
                  {item.image && <img src={item.image} className="w-12 h-16 object-cover rounded-lg" />}
                  <div>
                    <h4 className="font-bold text-stone-900">{item.title || item.name}</h4>
                    <p className="text-xs text-stone-400 font-bold uppercase tracking-widest mt-1">
                      {item.category || (item.published ? 'Published' : 'Draft')}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                   <button className="p-2 hover:bg-stone-100 rounded-xl transition-colors"><Edit className="w-4 h-4 text-stone-400" /></button>
                   <button onClick={() => handleDelete(item.id)} className="p-2 hover:bg-red-50 rounded-xl transition-colors"><Trash2 className="w-4 h-4 text-red-400" /></button>
                </div>
             </div>
           ))}
           {items.length === 0 && <div className="p-20 text-center text-stone-400 italic">No items found. Click 'Add Samples' to populate.</div>}
        </div>
      </div>
    </div>
  );
};

const OrderManagement = ({ orders }: { orders: Order[] }) => (
  <div className="space-y-8">
    <h2 className="text-4xl font-display font-black tracking-tighter">Order Processing</h2>
    <div className="bg-white rounded-3xl border border-stone-200 overflow-hidden">
      <table className="w-full text-left">
        <thead>
          <tr className="bg-stone-50 text-[10px] uppercase font-bold tracking-widest text-stone-400">
            <th className="px-8 py-4">Customer</th>
            <th className="px-8 py-4">Date</th>
            <th className="px-8 py-4">Status</th>
            <th className="px-8 py-4 text-right">Amount</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-stone-50">
          {orders.map(o => (
            <tr key={o.id} className="hover:bg-stone-50/50 transition-colors text-sm">
              <td className="px-8 py-6 font-bold">{o.customerEmail}</td>
              <td className="px-8 py-6 text-stone-500">{formatDate(o.createdAt)}</td>
              <td className="px-8 py-6">
                 <span className={cn(
                   "px-2 py-1 rounded-full text-[10px] font-black uppercase tracking-widest",
                   o.status === 'paid' ? "bg-green-100 text-green-700" : "bg-stone-100 text-stone-500"
                 )}>
                   {o.status}
                 </span>
              </td>
              <td className="px-8 py-6 text-right font-mono font-bold">{formatCurrency(o.total)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const ShoppingBagIcon = (props: any) => (
  <svg {...props} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>
  </svg>
);
