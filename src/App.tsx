import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth } from './lib/firebase';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Register from './pages/Register';
import Orders from './pages/Orders';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-50">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-[#1e1f22] text-[#dfe1e5] font-sans selection:bg-[#214283]">
        <Navbar user={user} />
        <main className="flex-grow max-w-7xl w-full mx-auto px-4 py-6">
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <Home />
                </motion.div>
              } />
              <Route path="/product/:id" element={
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <ProductDetail />
                </motion.div>
              } />
              <Route path="/cart" element={
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                  <Cart />
                </motion.div>
              } />
              <Route path="/login" element={!user ? <Login /> : <Navigate to="/" />} />
              <Route path="/register" element={!user ? <Register /> : <Navigate to="/" />} />
              <Route path="/orders" element={user ? <Orders /> : <Navigate to="/login" />} />
            </Routes>
          </AnimatePresence>
        </main>
        
        <footer className="h-8 bg-[#2b2d30] border-t border-[#393b40] flex items-center justify-between px-4 text-[10px] text-[#6c707e] font-mono uppercase tracking-tight">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-1.5">
              <span className="text-[#dfe1e5]">Project:</span>
              <span className="text-[#3574f0] font-bold">CloudStore-Artifact</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span>Branch:</span>
              <span className="text-[#dfe1e5]">main</span>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-1.5">
              <span>Stack:</span>
              <span className="text-[#dfe1e5]">Spring / React</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.3)]"></span>
              <span className="text-emerald-500 font-bold">Microservice UP</span>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}
