import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, Clock } from 'lucide-react';

export default function Contact() {
  return (
    <div className="pt-20">
      <section className="bg-church-blue py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6">Get in Touch</h1>
            <p className="text-xl text-white/60 max-w-2xl mx-auto">
              Have questions? We'd love to hear from you and help you find your place in our community.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-church-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-1 space-y-8">
              <div className="bg-white p-8 rounded-3xl border border-church-blue/5 shadow-sm">
                <h3 className="text-2xl font-serif font-bold mb-8">Contact Information</h3>
                <ul className="space-y-6">
                  <li className="flex gap-4">
                    <div className="w-12 h-12 bg-church-white text-church-red rounded-xl flex items-center justify-center shrink-0">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <p className="font-bold">Our Location</p>
                      <p className="text-church-blue/60 text-sm">Kampala, Uganda</p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <div className="w-12 h-12 bg-church-white text-church-red rounded-xl flex items-center justify-center shrink-0">
                      <Phone size={24} />
                    </div>
                    <div>
                      <p className="font-bold">Phone Number</p>
                      <p className="text-church-blue/60 text-sm">(555) 123-4567</p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <div className="w-12 h-12 bg-church-white text-church-red rounded-xl flex items-center justify-center shrink-0">
                      <Mail size={24} />
                    </div>
                    <div>
                      <p className="font-bold">Email Address</p>
                      <p className="text-church-blue/60 text-sm">info@triumpantministry.org</p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="bg-church-blue p-8 rounded-3xl text-white shadow-xl">
                <h3 className="text-2xl font-serif font-bold mb-6 text-church-red">Office Hours</h3>
                <ul className="space-y-4 text-sm">
                  <li className="flex justify-between border-b border-white/10 pb-2">
                    <span className="text-white/60">Monday - Thursday</span>
                    <span>9:00 AM - 4:00 PM</span>
                  </li>
                  <li className="flex justify-between border-b border-white/10 pb-2">
                    <span className="text-white/60">Friday</span>
                    <span>9:00 AM - 12:00 PM</span>
                  </li>
                  <li className="flex justify-between">
                    <span className="text-white/60">Sat - Sun</span>
                    <span className="text-church-red">Closed (Service Days)</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="lg:col-span-2">
              <div className="bg-white p-8 md:p-12 rounded-[3rem] border border-church-blue/5 shadow-xl">
                <h3 className="text-3xl font-serif font-bold mb-8">Send Us a Message</h3>
                <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-church-blue/60 uppercase tracking-widest">First Name</label>
                    <input
                      type="text"
                      className="w-full px-6 py-4 rounded-2xl border border-church-blue/10 focus:outline-none focus:ring-2 focus:ring-church-red/50"
                      placeholder="John"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-church-blue/60 uppercase tracking-widest">Last Name</label>
                    <input
                      type="text"
                      className="w-full px-6 py-4 rounded-2xl border border-church-blue/10 focus:outline-none focus:ring-2 focus:ring-church-red/50"
                      placeholder="Doe"
                    />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-bold text-church-blue/60 uppercase tracking-widest">Email Address</label>
                    <input
                      type="email"
                      className="w-full px-6 py-4 rounded-2xl border border-church-blue/10 focus:outline-none focus:ring-2 focus:ring-church-red/50"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-bold text-church-blue/60 uppercase tracking-widest">Subject</label>
                    <select className="w-full px-6 py-4 rounded-2xl border border-church-blue/10 focus:outline-none focus:ring-2 focus:ring-church-red/50 appearance-none bg-white">
                      <option>General Inquiry</option>
                      <option>Prayer Request</option>
                      <option>Join a Small Group</option>
                      <option>Volunteer Opportunities</option>
                    </select>
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-bold text-church-blue/60 uppercase tracking-widest">Message</label>
                    <textarea
                      rows={5}
                      className="w-full px-6 py-4 rounded-2xl border border-church-blue/10 focus:outline-none focus:ring-2 focus:ring-church-red/50"
                      placeholder="How can we help you?"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <button className="w-full md:w-auto px-12 py-5 bg-church-red text-church-blue font-bold text-lg rounded-2xl hover:bg-church-blue hover:text-white transition-all flex items-center justify-center gap-2 shadow-lg shadow-church-red/20">
                      Send Message <Send size={20} />
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
