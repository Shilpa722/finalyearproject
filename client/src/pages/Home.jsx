// ===== Home Page =====
// Landing page with hero section, search, and featured cars

import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, MapPin, Calendar, Car, Shield, Clock, TrendingUp, Star, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import axios from 'axios';
import CarCard from '../components/CarCard';

const Home = () => {
  const [featuredCars, setFeaturedCars] = useState([]);
  const [searchLocation, setSearchLocation] = useState('');
  const [searchType, setSearchType] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchFeaturedCars();
  }, []);

  const fetchFeaturedCars = async () => {
    try {
      const res = await axios.get('/api/cars');
      setFeaturedCars(res.data.data.slice(0, 6));
    } catch (error) {
      console.error('Failed to fetch cars:', error);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchLocation) params.set('location', searchLocation);
    if (searchType) params.set('type', searchType);
    navigate(`/cars?${params.toString()}`);
  };

  const stats = [
    { icon: <Car size={24} />, value: '500+', label: 'Cars Available' },
    { icon: <MapPin size={24} />, value: '50+', label: 'Cities' },
    { icon: <Star size={24} />, value: '10K+', label: 'Happy Customers' },
    { icon: <TrendingUp size={24} />, value: '99%', label: 'Satisfaction Rate' },
  ];

  const features = [
    { icon: <Search size={28} />, title: 'Smart Search', desc: 'Find the perfect car by location, type, budget and more.' },
    { icon: <Shield size={28} />, title: 'Secure Booking', desc: 'Your payments and data are protected with enterprise-grade security.' },
    { icon: <Clock size={28} />, title: 'Instant Confirmation', desc: 'Get booking confirmation within seconds, no waiting around.' },
  ];

  return (
    <div>
      {/* ===== Hero Section ===== */}
      <section className="relative min-h-screen flex items-center overflow-hidden" style={{ background: 'var(--gradient-hero)' }}>
        {/* Animated bg circles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute w-96 h-96 rounded-full opacity-10" style={{ background: 'var(--primary)', top: '-10%', right: '-5%', filter: 'blur(80px)' }} />
          <div className="absolute w-80 h-80 rounded-full opacity-10" style={{ background: 'var(--accent)', bottom: '10%', left: '-5%', filter: 'blur(80px)' }} />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left - Hero Text */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6" style={{ background: 'rgba(99, 102, 241, 0.15)', border: '1px solid rgba(99, 102, 241, 0.3)' }}>
                <span className="w-2 h-2 rounded-full" style={{ background: 'var(--success)' }}></span>
                <span className="text-sm font-medium" style={{ color: 'var(--primary-light)' }}>Now Available in 50+ Cities</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight mb-6" style={{ color: 'var(--text-primary)' }}>
                Your Next Ride,{' '}
                <span className="gradient-text">One Click Away</span>
              </h1>

              <p className="text-lg mb-8 max-w-lg" style={{ color: 'var(--text-secondary)' }}>
                Experience the future of car rental. Search, compare, and book your perfect car in seconds with
                NextGen — India's smartest car booking platform.
              </p>

              {/* Search Bar */}
              <form onSubmit={handleSearch} className="glass-card p-4 flex flex-col sm:flex-row gap-3 max-w-xl">
                <div className="flex-1 relative">
                  <MapPin size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
                  <input
                    type="text"
                    placeholder="Enter city..."
                    value={searchLocation}
                    onChange={(e) => setSearchLocation(e.target.value)}
                    className="input-field pl-10"
                  />
                </div>
                <select
                  value={searchType}
                  onChange={(e) => setSearchType(e.target.value)}
                  className="input-field sm:w-40"
                >
                  <option value="">All Types</option>
                  <option value="sedan">Sedan</option>
                  <option value="suv">SUV</option>
                  <option value="hatchback">Hatchback</option>
                  <option value="luxury">Luxury</option>
                  <option value="sports">Sports</option>
                  <option value="mpv">MPV</option>
                </select>
                <button type="submit" className="btn-primary" style={{ whiteSpace: 'nowrap' }}>
                  <Search size={18} /> Search
                </button>
              </form>
            </motion.div>

            {/* Right - Stats or illustration area */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="hidden lg:block"
            >
              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + i * 0.15 }}
                    className="glass-card p-6 text-center"
                    style={{ animation: `float ${3 + i * 0.5}s ease-in-out infinite` }}
                  >
                    <div className="w-12 h-12 mx-auto rounded-xl flex items-center justify-center mb-3" style={{ background: 'rgba(99, 102, 241, 0.15)', color: 'var(--primary-light)' }}>
                      {stat.icon}
                    </div>
                    <div className="text-2xl font-black gradient-text mb-1">{stat.value}</div>
                    <div className="text-sm" style={{ color: 'var(--text-muted)' }}>{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== Features Section ===== */}
      <section className="py-20" style={{ background: 'var(--dark-bg)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 gradient-text">Why Choose NextGen?</h2>
            <p className="text-lg max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
              We make car booking simple, secure, and instant.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="glass-card p-8 text-center transition-all duration-300 hover:border-[var(--primary)]"
              >
                <div className="w-14 h-14 mx-auto rounded-xl flex items-center justify-center mb-5" style={{ background: 'var(--gradient-primary)', color: 'white' }}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p style={{ color: 'var(--text-secondary)' }}>{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Featured Cars Section ===== */}
      {featuredCars.length > 0 && (
        <section className="py-20" style={{ background: 'var(--dark-card)' }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-10">
              <div>
                <h2 className="text-3xl font-bold gradient-text">Featured Cars</h2>
                <p className="mt-2" style={{ color: 'var(--text-secondary)' }}>Top-rated cars waiting for you</p>
              </div>
              <Link to="/cars" className="btn-secondary flex items-center gap-1 no-underline" style={{ fontSize: '0.85rem', padding: '10px 20px' }}>
                View All <ChevronRight size={16} />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredCars.map((car) => (
                <CarCard key={car._id} car={car} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ===== CTA Section ===== */}
      <section className="py-20" style={{ background: 'var(--dark-bg)' }}>
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-card p-12"
            style={{ background: 'var(--gradient-hero)' }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 gradient-text">Ready to Hit the Road?</h2>
            <p className="text-lg mb-8" style={{ color: 'var(--text-secondary)' }}>
              Sign up now and get 20% off your first booking!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/register" className="btn-primary no-underline" style={{ padding: '14px 36px', fontSize: '1rem' }}>
                Get Started Free
              </Link>
              <Link to="/cars" className="btn-secondary no-underline" style={{ padding: '14px 36px', fontSize: '1rem' }}>
                Browse Cars
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
