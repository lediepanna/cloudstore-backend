import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ProductCard from '../components/ProductCard';
import { Search, Filter, Loader2 } from 'lucide-react';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get('/api/products');
        setProducts(response.data);
      } catch (err) {
        setError('Failed to load products. Please try again later.');
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const categories = ['all', ...Array.from(new Set(products.map((p: any) => p.category)))];

  const filteredProducts = products.filter((p: any) => {
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <Loader2 className="animate-spin text-blue-600 mb-4" size={40} />
        <p className="text-slate-500 font-medium">Fetching the best deals for you...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-20">
        <div className="bg-red-50 text-red-600 p-4 rounded-xl inline-block mb-4">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      {/* Sidebar - Looks like IntelliJ Project Creator side pane */}
      <aside className="w-full lg:w-60 flex-shrink-0">
        <div className="bg-[#2b2d30] border border-[#393b40] rounded shadow-sm sticky top-16 overflow-hidden">
          <div className="p-4">
            <h3 className="text-[10px] font-bold text-[#6c707e] uppercase tracking-wider mb-4 px-1">
              General Settings
            </h3>
            <ul className="space-y-0.5">
              {categories.map((category: string) => (
                <li key={category}>
                  <button
                    onClick={() => setSelectedCategory(category)}
                    className={`w-full text-left px-3 py-1.5 rounded text-[13px] font-medium transition-colors ${
                      selectedCategory === category
                        ? 'bg-[#3574f0] text-white'
                        : 'text-[#dfe1e5] hover:bg-[#393b40]'
                    }`}
                  >
                    {category === 'all' ? 'Universal Catalog' : category}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-4 border-t border-[#393b40]">
            <h3 className="text-[10px] font-bold text-[#6c707e] uppercase tracking-wider mb-4 px-1">
              Backend Logs
            </h3>
            <div className="bg-[#1e1f22] rounded p-3 font-mono text-[10px] space-y-1.5 h-36 overflow-hidden relative border border-[#393b40]">
              <div className="text-emerald-500 animate-pulse">[INFO] Fetching catalog...</div>
              <div className="text-[#6c707e]">[DEBUG] Request to node-04</div>
              <div className="text-emerald-500">[INFO] services active: 4</div>
              <div className="text-[#3574f0]">[JVM] Heap usage normal</div>
              <div className="text-amber-500">[WARN] Cache MISS for products</div>
              <div className="text-[#6c707e] opacity-30 absolute bottom-1">Listening for events...</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-grow">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-xl font-bold text-[#dfe1e5]">Project Structure: <span className="text-[#3574f0]">Catalog</span></h1>
            <p className="text-[12px] text-[#6c707e]">Managing active objects across CloudStore cluster</p>
          </div>
          <div className="flex gap-2">
            <div className="px-2 py-0.5 bg-[#2b2d30] border border-[#393b40] rounded text-[10px] text-[#dfe1e5] font-mono">
              v2.5.1
            </div>
          </div>
        </div>

        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6c707e]" size={14} />
          <input
            type="text"
            placeholder="Search artifacts..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-1.5 bg-[#1e1f22] border border-[#43454a] rounded text-[13px] text-[#dfe1e5] focus:outline-none focus:border-[#3574f0] placeholder-[#6c707e]"
          />
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {filteredProducts.map((product: any) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-24 bg-[#2b2d30] border border-[#393b40] rounded">
            <p className="text-[#6c707e] text-sm italic">No entries match criteria: "{searchQuery}"</p>
          </div>
        )}
      </div>
    </div>
  );
}
