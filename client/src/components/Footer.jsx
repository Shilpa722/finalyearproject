// ===== Footer Component =====
import { Car, Mail, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer style={{ background: 'var(--dark-card)', borderTop: '1px solid var(--dark-border)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: 'var(--gradient-primary)' }}>
                <Car size={20} color="white" />
              </div>
              <span className="text-xl font-bold gradient-text">NextGen</span>
            </div>
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
              Your next-generation car booking platform. Search, compare, and book your perfect ride in seconds.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>Quick Links</h4>
            <div className="flex flex-col gap-2">
              {[{ to: '/', label: 'Home' }, { to: '/cars', label: 'Browse Cars' }, { to: '/dashboard', label: 'My Bookings' }].map((link) => (
                <Link key={link.to} to={link.to} className="text-sm no-underline transition-colors hover:text-white" style={{ color: 'var(--text-muted)' }}>
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Car Types */}
          <div>
            <h4 className="font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>Car Types</h4>
            <div className="flex flex-col gap-2">
              {['Sedan', 'SUV', 'Hatchback', 'Luxury', 'Sports'].map((type) => (
                <span key={type} className="text-sm" style={{ color: 'var(--text-muted)' }}>{type}</span>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>Contact</h4>
            <div className="flex flex-col gap-3">
              <a href="mailto:support@nextgen.com" className="text-sm flex items-center gap-2 no-underline" style={{ color: 'var(--text-muted)' }}>
                <Mail size={14} /> support@nextgen.com
              </a>
              <a href="tel:+919999999999" className="text-sm flex items-center gap-2 no-underline" style={{ color: 'var(--text-muted)' }}>
                <Phone size={14} /> +91 99999 99999
              </a>
            </div>
          </div>
        </div>

        {/* Divider & Copyright */}
        <div className="mt-10 pt-6" style={{ borderTop: '1px solid var(--dark-border)' }}>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
              © 2026 NextGen Car Booking. All rights reserved.
            </p>
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
              BCA Final Year Project
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
