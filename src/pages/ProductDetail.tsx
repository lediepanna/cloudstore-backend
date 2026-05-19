import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { ShoppingCart, Star, ArrowLeft, Loader2, ShieldCheck, Truck, RefreshCw } from 'lucide-react';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get(`/api/products/${id}`);
        setProduct(response.data);
      } catch (err) {
        setError('Failed to load product details.');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <Loader2 className="animate-spin text-blue-600 mb-4" size={40} />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="text-center py-20">
        <div className="bg-red-50 text-red-600 p-4 rounded-xl inline-block mb-4">
          {error || 'Product not found'}
        </div>
        <br />
        <Link to="/" className="text-blue-600 hover:underline font-medium">Back to products</Link>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-0 lg:gap-12">
        <div className="bg-slate-50 p-8 lg:p-12 flex items-center justify-center relative">
          <Link to="/" className="absolute top-6 left-6 p-2 bg-white rounded-xl shadow-sm text-slate-600 hover:text-blue-600 transition-all border border-slate-100">
            <ArrowLeft size={20} />
          </Link>
          <img
            src={product.image}
            alt={product.title}
            className="max-w-full max-h-[400px] object-contain drop-shadow-2xl"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="p-8 lg:p-12 flex flex-col">
          <div className="mb-6">
            <span className="text-xs font-bold text-blue-600 uppercase tracking-[0.2em] bg-blue-50 px-2 py-1 rounded mb-4 inline-block">
              {product.category}
            </span>
            <h1 className="text-3xl font-bold text-slate-900 leading-tight mb-4">
              {product.title}
            </h1>
            <div className="flex items-center gap-4">
              <div className="flex items-center text-amber-500 font-bold">
                <Star size={18} className="fill-current mr-1.5" />
                {product.rating.rate}
                <span className="text-slate-400 font-normal ml-2">({product.rating.count} reviews)</span>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <p className="text-3xl font-extrabold text-slate-900">${product.price.toFixed(2)}</p>
          </div>

          <div className="mb-8">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3">Description</h3>
            <p className="text-slate-600 leading-relaxed">
              {product.description}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-100">
              <Truck size={20} className="text-blue-600" />
              <div className="text-[11px]">
                <p className="font-bold text-slate-900">Free Delivery</p>
                <p className="text-slate-500">Orders over $50</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-100">
              <RefreshCw size={20} className="text-blue-600" />
              <div className="text-[11px]">
                <p className="font-bold text-slate-900">30-Day Returns</p>
                <p className="text-slate-500">Easy exchange</p>
              </div>
            </div>
          </div>

          <button
            onClick={() => addToCart(product)}
            className="w-full flex items-center justify-center gap-3 py-4 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-xl shadow-blue-600/20 active:scale-[0.98]"
          >
            <ShoppingCart size={20} />
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
