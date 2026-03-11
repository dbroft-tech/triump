import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Play, Calendar, Users, Heart } from 'lucide-react';
import heroVideo from "../assets/videos/hero-video.mp4";

export default function Home() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
  <video
    autoPlay
    loop
    muted
    playsInline
    className="w-full h-full object-cover"
  >
    <source src={heroVideo} type="video/mp4" />
  </video>

  {/* Dark Overlay */}
  <div className="absolute inset-0 bg-church-navy/60" />
</div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <span className="inline-block px-4 py-1 bg-church-red text-church-white text-xs font-bold uppercase tracking-widest rounded-full mb-6">
              Welcome to THE TRIUMPHANT MINISTRY
            </span>
            <h1 className="text-5xl md:text-7xl font-serif font-bold leading-tight mb-6">
              Triumphing in Christ, <br />
              <span className="text-church-red italic">Growing in Faith.</span>
            </h1>
            <p className="text-lg md:text-xl text-white/80 mb-10 leading-relaxed">
              We are a community dedicated to following Jesus, loving our neighbors, and making a difference in our city. Join us this Sunday!
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/sermons"
                className="px-8 py-4 bg-church-red text-church-white font-bold rounded-full hover:bg-white transition-colors flex items-center gap-2"
              >
                <Play size={20} fill="currentColor" /> Watch Latest Sermon
              </Link>
              <Link
                to="/about"
                className="px-8 py-4 border-2 border-white text-white font-bold rounded-full hover:bg-white hover:text-church-blue transition-colors"
              >
                Plan Your Visit
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quick Info Cards */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              whileHover={{ y: -10 }}
              className="p-8 rounded-3xl bg-church-white border border-church-blue/5 text-center"
            >
              <div className="w-16 h-16 bg-church-blue text-church-red rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Calendar size={32} />
              </div>
              <h3 className="text-2xl font-serif font-bold mb-4">Service Times</h3>
              <p className="text-church-blue/60 mb-4">Sundays at 9:00 AM & 11:00 AM</p>
              <Link to="/contact" className="text-church-red font-bold hover:underline">Get Directions</Link>
            </motion.div>

            <motion.div
              whileHover={{ y: -10 }}
              className="p-8 rounded-3xl bg-church-blue text-white text-center"
            >
              <div className="w-16 h-16 bg-church-red text-church-blue rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Users size={32} />
              </div>
              <h3 className="text-2xl font-serif font-bold mb-4">Community Groups</h3>
              <p className="text-white/60 mb-4">Find your place in our small group communities.</p>
              <Link to="/resources" className="text-church-red font-bold hover:underline">Join a Group</Link>
            </motion.div>

            <motion.div
              whileHover={{ y: -10 }}
              className="p-8 rounded-3xl bg-church-white border border-church-blue/5 text-center"
            >
              <div className="w-16 h-16 bg-church-blue text-church-red rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Heart size={32} />
              </div>
              <h3 className="text-2xl font-serif font-bold mb-4">Online Giving</h3>
              <p className="text-church-blue/60 mb-4">Support our mission and ministry through giving.</p>
              <Link to="/donation" className="text-church-red font-bold hover:underline">Give Now</Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Latest Sermon Preview */}
      <section className="py-24 bg-church-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="w-full md:w-1/2">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-video group">
                <img
                  src="https://picsum.photos/seed/sermon-latest/800/450"
                  alt="Latest Sermon"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <button className="w-20 h-20 bg-church-red text-church-blue rounded-full flex items-center justify-center hover:scale-110 transition-transform">
                    <Play size={32} fill="currentColor" className="ml-1" />
                  </button>
                </div>
              </div>
            </div>
            <div className="w-full md:w-1/2">
              <span className="text-church-red font-bold uppercase tracking-widest text-sm mb-4 block">Latest Sermon</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 leading-tight">
                The Power of <br />
                <span className="italic">Persistent Faith</span>
              </h2>
              <p className="text-church-blue/70 text-lg mb-8 leading-relaxed">
                Join PROPHET JUDE NKATA as he explores the life of Abraham and what it means to trust God's promises even when the path ahead is unclear.
              </p>
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-200">
                  <img src="https://picsum.photos/seed/pastor/100/100" alt="Pastor" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <p className="font-bold">PROPHET JUDE NKATA</p>
                  <p className="text-sm text-church-blue/50">Series: Walking by Faith</p>
                </div>
              </div>
              <Link
                to="/sermons"
                className="inline-flex items-center gap-2 text-church-blue font-bold border-b-2 border-church-red pb-1 hover:text-church-red transition-colors"
              >
                Browse All Sermons
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
