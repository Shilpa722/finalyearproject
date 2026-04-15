// ===== Navbar Component =====
// Main navigation bar with links, auth status, and mobile menu

import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Car, Menu, X, User, LogOut, LayoutDashboard } from 'lucide-react';

const Navbar = () => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
    setMobileOpen(false);
  };

  const isActive = (path) => location.pathname === path;

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/cars', label: 'Cars' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b"
      style={{
        background: 'rgba(15, 23, 42, 0.85)',
        backdropFilter: 'blur(16px)',
        borderColor: 'var(--dark-border)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 no-underline" onClick={() => setMobileOpen(false)}>
            <div className="w-9 h-9 rounded-lg flex items-center justify-center"
              style={{ background: 'var(--gradient-primary)' }}>
              <Car size={20} color="white" />
            </div>
            <span className="text-xl font-bold gradient-text">NextGen</span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 no-underline"
                style={{
                  color: isActive(link.path) ? 'var(--primary-light)' : 'var(--text-secondary)',
                  background: isActive(link.path) ? 'rgba(99, 102, 241, 0.1)' : 'transparent',
                }}
              >
                {link.label}
              </Link>
            ))}

            {isAuthenticated ? (
              <>
                <Link
                  to="/dashboard"
                  className="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 no-underline flex items-center gap-1"
                  style={{
                    color: isActive('/dashboard') ? 'var(--primary-light)' : 'var(--text-secondary)',
                    background: isActive('/dashboard') ? 'rgba(99, 102, 241, 0.1)' : 'transparent',
                  }}
                >
                  <LayoutDashboard size={16} /> Dashboard
                </Link>
                {isAdmin && (
                  <Link
                    to="/admin"
                    className="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 no-underline flex items-center gap-1"
                    style={{
                      color: isActive('/admin') ? 'var(--accent)' : 'var(--text-secondary)',
                      background: isActive('/admin') ? 'rgba(6, 182, 212, 0.1)' : 'transparent',
                    }}
                  >
                    <User size={16} /> Admin
                  </Link>
                )}
                <div className="flex items-center gap-2 ml-4 pl-4" style={{ borderLeft: '1px solid var(--dark-border)' }}>
                  <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>{user?.name}</span>
                  <button
                    onClick={handleLogout}
                    className="p-2 rounded-lg transition-all duration-200"
                    style={{ color: 'var(--danger)', background: 'transparent', border: 'none', cursor: 'pointer' }}
                    title="Logout"
                  >
                    <LogOut size={18} />
                  </button>
                </div>
              </>
            ) : (
              <div className="flex items-center gap-2 ml-4">
                <Link to="/login" className="btn-secondary" style={{ padding: '8px 20px', fontSize: '0.85rem', textDecoration: 'none' }}>
                  Login
                </Link>
                <Link to="/register" className="btn-primary" style={{ padding: '8px 20px', fontSize: '0.85rem', textDecoration: 'none' }}>
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg"
            style={{ background: 'transparent', border: 'none', color: 'var(--text-primary)', cursor: 'pointer' }}
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden px-4 pb-4" style={{ background: 'var(--dark-card)', borderTop: '1px solid var(--dark-border)' }}>
          <div className="flex flex-col gap-1 pt-3">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="px-4 py-3 rounded-lg text-sm font-medium no-underline"
                style={{ color: 'var(--text-secondary)' }}
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            {isAuthenticated ? (
              <>
                <Link to="/dashboard" className="px-4 py-3 rounded-lg text-sm font-medium no-underline" style={{ color: 'var(--text-secondary)' }} onClick={() => setMobileOpen(false)}>
                  Dashboard
                </Link>
                {isAdmin && (
                  <Link to="/admin" className="px-4 py-3 rounded-lg text-sm font-medium no-underline" style={{ color: 'var(--accent)' }} onClick={() => setMobileOpen(false)}>
                    Admin Panel
                  </Link>
                )}
                <button onClick={handleLogout} className="px-4 py-3 rounded-lg text-sm font-medium text-left" style={{ color: 'var(--danger)', background: 'transparent', border: 'none', cursor: 'pointer' }}>
                  Logout
                </button>
              </>
            ) : (
              <div className="flex gap-2 pt-2">
                <Link to="/login" className="btn-secondary flex-1 text-center no-underline" style={{ padding: '10px', fontSize: '0.85rem' }} onClick={() => setMobileOpen(false)}>Login</Link>
                <Link to="/register" className="btn-primary flex-1 text-center no-underline" style={{ padding: '10px', fontSize: '0.85rem' }} onClick={() => setMobileOpen(false)}>Sign Up</Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
