import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { auth, db } from '../lib/firebase';
import { doc, setDoc } from 'firebase/firestore';
import { UserPlus, Mail, Lock, User as UserIcon, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(userCredential.user, { displayName: name });
      
      // Create user document in Firestore
      await setDoc(doc(db, 'users', userCredential.user.uid), {
        uid: userCredential.user.uid,
        email,
        displayName: name,
        createdAt: new Date().toISOString()
      });

      navigate('/');
    } catch (err: any) {
      setError(err.message || 'Failed to register');
    } finally {
      setLoading(false);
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
          <h1 className="text-2xl font-bold text-[#dfe1e5] mb-2">CloudStore | Join</h1>
          <p className="text-[13px] text-[#6c707e]">Initial configuration for new instance</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-[#402727] text-[#ffb4b4] rounded border border-[#5d3333] flex items-center gap-3 text-xs font-medium">
            <AlertCircle size={14} />
            {error}
          </div>
        )}

        <form onSubmit={handleRegister} className="space-y-4">
          <div>
            <label className="block text-[11px] font-bold text-[#6c707e] uppercase tracking-wide mb-2 px-1">Full Name</label>
            <div className="relative">
              <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6c707e]" size={14} />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-[#1e1f22] border border-[#43454a] rounded text-[13px] text-[#dfe1e5] focus:outline-none focus:border-[#3574f0] transition-all"
                placeholder="John Doe"
                required
              />
            </div>
          </div>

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
            <label className="block text-[11px] font-bold text-[#6c707e] uppercase tracking-wide mb-2 px-1">Password</label>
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
            {loading ? <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-white"></div> : <UserPlus size={16} />}
            Finalize Creation
          </button>
        </form>

        <p className="mt-8 text-center text-[#6c707e] text-[12px]">
          Instance already exists?{' '}
          <Link to="/login" className="text-[#3574f0] font-bold hover:underline">Sign In here</Link>
        </p>
      </motion.div>
    </div>
  );
}
