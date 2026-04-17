import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { formatCurrency, formatDate } from '../lib/utils';
import { User, Mail, Shield, Calendar, LogOut } from 'lucide-react';

export const ProfilePage: React.FC = () => {
  const { user, profile, logout, isAdmin } = useAuth();

  if (!user) return <div className="p-20 text-center">Please sign in to view your profile.</div>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-20">
      <div className="bg-white rounded-[40px] border border-stone-200 overflow-hidden shadow-2xl shadow-stone-200/50">
        <div className="bg-stone-900 h-48 relative">
           <div className="absolute -bottom-16 left-12">
              <img 
                src={profile?.photoURL || `https://ui-avatars.com/api/?name=${user.displayName}`} 
                className="w-32 h-32 rounded-3xl border-4 border-white shadow-xl"
                referrerPolicy="no-referrer"
              />
           </div>
        </div>
        
        <div className="pt-24 pb-12 px-12 space-y-12">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-4xl font-display font-black tracking-tighter uppercase">{profile?.displayName || 'User'}</h1>
              <p className="text-stone-400 font-mono text-sm mt-1">{user.email}</p>
            </div>
            {isAdmin && (
              <span className="bg-stone-100 text-stone-900 px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest border border-stone-200">
                Lumina Admin
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-stone-50 p-8 rounded-3xl space-y-4">
              <h3 className="text-xs font-black uppercase tracking-widest text-stone-400">Account Details</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-sm">
                   <Mail className="w-4 h-4 text-stone-400" />
                   <span className="font-medium">{user.email}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                   <Calendar className="w-4 h-4 text-stone-400" />
                   <span className="font-medium text-stone-500 italic">Member since {formatDate(profile?.createdAt)}</span>
                </div>
              </div>
            </div>

            <div className="bg-stone-100 p-8 rounded-3xl space-y-4">
               <h3 className="text-xs font-black uppercase tracking-widest text-stone-900">Security</h3>
               <button 
                onClick={() => logout()}
                className="w-full flex items-center justify-center gap-2 py-3 bg-red-50 text-red-600 rounded-2xl font-bold text-sm hover:bg-red-100 transition-colors"
               >
                 <LogOut className="w-4 h-4" /> Sign Out
               </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const OrderSuccess: React.FC = () => {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center p-4">
       <div className="w-20 h-20 bg-green-50 text-green-600 rounded-full flex items-center justify-center mb-8">
          <Shield className="w-10 h-10" />
       </div>
       <h1 className="text-5xl font-display font-black tracking-tighter mb-4">PURCHASE COMPLETE</h1>
       <p className="text-stone-500 max-w-sm mb-10">
          Your order has been confirmed. You will receive an email with your shipping details shortly.
       </p>
       <a href="/" className="btn-primary">Return to Collection</a>
    </div>
  );
};
