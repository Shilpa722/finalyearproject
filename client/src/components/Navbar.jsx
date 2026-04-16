import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Car, Menu, X, User, LogOut, LayoutDashboard } from 'lucide-react';

const Navbar = () => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Add shadow on scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
    setMobileOpen(false);
  };

  const isActive = (path) => location.pathname === path;

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/cars', label: 'Ride' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm' : 'bg-white border-b border-gray-100'}`}>
      <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo - Far Left */}
          <Link to="/" className="flex items-center gap-3 no-underline group" onClick={() => setMobileOpen(false)}>
            <div className="w-10 h-10 rounded-2xl bg-black flex items-center justify-center transition-transform group-hover:scale-110 shadow-lg">
              <Car size={22} color="white" />
            </div>
            <span className="text-2xl font-black tracking-tighter text-gray-900 uppercase italic">NextZen</span>
          </Link>

          {/* Desktop Links & Profile - Far Right */}
          <div className="hidden md:flex items-center gap-10">
            <div className="flex gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all duration-300 no-underline ${
                    isActive(link.path) 
                      ? 'bg-black text-white shadow-xl' 
                      : 'text-gray-400 hover:text-black hover:bg-gray-50'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="h-8 w-px bg-gray-100"></div>

            {isAuthenticated ? (
              <div className="flex items-center gap-8">
                <Link
                  to="/dashboard"
                  className={`flex items-center gap-2 text-[10px] font-black uppercase tracking-widest no-underline transition-all ${
                    isActive('/dashboard') ? 'text-black' : 'text-gray-400 hover:text-black'
                  }`}
                >
                  <LayoutDashboard size={16} />
                </Link>
                
                {isAdmin && (
                  <Link
                    to="/admin"
                    className={`flex items-center gap-2 text-[10px] font-black uppercase tracking-widest no-underline transition-all ${
                      isActive('/admin') ? 'text-emerald-500' : 'text-gray-400 hover:text-emerald-500'
                    }`}
                  >
                    <User size={16} />
                  </Link>
                )}
                
                <div className="flex items-center gap-4 pl-8 border-l border-gray-100">
                  <div className="flex flex-col items-end">
                    <span className="text-sm font-black text-gray-900 tracking-tight">{user?.name}</span>
                    <span className="text-[9px] font-black text-emerald-500 uppercase tracking-[0.2em] mt-0.5">
                      {isAdmin ? 'ADMIN' : 'MEMBER'}
                    </span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="w-10 h-10 flex items-center justify-center text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-2xl transition-all border border-transparent hover:border-red-100"
                    title="Logout"
                  >
                    <LogOut size={18} />
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-4">
                <Link to="/login" className="text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-black no-underline px-4 py-2 transition-all">
                  Access
                </Link>
                <Link to="/register" className="bg-black text-white px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-widest shadow-xl hover:bg-gray-800 transition-all hover:scale-105 active:scale-95">
                  Join
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-gray-600 hover:text-black hover:bg-gray-100 rounded-lg focus:outline-none transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 px-4 py-4 shadow-lg absolute w-full">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-3 rounded-lg text-base font-medium no-underline ${
                  isActive(link.path) ? 'bg-gray-50 text-black' : 'text-gray-600'
                }`}
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            
            <div className="h-px bg-gray-100 my-2"></div>
            
            {isAuthenticated ? (
              <>
                <Link 
                  to="/dashboard" 
                  className={`px-4 py-3 rounded-lg text-base font-medium no-underline flex items-center gap-2 ${
                    isActive('/dashboard') ? 'bg-gray-50 text-black' : 'text-gray-600'
                  }`}
                  onClick={() => setMobileOpen(false)}
                >
                  <LayoutDashboard size={18} /> Dashboard
                </Link>
                
                {isAdmin && (
                  <Link 
                    to="/admin" 
                    className={`px-4 py-3 rounded-lg text-base font-medium no-underline flex items-center gap-2 ${
                      isActive('/admin') ? 'bg-emerald-50 text-emerald-700' : 'text-gray-600'
                    }`}
                    onClick={() => setMobileOpen(false)}
                  >
                    <User size={18} /> Admin Panel
                  </Link>
                )}
                
                <button 
                  onClick={handleLogout} 
                  className="px-4 py-3 rounded-lg text-base font-medium text-left text-red-600 flex items-center gap-2 hover:bg-red-50 focus:outline-none"
                >
                  <LogOut size={18} /> Logout
                </button>
              </>
            ) : (
              <div className="flex flex-col gap-3 mt-2">
                <Link to="/login" className="btn-secondary w-full no-underline rounded-full py-3" onClick={() => setMobileOpen(false)}>
                  Log in
                </Link>
                <Link to="/register" className="btn-primary w-full no-underline rounded-full py-3" onClick={() => setMobileOpen(false)}>
                  Sign up
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
