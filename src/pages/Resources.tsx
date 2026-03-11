import { motion } from 'motion/react';
import { BookOpen, FileText, Video, Headphones, Download, ArrowRight, Play } from 'lucide-react';

const resources = [
  {
    title: 'Bible Reading Plan',
    description: 'A comprehensive 365-day plan to read through the entire Bible.',
    icon: BookOpen,
    category: 'Study',
    type: 'PDF',
  },
  {
    title: 'Small Group Discussion Guide',
    description: 'Weekly guides for our community groups based on the current sermon series.',
    icon: FileText,
    category: 'Community',
    type: 'PDF',
  },
  {
    title: 'Worship Playlist',
    description: 'Listen to the songs we sing during our Sunday services.',
    icon: Headphones,
    category: 'Worship',
    type: 'Spotify',
  },
  {
    title: 'Membership Class Materials',
    description: 'Everything you need to know about joining Grace Community.',
    icon: Video,
    category: 'Growth',
    type: 'Video/PDF',
  },
];

export default function Resources() {
  return (
    <div className="pt-20">
      <section className="bg-church-blue py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6">Resources</h1>
            <p className="text-xl text-white/60 max-w-2xl mx-auto">
              Tools and materials to help you grow in your faith and stay connected with our community.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-church-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {resources.map((resource, index) => (
              <motion.div
                key={resource.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-3xl border border-church-blue/5 shadow-sm hover:shadow-md transition-shadow flex gap-6"
              >
                <div className="w-16 h-16 bg-church-white text-church-red rounded-2xl flex items-center justify-center shrink-0">
                  <resource.icon size={32} />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-church-red bg-church-red/10 px-2 py-1 rounded">
                      {resource.category}
                    </span>
                    <span className="text-[10px] font-bold text-church-blue/30 uppercase tracking-widest">
                      {resource.type}
                    </span>
                  </div>
                  <h3 className="text-2xl font-serif font-bold mb-3">{resource.title}</h3>
                  <p className="text-church-blue/60 mb-6 leading-relaxed">
                    {resource.description}
                  </p>
                  <button className="flex items-center gap-2 text-church-blue font-bold hover:text-church-red transition-colors">
                    Access Resource <ArrowRight size={18} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Featured Resource */}
          <div className="mt-16 bg-church-blue rounded-[3rem] overflow-hidden text-white flex flex-col md:flex-row">
            <div className="w-full md:w-1/2 p-12 md:p-20">
              <h2 className="text-4xl font-serif font-bold mb-6">RightNow Media</h2>
              <p className="text-white/60 text-lg mb-8 leading-relaxed">
                As a member of Grace Community, you have free access to RightNow Media—the "Netflix of Bible Studies." Explore thousands of videos for kids, youth, and adults.
              </p>
              <button className="px-8 py-4 bg-church-red text-church-white font-bold rounded-full hover:bg-white transition-colors">
                Get Free Access
              </button>
            </div>
            <div className="w-full md:w-1/2 bg-church-red/10 flex items-center justify-center p-12">
              <div className="relative w-full max-w-sm aspect-video bg-church-blue rounded-2xl shadow-2xl flex items-center justify-center">
                <Play size={48} fill="white" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
