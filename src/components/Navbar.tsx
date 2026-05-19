import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, signOut } from 'firebase/auth';
import { auth } from '../lib/firebase';
import { useCart } from '../context/CartContext';
import { ShoppingCart, User as UserIcon, LogOut, Package, ShoppingBag } from 'lucide-react';
import { motion } from 'motion/react';

interface NavbarProps {
  user: User | null;
}

export default function Navbar({ user }: NavbarProps) {
  const { cartCount } = useCart();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut(auth);
    navigate('/');
  };

  return (
    <nav className="bg-[#2b2d30] text-[#dfe1e5] border-b border-[#393b40] sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between h-10 items-center">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2 transition-opacity hover:opacity-80">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#3574f0" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17.5 19a3.5 3.5 0 0 0 0-7h-1.5V9a6 6 0 1 0-12 0v9" />
                <path d="M12 19h10" />
              </svg>
              <span className="text-sm font-bold tracking-tight">CloudStore</span>
            </Link>
            <div className="hidden md:flex ml-8 space-x-6">
              <Link to="/" className="text-[12px] font-medium text-[#dfe1e5] hover:bg-[#393b40] px-2 py-0.5 rounded transition-colors">Catalog</Link>
              {user && <Link to="/orders" className="text-[12px] font-medium text-[#dfe1e5] hover:bg-[#393b40] px-2 py-0.5 rounded transition-colors">Orders</Link>}
              <span className="text-[12px] font-medium text-[#6c707e] cursor-not-allowed px-2 py-0.5">Inventory</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Link to="/cart" className="relative p-1.5 text-[#dfe1e5] hover:bg-[#393b40] rounded transition-colors">
              <ShoppingCart size={16} />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-[#3574f0] text-white text-[9px] font-bold px-1 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>

            {user ? (
              <div className="flex items-center gap-4">
                <div className="h-6 w-6 rounded bg-[#393b40] border border-[#43454a] flex items-center justify-center text-[#dfe1e5]">
                  <UserIcon size={14} />
                </div>
                <button
                  onClick={handleLogout}
                  className="text-[12px] font-medium text-[#6c707e] hover:text-[#dfe1e5] transition-colors"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-4">
                <Link to="/login" className="text-[12px] font-medium text-[#dfe1e5] hover:text-white transition-colors">
                  Login
                </Link>
                <Link
                  to="/register"
                  className="bg-[#3574f0] text-white px-3 py-1 rounded text-[12px] font-bold hover:bg-[#4c84f2] transition-colors"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
