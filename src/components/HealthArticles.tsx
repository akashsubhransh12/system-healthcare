import { motion } from 'motion/react';
import { ChevronRight, Clock, User } from 'lucide-react';

const ARTICLES = [
  {
    id: 1,
    category: 'PATHOLOGY',
    title: 'Understanding Your Blood Test: What Those Numbers Actually Mean',
    author: 'Dr. Sarah Chen',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1579152276506-444cd1a44431?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 2,
    category: 'WELLNESS',
    title: '12 Immunity-Boosting Foods to Keep You Healthy This Winter',
    author: 'Dr. Michael Roberts',
    readTime: '8 min read',
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 3,
    category: 'CARDIOLOGY',
    title: 'How AI is Revolutionizing Early Detection of Heart Diseases',
    author: 'Dr. Elena Vance',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1628595351029-c2bf17511435?q=80&w=800&auto=format&fit=crop',
  }
];

export default function HealthArticles() {
  return (
    <div className="py-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Read top articles from health experts</h2>
          <p className="text-slate-500 mt-1">Health articles that keep you informed about good health practices.</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg font-bold text-sm transition-all shadow-md shadow-blue-100">
          See all articles
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {ARTICLES.map((article, idx) => (
          <motion.div
            key={article.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl transition-all group flex flex-col h-full"
          >
            <div className="relative h-48 overflow-hidden">
              <img 
                src={article.image} 
                alt={article.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold text-blue-600 uppercase tracking-widest border border-blue-50">
                {article.category}
              </div>
            </div>
            <div className="p-6 flex-1 flex flex-col">
              <h3 className="text-lg font-bold text-slate-900 mb-4 line-clamp-2 leading-tight group-hover:text-blue-600 transition-colors">
                {article.title}
              </h3>
              <div className="mt-auto flex items-center justify-between text-xs text-slate-400 font-medium pt-4 border-t border-slate-50">
                <div className="flex items-center gap-2">
                  <User size={14} className="text-slate-300" />
                  {article.author}
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={14} className="text-slate-300" />
                  {article.readTime}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
