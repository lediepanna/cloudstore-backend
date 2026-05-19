import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { motion } from 'motion/react';

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <motion.div
      whileHover={{ y: -2 }}
      className="bg-[#2b2d30] border border-[#393b40] rounded shadow-sm overflow-hidden group flex flex-col h-full hover:border-[#3574f0] transition-all duration-200"
    >
      <Link to={`/product/${product.id}`} className="block relative aspect-video overflow-hidden bg-white/5 p-4">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-contain mix-blend-lighten opacity-80 group-hover:opacity-100 transition-opacity"
          referrerPolicy="no-referrer"
        />
      </Link>

      <div className="p-4 flex flex-col flex-grow">
        <div className="mb-1">
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#3574f0]">
            {product.category}
          </span>
        </div>
        
        <Link to={`/product/${product.id}`} className="block mb-2">
          <h3 className="text-[14px] font-medium text-[#dfe1e5] line-clamp-2 hover:text-[#3574f0] transition-colors leading-snug">
            {product.title}
          </h3>
        </Link>

        <div className="mt-auto pt-3 flex items-center justify-between border-t border-[#393b40]">
          <span className="text-[15px] font-bold text-[#dfe1e5] font-mono">${product.price.toFixed(2)}</span>
          <button
            onClick={() => addToCart(product)}
            className="px-3 py-1 bg-[#323438] border border-[#43454a] text-[#dfe1e5] text-[11px] font-bold rounded hover:bg-[#393b40] hover:border-[#3574f0] transition-all"
          >
            Add
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
