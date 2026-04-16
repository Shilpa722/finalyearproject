import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, Eye, EyeOff, KeyRound } from 'lucide-react';
import { toast } from 'react-toastify';
import axios from 'axios';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      return toast.error('Please fill in all fields');
    }

    setLoading(true);
    try {
      const res = await axios.post('/api/auth/login', { email, password });
      login(res.data.data);
      toast.success(`Welcome back, ${res.data.data.name}!`);
      navigate(res.data.data.role === 'admin' ? '/admin' : '/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-black rounded-[1.5rem] flex items-center justify-center mx-auto mb-6 shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
            <KeyRound size={28} color="white" />
          </div>
          <h1 className="text-4xl font-black text-gray-900 tracking-tighter uppercase italic">Welcome</h1>
          <p className="mt-3 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Access your NextZen account</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div>
            <label className="input-label">Email Address</label>
            <div className="relative">
              <Mail size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300" />
              <input
                type="email"
                className="auth-input pl-14"
                placeholder="name@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="input-label mb-0">Password</label>
              <a href="#" className="text-[10px] font-black uppercase tracking-widest text-emerald-500 hover:text-emerald-600 transition-colors">Forgot?</a>
            </div>
            <div className="relative">
              <Lock size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300" />
              <input
                type={showPassword ? 'text' : 'password'}
                className="auth-input pl-14 pr-14"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-300 hover:text-black transition-colors focus:outline-none"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <div className="flex items-center gap-3 group cursor-pointer" onClick={() => {}}>
            <input id="remember-me" type="checkbox" className="hidden" />
            <div className="w-5 h-5 border-2 border-gray-200 rounded-md flex items-center justify-center transition-all group-hover:border-black">
              <div className="w-2.5 h-2.5 bg-black rounded-sm opacity-0 group-hover:opacity-20 transition-opacity"></div>
            </div>
            <label htmlFor="remember-me" className="text-[10px] font-black uppercase tracking-widest text-gray-400 cursor-pointer">Remember Device</label>
          </div>

          <button
            type="submit"
            className="btn-auth flex items-center justify-center gap-3"
            disabled={loading}
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <>Sign In <ChevronRight size={18} /></>
            )}
          </button>
        </form>

        <div className="mt-12 pt-8 border-t border-gray-50 text-center">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">
            New to NextZen?{' '}
            <Link to="/register" className="text-black hover:text-emerald-500 transition-colors">
              Secure Account
            </Link>
          </p>
        </div>

        {/* Demo Credentials - Subtle */}
        <div className="mt-8 flex flex-col items-center gap-2 opacity-30 hover:opacity-100 transition-opacity duration-500">
           <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">Dev Sandbox</span>
           <div className="flex gap-4">
             <span className="text-[9px] font-bold text-gray-500">Admin: admin@nextgen.com</span>
             <span className="text-[9px] font-bold text-gray-500">User: rahul@test.com</span>
           </div>
        </div>
      </div>
    </div>
  );
  );
};

export default Login;
