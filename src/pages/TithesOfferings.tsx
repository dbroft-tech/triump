import { motion } from 'motion/react';
import { Heart, Coins, Gift, Info, ArrowRight } from 'lucide-react';

export default function TithesOfferings() {
  return (
    <div className="pt-20">
      <section className="bg-church-blue py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6">Tithes & Offerings</h1>
            <p className="text-xl text-white/60 max-w-2xl mx-auto">
              Understanding biblical stewardship and the joy of giving back to God.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-24">
            <div>
              <h2 className="text-4xl font-serif font-bold mb-6">What is a Tithe?</h2>
              <p className="text-church-blue/70 text-lg mb-6 leading-relaxed">
                The word "tithe" literally means "tenth." In the Bible, God's people were called to give the first 10% of their income back to Him as a way of acknowledging His provision and sovereignty.
              </p>
              <p className="text-church-blue/70 text-lg mb-8 leading-relaxed">
                An offering is any gift given above and beyond the tithe. While the tithe is a baseline of obedience, offerings are an expression of sacrificial love and gratitude.
              </p>
              <div className="p-8 bg-church-white rounded-3xl border-l-4 border-church-red italic text-church-blue/80">
                "Bring the whole tithe into the storehouse, that there may be food in my house. Test me in this," says the Lord Almighty, "and see if I will not throw open the floodgates of heaven and pour out so much blessing that there will not be room enough to store it."
                <span className="block mt-4 font-bold not-italic text-church-blue">— Malachi 3:10</span>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-[3rem] overflow-hidden shadow-2xl">
                <img
                  src="https://picsum.photos/seed/tithe-giving/800/800"
                  alt="Giving"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-8 -left-8 bg-church-red p-8 rounded-3xl shadow-xl max-w-xs">
                <p className="text-church-blue font-serif text-xl font-bold mb-2">Generosity Changes Lives</p>
                <p className="text-church-blue/70 text-sm">Your giving directly supports local families in need and global mission work.</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-10 rounded-3xl bg-church-white border border-church-blue/5">
              <div className="w-14 h-14 bg-church-blue text-church-red rounded-2xl flex items-center justify-center mb-6">
                <Coins size={28} />
              </div>
              <h3 className="text-2xl font-serif font-bold mb-4">The Tithe</h3>
              <p className="text-church-blue/60 mb-6">The first 10% of our income given to the local church to support the ministry.</p>
              <button className="flex items-center gap-2 text-church-red font-bold hover:underline">Learn More <ArrowRight size={16} /></button>
            </div>

            <div className="p-10 rounded-3xl bg-church-blue text-white">
              <div className="w-14 h-14 bg-church-red text-church-blue rounded-2xl flex items-center justify-center mb-6">
                <Gift size={28} />
              </div>
              <h3 className="text-2xl font-serif font-bold mb-4">Offerings</h3>
              <p className="text-white/60 mb-6">Gifts given above the tithe for special projects, missions, or needs.</p>
              <button className="flex items-center gap-2 text-church-red font-bold hover:underline">Learn More <ArrowRight size={16} /></button>
            </div>

            <div className="p-10 rounded-3xl bg-church-white border border-church-blue/5">
              <div className="w-14 h-14 bg-church-blue text-church-red rounded-2xl flex items-center justify-center mb-6">
                <Info size={28} />
              </div>
              <h3 className="text-2xl font-serif font-bold mb-4">Stewardship</h3>
              <p className="text-church-blue/60 mb-6">Managing all our resources—time, talent, and treasure—for God's glory.</p>
              <button className="flex items-center gap-2 text-church-red font-bold hover:underline">Learn More <ArrowRight size={16} /></button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
