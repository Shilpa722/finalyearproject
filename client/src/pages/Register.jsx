import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Lock, Phone, Eye, EyeOff, UserPlus } from 'lucide-react';
import { toast } from 'react-toastify';
import axios from 'axios';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      return toast.error('Passwords do not match');
    }

    setLoading(true);
    try {
      const res = await axios.post('/api/auth/register', {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
      });

      login(res.data.data);
      toast.success('Registration successful! Welcome to NextGen.');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-black rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-2xl scale-110 -rotate-3 hover:rotate-0 transition-transform duration-500">
            <UserPlus size={28} color="white" />
          </div>
          <h1 className="text-4xl font-black text-gray-900 tracking-tighter uppercase italic">Register</h1>
          <p className="mt-3 text-[10px] font-black uppercase tracking-[0.3em] text-emerald-500">Join the NextZen Elite</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="input-label">Full Identity</label>
              <div className="relative">
                <User size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300" />
                <input
                  type="text"
                  name="name"
                  className="auth-input pl-14"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div>
              <label className="input-label">Contact Link</label>
              <div className="relative">
                <Phone size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300" />
                <input
                  type="tel"
                  name="phone"
                  className="auth-input pl-14"
                  placeholder="9876543210"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  maxLength={10}
                />
              </div>
            </div>
          </div>

          <div>
            <label className="input-label">Digital Address (Email)</label>
            <div className="relative">
              <Mail size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300" />
              <input
                type="email"
                name="email"
                className="auth-input pl-14"
                placeholder="identity@nextzen.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="input-label">Access Key</label>
              <div className="relative">
                <Lock size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  className="auth-input pl-14 pr-12"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  minLength={6}
                />
                <button
                  type="button"
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-300 hover:text-black transition-colors"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div>
              <label className="input-label">Verify Key</label>
              <div className="relative">
                <Lock size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="confirmPassword"
                  className="auth-input pl-14"
                  placeholder="••••••••"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3 py-2">
            <input id="terms" type="checkbox" required className="mt-1 h-4 w-4 accent-black" />
            <label htmlFor="terms" className="text-[9px] font-bold text-gray-400 uppercase tracking-widest leading-relaxed">
              Accepting <a href="#" className="text-black hover:text-emerald-500">Terms of Service</a> & <a href="#" className="text-black hover:text-emerald-500">Privacy Protocols</a>.
            </label>
          </div>

          <button
            type="submit"
            className="btn-auth group flex items-center justify-center gap-3"
            disabled={loading}
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <>Establish Connection <ChevronRight size={18} className="transition-transform group-hover:translate-x-1" /></>
            )}
          </button>
        </form>

        <div className="mt-10 pt-8 border-t border-gray-50 text-center">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">
            Already authenticated?{' '}
            <Link to="/login" className="text-black hover:text-emerald-500 transition-colors">
              Enter Platform
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
