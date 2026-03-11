import { motion } from 'motion/react';
import { Heart, CreditCard, Smartphone, Banknote, ShieldCheck } from 'lucide-react';

export default function Donation() {
  return (
    <div className="pt-20">
      <section className="bg-church-blue py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6">Giving</h1>
            <p className="text-xl text-white/60 max-w-2xl mx-auto">
              Your generosity helps us reach our community and share the love of Christ.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="text-4xl font-serif font-bold mb-8">Why We Give</h2>
              <p className="text-church-blue/70 text-lg mb-6 leading-relaxed">
                At Grace Community, we believe that giving is an act of worship and a response to God's incredible generosity toward us. When we give, we acknowledge that everything we have belongs to Him.
              </p>
              <p className="text-church-blue/70 text-lg mb-10 leading-relaxed">
                Your contributions support our local ministries, community outreach programs, and global missions partners. Together, we are making an eternal impact.
              </p>

              <div className="space-y-6">
                <div className="flex gap-4 p-6 rounded-2xl bg-church-white border border-church-blue/5">
                  <div className="w-12 h-12 bg-church-blue text-church-red rounded-xl flex items-center justify-center shrink-0">
                    <ShieldCheck size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Secure & Private</h4>
                    <p className="text-sm text-church-blue/60">Your financial information is encrypted and handled with the highest security standards.</p>
                  </div>
                </div>
                <div className="flex gap-4 p-6 rounded-2xl bg-church-white border border-church-blue/5">
                  <div className="w-12 h-12 bg-church-blue text-church-red rounded-xl flex items-center justify-center shrink-0">
                    <Heart size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Tax Deductible</h4>
                    <p className="text-sm text-church-blue/60">THE TRIUMPANT MINISTRY is a 501(c)(3) organization. All donations are tax-deductible.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-church-white p-8 md:p-12 rounded-[3rem] border border-church-blue/5 shadow-xl">
              <h3 className="text-2xl font-serif font-bold mb-8 text-center">Choose Your Way to Give</h3>
              
              <div className="grid grid-cols-1 gap-4 mb-8">
                <button className="flex items-center justify-between p-6 bg-white rounded-2xl border border-church-blue/5 hover:border-church-red transition-colors group">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-church-blue/5 text-church-blue rounded-lg flex items-center justify-center group-hover:bg-church-red group-hover:text-church-blue transition-colors">
                      <CreditCard size={20} />
                    </div>
                    <span className="font-bold">Credit or Debit Card</span>
                  </div>
                  <div className="w-6 h-6 rounded-full border border-church-blue/20" />
                </button>

                <button className="flex items-center justify-between p-6 bg-white rounded-2xl border border-church-blue/5 hover:border-church-red transition-colors group">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-church-blue/5 text-church-blue rounded-lg flex items-center justify-center group-hover:bg-church-red group-hover:text-church-blue transition-colors">
                      <Smartphone size={20} />
                    </div>
                    <span className="font-bold">Text to Give</span>
                  </div>
                  <div className="w-6 h-6 rounded-full border border-church-blue/20" />
                </button>

                <button className="flex items-center justify-between p-6 bg-white rounded-2xl border border-church-blue/5 hover:border-church-red transition-colors group">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-church-blue/5 text-church-blue rounded-lg flex items-center justify-center group-hover:bg-church-red group-hover:text-church-blue transition-colors">
                      <Banknote size={20} />
                    </div>
                    <span className="font-bold">Bank Transfer (ACH)</span>
                  </div>
                  <div className="w-6 h-6 rounded-full border border-church-blue/20" />
                </button>
              </div>

              <div className="space-y-4">
                <label className="block text-sm font-bold text-church-blue/60 uppercase tracking-widest">Amount</label>
                <div className="relative">
                  <span className="absolute left-6 top-1/2 -translate-y-1/2 text-2xl font-bold text-church-blue/30">$</span>
                  <input
                    type="number"
                    placeholder="0.00"
                    className="w-full pl-12 pr-6 py-4 text-2xl font-bold rounded-2xl border border-church-blue/10 focus:outline-none focus:ring-2 focus:ring-church-red/50"
                  />
                </div>
                <button className="w-full py-5 bg-church-red text-church-white font-bold text-lg rounded-2xl hover:bg-church-blue hover:text-white transition-all shadow-lg shadow-church-red/20">
                  Give Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
