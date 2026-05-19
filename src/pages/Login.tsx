import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { signInWithEmailAndPassword, signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { auth } from '../lib/firebase';
import { Mail, Lock, LogIn, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate('/');
    } catch (err: any) {
      setError(err.message || 'Failed to login');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
      navigate('/');
    } catch (err: any) {
      setError(err.message || 'Google login failed');
    }
  };

  return (
    <div className="max-w-md mx-auto py-12">
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-[#2b2d30] p-8 rounded border border-[#393b40] shadow-xl"
      >
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-[#dfe1e5] mb-2">CloudStore | Login</h1>
          <p className="text-[13px] text-[#6c707e]">Authenticating with Auth-Service</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-[#402727] text-[#ffb4b4] rounded border border-[#5d3333] flex items-center gap-3 text-xs font-medium">
            <AlertCircle size={14} />
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-[11px] font-bold text-[#6c707e] uppercase tracking-wide mb-2 px-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6c707e]" size={14} />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-[#1e1f22] border border-[#43454a] rounded text-[13px] text-[#dfe1e5] focus:outline-none focus:border-[#3574f0] transition-all"
                placeholder="developer@cloudstore.io"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-[#6c707e] uppercase tracking-wide mb-2 px-1">Credential</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6c707e]" size={14} />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-[#1e1f22] border border-[#43454a] rounded text-[13px] text-[#dfe1e5] focus:outline-none focus:border-[#3574f0] transition-all"
                placeholder="••••••••"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 py-2.5 bg-[#3574f0] text-white rounded font-bold text-[13px] hover:bg-[#4c84f2] transition-all disabled:opacity-50"
          >
            {loading ? <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-white"></div> : <LogIn size={16} />}
            Sign In
          </button>
        </form>

        <div className="mt-8 text-center text-[#6c707e] text-[12px]">
          New developer?{' '}
          <Link to="/register" className="text-[#3574f0] font-bold hover:underline">Register Account</Link>
        </div>
      </motion.div>
    </div>
  );
}
