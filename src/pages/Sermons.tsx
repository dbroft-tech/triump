import { motion } from 'motion/react';
import { Play, Download, Search, Filter } from 'lucide-react';

const sermons = [
  {
    id: '1',
    title: 'The Power of Persistent Faith',
    speaker: 'PROPHET JUDE NKATA',
    date: 'Feb 23, 2026',
    series: 'Walking by Faith',
    thumbnail: 'https://picsum.photos/seed/sermon1/600/400',
  },
  {
    id: '2',
    title: 'Finding Peace in the Storm',
    speaker: 'PROPHET JUDE NKATA',
    date: 'Feb 16, 2026',
    series: 'Walking by Faith',
    thumbnail: 'https://picsum.photos/seed/sermon2/600/400',
  },
  {
    id: '3',
    title: 'The Heart of Worship',
    speaker: 'Sarah Jenkins',
    date: 'Feb 9, 2026',
    series: 'Living for God',
    thumbnail: 'https://picsum.photos/seed/sermon3/600/400',
  },
  {
    id: '4',
    title: 'Living with Purpose',
    speaker: 'PROPHET JUDE NKATA',
    date: 'Feb 2, 2026',
    series: 'Living for God',
    thumbnail: 'https://picsum.photos/seed/sermon4/600/400',
  },
  {
    id: '5',
    title: 'Grace Upon Grace',
    speaker: 'PROPHET JUDE NKATA',
    date: 'Jan 26, 2026',
    series: 'Foundations',
    thumbnail: 'https://picsum.photos/seed/sermon5/600/400',
  },
  {
    id: '6',
    title: 'The Great Commission',
    speaker: 'Mark Thompson',
    date: 'Jan 19, 2026',
    series: 'Foundations',
    thumbnail: 'https://picsum.photos/seed/sermon6/600/400',
  },
];

export default function Sermons() {
  return (
    <div className="pt-20">
      <section className="bg-church-blue py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6">Sermons</h1>
            <p className="text-xl text-white/60 max-w-2xl mx-auto">
              Watch or listen to our latest messages and explore our sermon archive.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filters */}
          <div className="flex flex-col md:flex-row gap-4 mb-12 items-center justify-between">
            <div className="relative w-full md:w-96">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-church-blue/30" size={20} />
              <input
                type="text"
                placeholder="Search sermons..."
                className="w-full pl-12 pr-4 py-3 rounded-full border border-church-blue/10 focus:outline-none focus:ring-2 focus:ring-church-red/50"
              />
            </div>
            <div className="flex gap-4 w-full md:w-auto">
              <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-church-blue/10 hover:bg-church-white transition-colors">
                <Filter size={18} /> Series
              </button>
              <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-church-blue/10 hover:bg-church-white transition-colors">
                <Filter size={18} /> Speaker
              </button>
            </div>
          </div>

          {/* Sermon Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sermons.map((sermon, index) => (
              <motion.div
                key={sermon.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="relative aspect-video rounded-2xl overflow-hidden mb-4 shadow-lg">
                  <img
                    src={sermon.thumbnail}
                    alt={sermon.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <div className="w-12 h-12 bg-church-red text-church-blue rounded-full flex items-center justify-center">
                      <Play size={24} fill="currentColor" className="ml-1" />
                    </div>
                  </div>
                  <div className="absolute bottom-4 right-4 bg-church-blue/80 text-white text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded">
                    {sermon.series}
                  </div>
                </div>
                <h3 className="text-xl font-serif font-bold mb-2 group-hover:text-church-red transition-colors">
                  {sermon.title}
                </h3>
                <div className="flex justify-between items-center text-sm text-church-blue/50">
                  <span>{sermon.speaker}</span>
                  <span>{sermon.date}</span>
                </div>
                <div className="mt-4 pt-4 border-t border-church-blue/5 flex gap-4">
                  <button className="flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-church-blue/60 hover:text-church-red transition-colors">
                    <Play size={14} /> Watch
                  </button>
                  <button className="flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-church-blue/60 hover:text-church-red transition-colors">
                    <Download size={14} /> Audio
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <button className="px-8 py-4 bg-church-blue text-white font-bold rounded-full hover:bg-church-red hover:text-church-blue transition-colors">
              Load More Sermons
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
