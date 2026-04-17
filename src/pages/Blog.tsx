import React, { useEffect, useState } from 'react';
import { collection, query, where, orderBy, onSnapshot, limit } from 'firebase/firestore';
import { db } from '../firebase';
import { Post } from '../types';
import { formatDate } from '../lib/utils';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { handleFirestoreError, OperationType } from '../contexts/AuthContext';

export const BlogList: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(
      collection(db, 'posts'),
      where('published', '==', true),
      orderBy('createdAt', 'desc'),
      limit(20)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const postsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Post[];
      setPosts(postsData);
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'posts');
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading Journal...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <header className="mb-20 text-center">
        <h1 className="text-7xl font-display font-black tracking-tighter mb-6 underline decoration-stone-200 underline-offset-8">THE JOURNAL</h1>
        <p className="text-stone-500 max-w-xl mx-auto text-lg italic">Reflections on design, culture, and technical innovation.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        {posts.map((post, idx) => (
          <motion.article 
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="group"
          >
            <Link to={`/blog/${post.id}`} className="block space-y-6">
              <div className="aspect-[16/10] overflow-hidden rounded-2xl bg-stone-100 italic transition-colors group-hover:bg-stone-200">
                {post.coverImage ? (
                  <img 
                    src={post.coverImage} 
                    alt={post.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-stone-400 text-sm">No cover image</div>
                )}
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-4 text-[10px] uppercase tracking-widest font-bold text-stone-400">
                  <span>{formatDate(post.createdAt)}</span>
                  <span className="w-1 h-1 bg-stone-200 rounded-full" />
                  <span>{post.authorName}</span>
                </div>
                <h2 className="text-2xl font-display font-bold group-hover:text-stone-600 transition-colors leading-tight">
                  {post.title}
                </h2>
                <p className="text-stone-500 line-clamp-3 leading-relaxed text-sm">
                  {post.excerpt}
                </p>
                <div className="pt-4 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-stone-900">
                  Read article <span className="w-8 h-[1px] bg-stone-900" />
                </div>
              </div>
            </Link>
          </motion.article>
        ))}
      </div>

      {posts.length === 0 && (
        <div className="text-center py-40 text-stone-400 italic">No articles published yet. Stay tuned.</div>
      )}
    </div>
  );
};
