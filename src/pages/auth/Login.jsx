import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Store, Lock, Mail, Eye, EyeOff, ArrowRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';

export default function Login() {
  const { login } = useAuth();
  const { showToast } = useNotification();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      const res = login(email, password);
      setIsLoading(false);

      if (res.success) {
        showToast(`Welcome back, ${res.user.name}!`, 'success', 'Sign In Successful');

        const role = res.role;
        // Automatic redirection based on internally identified department role
        if (role === 'customer') {
          navigate('/customer');
        } else if (role === 'store_sales') {
          navigate('/staff/store');
        } else if (role === 'cashier') {
          navigate('/staff/cashier');
        } else if (role === 'parking_staff') {
          navigate('/staff/parking');
        } else if (role === 'foodcourt_staff') {
          navigate('/staff/foodcourt');
        } else if (role === 'cinema_staff') {
          navigate('/staff/cinema');
        } else if (role === 'event_staff') {
          navigate('/staff/event');
        } else if (role === 'inventory_staff') {
          navigate('/staff/inventory');
        } else if (role === 'housekeeping_staff') {
          navigate('/staff/housekeeping');
        } else if (role === 'maintenance_staff') {
          navigate('/staff/maintenance');
        } else if (role === 'security_staff') {
          navigate('/staff/security');
        } else if (role === 'support_staff') {
          navigate('/staff/support');
        } else if (role === 'manager' || role === 'admin') {
          navigate('/manager');
        } else if (role === 'ceo') {
          navigate('/ceo');
        } else {
          navigate('/customer');
        }
      } else {
        showToast('Invalid email or password.', 'error', 'Authentication Failed');
      }
    }, 400);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-10 bg-[#171717] text-[#F5F5F5]">
      <div className="w-full max-w-md space-y-5">
        {/* Header Branding */}
        <div className="text-center space-y-1.5">
          <Link to="/" className="inline-flex items-center gap-2 group">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-[#171717] to-[#2B2B2B] border border-[#C9A227]/40 flex items-center justify-center text-[#D4AF37] shadow-gold group-hover:scale-105 transition">
              <Store size={24} />
            </div>
          </Link>
          <h1 className="text-xl font-black text-[#F5F5F5]">
            Sign in to Smart Mall
          </h1>
          <p className="text-xs text-[#888888]">
            Enter your credentials to access your portal
          </p>
        </div>

        {/* Common Login Form - Luxury Charcoal & Gold Accent */}
        <div className="bg-[#242424] rounded-2xl border border-[#383838] p-6 sm:p-7 shadow-2xl">
          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label className="text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider block mb-1">
                Email Address
              </label>
              <div className="relative">
                <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#888888]" />
                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#1C1C1C] border border-[#383838] rounded-xl pl-10 pr-3.5 py-2 text-xs text-[#F5F5F5] placeholder-[#666666] outline-none focus:border-[#C9A227]/70 transition"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-[11px] font-bold text-[#F5F5F5] uppercase tracking-wider">
                  Password
                </label>
                <Link
                  to="/forgot-password"
                  className="text-[11px] font-semibold text-[#D4AF37] hover:underline"
                >
                  Forgot Password?
                </Link>
              </div>

              <div className="relative">
                <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#888888]" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-[#1C1C1C] border border-[#383838] rounded-xl pl-10 pr-10 py-2 text-xs text-[#F5F5F5] placeholder-[#666666] outline-none focus:border-[#C9A227]/70 transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#888888] hover:text-[#D4AF37]"
                >
                  {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between pt-0.5 text-xs">
              <label className="flex items-center gap-2 cursor-pointer text-[#B8B8B8]">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-3.5 h-3.5 rounded accent-[#C9A227]"
                />
                <span className="text-[11px]">Remember Me</span>
              </label>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-[#C9A227] to-[#D4AF37] hover:from-[#B38E1E] hover:to-[#C9A227] disabled:opacity-50 text-[#121212] font-black py-2.5 rounded-xl transition shadow-gold flex items-center justify-center gap-2 text-xs"
            >
              <span>{isLoading ? 'Signing In...' : 'Sign In'}</span>
              <ArrowRight size={14} />
            </button>
          </form>

          <div className="pt-4 mt-4 border-t border-[#333333] text-center text-xs text-[#888888]">
            Don't have an account?{' '}
            <Link to="/register" className="font-bold text-[#D4AF37] hover:underline">
              Sign Up
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
