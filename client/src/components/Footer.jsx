import { Car, Mail, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-black text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand Info */}
          <div>
            <Link to="/" className="flex items-center gap-3 mb-8 group">
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110 shadow-xl">
                <Car size={26} color="black" />
              </div>
              <span className="text-3xl font-black tracking-tighter text-white uppercase italic">NextZen</span>
            </Link>
            <p className="text-gray-400 text-sm mb-6 leading-relaxed max-w-xs font-medium">
              Enterprise mobility for the modern era. Defining the future of urban transport with premium service and signature fleet.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 tracking-tight">Company</h3>
            <ul className="space-y-4">
              <li><Link to="/about" className="text-gray-400 hover:text-white transition-colors text-sm font-medium">About Us</Link></li>
              <li><Link to="/cars" className="text-gray-400 hover:text-white transition-colors text-sm font-medium">Our Fleet</Link></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm font-medium">Careers</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm font-medium">Press</a></li>
            </ul>
          </div>

          {/* Learn More */}
          <div>
            <h3 className="text-lg font-bold mb-6 tracking-tight">Learn More</h3>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm font-medium">Terms of Service</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm font-medium">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm font-medium">Cancellation Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors text-sm font-medium">FAQ</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-6 tracking-tight">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-gray-400" />
                <span className="text-gray-400 text-sm">support@nextgen.com</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-gray-400" />
                <span className="text-gray-400 text-sm">+1 (800) 123-4567</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-16 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} NextGen Cars. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-500 font-medium">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
