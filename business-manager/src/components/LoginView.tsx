import React, { useState } from 'react';
import { Lock, User, Eye, EyeOff, ShieldCheck, AlertCircle, ArrowRight, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const LoginView: React.FC = () => {
  const { login } = useAuth();

  const [managerId, setManagerId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    setTimeout(() => {
      const res = login(managerId, password, rememberMe);
      if (!res.success) {
        setError(res.error || 'Authentication failed. Please verify credentials.');
        setIsLoading(false);
      }
    }, 250);
  };

  const fillDemoCredentials = (id: string = 'manager', pass: string = 'naivedhyam@2026') => {
    setManagerId(id);
    setPassword(pass);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#240202] via-[#350505] to-[#1a0101] flex flex-col items-center justify-center p-4 sm:p-6 text-[#54221A] relative overflow-hidden select-none">
      
      {/* Decorative Warm Golden Glows in background */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#D9A441]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-[#F2C45E]/10 rounded-full blur-3xl pointer-events-none" />

      {/* Main Login Card */}
      <div className="relative w-full max-w-md bg-[#FFFDF9] rounded-3xl shadow-2xl border-2 border-[#D9A441]/50 overflow-hidden z-10 animate-slideUp">
        
        {/* Card Header with Brand Aesthetics */}
        <div className="bg-gradient-to-b from-[#350505] to-[#4B0808] text-[#FFF7E8] p-6 text-center border-b border-[#D9A441]/40 relative">
          
          {/* Subtle patterned overlay */}
          <div className="absolute inset-0 bg-[radial-gradient(#F2C45E_1px,transparent_1px)] bg-[size:16px_16px] opacity-15 pointer-events-none" />

          {/* Logo */}
          <div className="relative inline-block mb-3">
            <div className="w-20 h-20 mx-auto rounded-full p-1 bg-[#240202] border-2 border-[#D9A441] shadow-lg flex items-center justify-center">
              <img
                src="/assets/logo1.png"
                alt="Naivedhyam Official Logo"
                className="w-16 h-16 object-contain drop-shadow"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/assets/logo.png';
                }}
              />
            </div>
          </div>

          <h1 className="font-serif font-black text-2xl sm:text-3xl text-[#F2C45E] tracking-wide">
            Naivedhyam
          </h1>
          <p className="text-xs uppercase tracking-widest text-[#FFF7E8]/80 font-bold mt-1">
            Operations Hub & Business Manager
          </p>
          <div className="mt-2 inline-flex items-center space-x-1.5 px-3 py-0.5 rounded-full bg-[#240202]/70 border border-[#D9A441]/40 text-[11px] text-[#F2C45E]">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Secure Manager Portal</span>
          </div>
        </div>

        {/* Card Body */}
        <div className="p-6 sm:p-8 space-y-5">
          
          {/* Error Message Banner */}
          {error && (
            <div className="bg-red-50 border border-red-300 text-red-800 p-3 rounded-xl text-xs flex items-start space-x-2 animate-fadeIn">
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Manager ID Input */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-[#350505] uppercase tracking-wider">
                Manager ID <span className="text-red-600">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <User className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  required
                  autoFocus
                  value={managerId}
                  onChange={(e) => {
                    setManagerId(e.target.value);
                    setError(null);
                  }}
                  placeholder="e.g. manager or admin"
                  className="w-full pl-10 pr-3.5 py-3 rounded-xl border border-[#D9A441]/50 bg-white text-sm outline-none focus:border-[#4B0808] focus:ring-2 focus:ring-[#D9A441]/30 transition-all font-medium"
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-bold text-[#350505] uppercase tracking-wider">
                  Password <span className="text-red-600">*</span>
                </label>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError(null);
                  }}
                  placeholder="••••••••••••"
                  className="w-full pl-10 pr-10 py-3 rounded-xl border border-[#D9A441]/50 bg-white text-sm outline-none focus:border-[#4B0808] focus:ring-2 focus:ring-[#D9A441]/30 transition-all font-medium"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-[#4B0808] cursor-pointer"
                  tabIndex={-1}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Remember Me Checkbox */}
            <div className="flex items-center justify-between text-xs pt-1">
              <label className="flex items-center space-x-2 text-[#54221A] cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded border-[#D9A441] text-[#4B0808] focus:ring-[#D9A441] accent-[#4B0808]"
                />
                <span className="font-medium">Remember me on this browser</span>
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#4B0808] hover:bg-[#641010] text-[#FFF7E8] py-3.5 px-4 rounded-xl font-bold text-sm sm:text-base flex items-center justify-center space-x-2 shadow-lg transition-all border border-[#D9A441]/50 cursor-pointer active:scale-98 disabled:opacity-60"
            >
              <span>{isLoading ? 'Verifying...' : 'Sign In to Dashboard'}</span>
              <ArrowRight className="w-4 h-4 text-[#F2C45E]" />
            </button>
          </form>

          {/* Quick Demo Credentials Helper */}
          <div className="pt-3 border-t border-[#D9A441]/30 bg-[#FFF7E8] p-3 rounded-xl space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-[#4B0808] flex items-center space-x-1">
                <Sparkles className="w-3.5 h-3.5 text-[#D9A441]" />
                <span>Demo Manager Login:</span>
              </span>
              <button
                type="button"
                onClick={() => fillDemoCredentials('manager', 'naivedhyam@2026')}
                className="text-[11px] font-bold text-[#4B0808] hover:underline cursor-pointer bg-[#D9A441]/30 px-2 py-0.5 rounded"
              >
                Auto-fill
              </button>
            </div>
            <div className="text-[11px] text-[#54221A]/80 font-mono space-y-0.5">
              <div>
                ID: <span className="font-bold text-[#350505]">manager</span> (or <span className="font-bold text-[#350505]">admin</span>)
              </div>
              <div>
                Pass: <span className="font-bold text-[#350505]">naivedhyam@2026</span> (or <span className="font-bold text-[#350505]">admin</span>)
              </div>
            </div>
          </div>

        </div>

        {/* Card Footer */}
        <div className="bg-[#FFF7E8] px-6 py-3 border-t border-[#D9A441]/30 text-center text-[10px] text-slate-500">
          Authorized personnel only • Thiruvidaimaruthur Cloud Kitchen
        </div>

      </div>

      {/* Outer Copyright */}
      <p className="mt-4 text-xs text-[#FFF7E8]/60 text-center">
        © {new Date().getFullYear()} Naivedhyam Sweets & Savouries. All rights reserved.
      </p>

    </div>
  );
};

