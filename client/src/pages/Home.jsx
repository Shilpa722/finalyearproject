import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, MapPin, Shield, Clock, Handshake, Map, CreditCard, ChevronRight, Car } from 'lucide-react';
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
      setFeaturedCars(res.data.data.slice(0, 3)); // show top 3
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

  const steps = [
    { icon: <MapPin size={24} />, title: '1. Select Location', desc: 'Choose your pickup city and dates.' },
    { icon: <Search size={24} />, title: '2. Choose Your Car', desc: 'Browse our wide range of premium cars.' },
    { icon: <CreditCard size={24} />, title: '3. Book & Pay', desc: 'Securely book your ride in just one click.' },
  ];

  const features = [
    { icon: <Shield size={24} />, title: 'Secure Booking', desc: 'Your payments and data are protected with enterprise security.' },
    { icon: <Clock size={24} />, title: 'Instant Confirmation', desc: 'Get booking confirmation within seconds, no waiting around.' },
    { icon: <Handshake size={24} />, title: 'Reliable Service', desc: 'Top-rated drivers and highly maintained vehicles.' },
    { icon: <Map size={24} />, title: 'Anywhere, Anytime', desc: 'Available in 50+ cities nationwide, 24/7 support.' },
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* ===== Hero Section ===== */}
      <section className="relative pt-24 pb-16 lg:pt-48 lg:pb-32 overflow-hidden flex items-center min-h-[85vh]">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=2070&auto=format&fit=crop" 
            alt="Hero Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-black/20"></div>
        </div>

        <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 relative z-10 w-full">
          <div className="grid lg:grid-cols-12 items-center gap-12 lg:gap-16">
            
            {/* Left Column - Hero Text */}
            <div className="lg:col-span-7 text-white text-center lg:text-left">
              <h1 className="text-5xl sm:text-6xl lg:text-8xl font-black leading-[1.05] mb-6 sm:mb-8 tracking-tighter uppercase italic">
                Ride the <br />
                <span className="text-emerald-400">Future.</span>
              </h1>
              <p className="text-gray-100 text-lg sm:text-xl font-medium max-w-lg mx-auto lg:mx-0 leading-relaxed opacity-90 mb-8 sm:mb-12">
                Premium mobility solutions for the modern generation. Book, track, and ride with enterprise-grade reliability.
              </p>
              
              <div className="flex flex-wrap justify-center lg:justify-start gap-8 sm:gap-12 pt-4">
                <div className="flex flex-col">
                  <span className="text-4xl font-black">50k+</span>
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-400 mt-1">Trips Done</span>
                </div>
                <div className="w-px h-12 bg-white/20 hidden sm:block"></div>
                <div className="flex flex-col">
                  <span className="text-4xl font-black">4.9/5</span>
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-400 mt-1">User Rating</span>
                </div>
              </div>
            </div>

            {/* Right Column - Search Box */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="bg-white p-8 sm:p-12 rounded-[2.5rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.6)] w-full max-w-md border border-gray-100 animate-in fade-in slide-in-from-bottom-8 duration-700">
                <div className="mb-8 text-center">
                  <h3 className="text-2xl font-black text-gray-900 tracking-tight uppercase mb-2">Book Your Trip</h3>
                  <div className="w-12 h-1.5 bg-black mx-auto rounded-full"></div>
                </div>

                <form onSubmit={handleSearch} className="space-y-6">
                  <div>
                    <label className="input-label">Pickup Location</label>
                    <div className="relative">
                      <MapPin size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        placeholder="e.g. Mumbai, BKC"
                        value={searchLocation}
                        onChange={(e) => setSearchLocation(e.target.value)}
                        className="auth-input pl-14"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="input-label">Vehicle Category</label>
                    <div className="relative">
                      <Car size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" />
                      <select
                        value={searchType}
                        onChange={(e) => setSearchType(e.target.value)}
                        className="auth-input pl-14 appearance-none"
                      >
                        <option value="">Any Vehicle</option>
                        <option value="sedan">Premium Sedan</option>
                        <option value="suv">Luxury SUV</option>
                        <option value="hatchback">Elite Hatch</option>
                        <option value="luxury">Signature Series</option>
                      </select>
                      <ChevronRight size={18} className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 rotate-90" />
                    </div>
                  </div>

                  <div className="pt-4">
                    <button type="submit" className="btn-auth group flex items-center justify-center gap-3">
                      Search Vehicles <ChevronRight size={18} className="transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>
                </form>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ===== How It Works ===== */}
      <section className="py-20 lg:py-32 bg-gray-50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="text-center mb-16 lg:mb-24">
            <h2 className="text-4xl lg:text-5xl font-black text-gray-900 tracking-tighter uppercase italic">How It Works</h2>
            <p className="mt-4 text-[10px] font-black uppercase tracking-[0.2em] text-emerald-500 max-w-2xl mx-auto">Seamless mobility in three simple steps</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 lg:gap-24 relative">
            {/* Connecting Line for desktop */}
            <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-1.5 bg-gray-200/50 z-0 rounded-full"></div>
            
            {steps.map((step, i) => (
              <div key={i} className="relative z-10 flex flex-col items-center text-center group">
                <div className="w-24 h-24 bg-white rounded-[2rem] flex items-center justify-center shadow-xl mb-8 border border-gray-100 text-black group-hover:bg-black group-hover:text-white transition-all duration-500 transform group-hover:-translate-y-2">
                  {step.icon}
                </div>
                <h3 className="text-xl font-black text-gray-900 mb-3 tracking-tight uppercase">{step.title}</h3>
                <p className="text-gray-500 text-sm font-medium leading-relaxed max-w-[200px]">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Featured Cars Section ===== */}
      {featuredCars.length > 0 && (
        <section className="py-20 lg:py-32 bg-white">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
            <div className="flex flex-col sm:flex-row items-center sm:items-end justify-between mb-16 gap-6 text-center sm:text-left">
              <div>
                <h2 className="text-4xl lg:text-5xl font-black text-gray-900 tracking-tighter uppercase italic">Top Rentals</h2>
                <p className="mt-2 text-[10px] font-black uppercase tracking-[0.2em] text-emerald-500">Signature fleet available in your city</p>
              </div>
              <Link to="/cars" className="btn-auth !w-auto !py-3 !px-8 flex items-center gap-2">
                Explore All Cars <ChevronRight size={18} />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {featuredCars.map((car) => (
                <CarCard key={car._id} car={car} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ===== Why Choose Us ===== */}
      <section className="py-20 lg:py-32 bg-black text-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="text-center mb-20 lg:mb-28">
            <h2 className="text-4xl lg:text-5xl font-black tracking-tighter uppercase italic">Why NextZen</h2>
            <p className="mt-4 text-[10px] font-black uppercase tracking-[0.2em] text-emerald-500">The gold standard in premium mobility</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
            {features.map((feature, i) => (
              <div key={i} className="bg-white/5 p-10 rounded-[2rem] hover:bg-white/10 transition-all border border-white/5 group hover:-translate-y-2 duration-500">
                <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 flex items-center justify-center mb-8 text-emerald-400 group-hover:bg-emerald-500 group-hover:text-black transition-all">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-black mb-4 tracking-tight uppercase">{feature.title}</h3>
                <p className="text-gray-400 text-sm font-medium leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA Section ===== */}
      <section className="bg-emerald-600 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
          <h2 className="text-3xl font-extrabold text-white mb-4 sm:text-4xl">Ready to hit the road?</h2>
          <p className="text-emerald-100 text-lg mb-8 max-w-2xl">Create an account now and get unlimited access to our entire fleet at the best prices.</p>
          <div className="flex gap-4">
            <Link to="/register" className="bg-white text-emerald-700 px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-50 transition-colors shadow-lg">
              Sign Up Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
