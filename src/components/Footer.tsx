import { Link } from 'react-router-dom';
import { Cross, Facebook, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-church-blue text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-church-red rounded-full flex items-center justify-center text-church-blue">
                <Cross size={18} />
              </div>
              <span className="font-serif text-xl font-bold tracking-tight">
                THE TRIUMPANT MINISTRY
              </span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              A community of faith, hope, and love led by PROPHET JUDE NKATA. Join us as we grow together in Christ and serve our neighbors in Uganda.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-white/60 hover:text-church-red transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-white/60 hover:text-church-red transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-white/60 hover:text-church-red transition-colors"><Youtube size={20} /></a>
            </div>
          </div>

          <div>
            <h3 className="font-serif text-lg font-bold mb-6 text-church-red">Quick Links</h3>
            <ul className="space-y-3 text-sm text-white/60">
              <li><Link to="/about" className="hover:text-white transition-colors">Our Story</Link></li>
              <li><Link to="/sermons" className="hover:text-white transition-colors">Watch Sermons</Link></li>
              <li><Link to="/resources" className="hover:text-white transition-colors">Resources</Link></li>
              <li><Link to="/donation" className="hover:text-white transition-colors">Give Online</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-lg font-bold mb-6 text-church-red">Service Times</h3>
            <ul className="space-y-3 text-sm text-white/60">
              <li>
                <span className="block text-white font-medium">Sunday Morning</span>
                9:00 AM & 11:00 AM
              </li>
              <li>
                <span className="block text-white font-medium">Wednesday Night</span>
                7:00 PM (Bible Study)
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-lg font-bold mb-6 text-church-red">Contact Us</h3>
            <ul className="space-y-4 text-sm text-white/60">
              <li className="flex gap-3">
                <MapPin size={18} className="text-church-red shrink-0" />
                <span>Kampala, Uganda</span>
              </li>
              <li className="flex gap-3">
                <Phone size={18} className="text-church-red shrink-0" />
                <span>(555) 123-4567</span>
              </li>
              <li className="flex gap-3">
                <Mail size={18} className="text-church-red shrink-0" />
                <span>info@triumpantministry.org</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/40">
          <p>© {new Date().getFullYear()} THE TRIUMPANT MINISTRY. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
