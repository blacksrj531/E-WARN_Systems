import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PRODUCTS } from '../data/products';
import { Filter, ShoppingBag, ArrowUpDown, ExternalLink } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const AllProductsPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const initialSearch = searchParams.get('search') || '';
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState('All');
  
  // Dynamically load products from local storage so Admin edits appear immediately
  const [liveProducts] = useState(() => {
    return JSON.parse(localStorage.getItem('ewarn_products')) || PRODUCTS;
  });

  const parsePrice = (priceStr) => parseInt((priceStr || '').replace(/[^\d]/g, '') || '0', 10);
  const allPrices = liveProducts.map(p => parsePrice(p.price)).filter(n => !isNaN(n));
  const minProductPrice = allPrices.length ? Math.min(...allPrices) : 0;
  const maxProductPrice = allPrices.length ? Math.max(...allPrices) : 25000;

  const [sortBy, setSortBy] = useState('default');
  const [maxPrice, setMaxPrice] = useState(maxProductPrice);

  const categories = ['All', ...new Set(liveProducts.map(p => p.category))];

  const filtered = liveProducts
    .filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
      const matchesPrice = parsePrice(p.price) <= maxPrice;
      return matchesSearch && matchesCat && matchesPrice;
    })
    .sort((a, b) => {
      if (sortBy === 'low-to-high') return parsePrice(a.price) - parsePrice(b.price);
      if (sortBy === 'high-to-low') return parsePrice(b.price) - parsePrice(a.price);
      return 0;
    });

  return (
    <div className="pt-24 md:pt-28 min-h-screen bg-slate-50 flex flex-col md:flex-row max-w-[1400px] mx-auto px-4 md:px-8 gap-8 pb-20">
      
      {/* Sidebar Sort & Filters (Amazon/Flipkart Style) */}
      <aside className="w-full md:w-64 shrink-0 mt-2">
        <div className="sticky top-28 flex flex-col gap-6">
          {/* Sort Card */}
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
            <div className="flex items-center gap-2 font-bold text-slate-900 mb-6 pb-4 border-b border-gray-100">
              <ArrowUpDown className="w-5 h-5" /> Sort
            </div>

            <div className="mb-6">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 block">Sort Order</label>
              <div className="flex flex-col gap-3">
                {[
                  { id: 'default', label: 'Featured' },
                  { id: 'low-to-high', label: 'Price: Low to High' },
                  { id: 'high-to-low', label: 'Price: High to Low' },
                ].map(option => (
                  <label key={option.id} className="flex items-center gap-3 cursor-pointer group">
                    <input
                      type="radio"
                      name="sortBy"
                      checked={sortBy === option.id}
                      onChange={() => setSortBy(option.id)}
                      className="w-4 h-4 text-cyan-600 focus:ring-cyan-500 border-gray-300"
                    />
                    <span className={`text-sm transition-colors ${sortBy === option.id ? 'font-bold text-slate-900' : 'text-gray-600 group-hover:text-cyan-600'}`}>
                      {option.label}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100">
              <div className="flex items-center justify-between mb-3">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Max Price</label>
                {maxPrice < maxProductPrice && (
                  <button
                    type="button"
                    onClick={() => setMaxPrice(maxProductPrice)}
                    className="text-xs font-bold text-cyan-600 hover:text-cyan-700"
                  >
                    Reset
                  </button>
                )}
              </div>
              <div className="text-sm font-black text-slate-900 mb-2">
                Up to ₹{maxPrice.toLocaleString('en-IN')}
              </div>
              <input
                type="range"
                min={minProductPrice}
                max={maxProductPrice}
                step={50}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-cyan-600"
              />
              <div className="flex justify-between text-[11px] font-medium text-gray-400 mt-1.5">
                <span>₹{minProductPrice.toLocaleString('en-IN')}</span>
                <span>₹{maxProductPrice.toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>

          {/* Filters Card */}
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
            <div className="flex items-center gap-2 font-bold text-slate-900 mb-6 pb-4 border-b border-gray-100">
              <Filter className="w-5 h-5" /> Filters
            </div>
            
            <div className="mb-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 block">Categories</label>
              <div className="flex flex-col gap-3">
                {categories.map(cat => (
                  <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                    <input 
                      type="radio" 
                      name="category" 
                      checked={selectedCategory === cat} 
                      onChange={() => setSelectedCategory(cat)}
                      className="w-4 h-4 text-cyan-600 focus:ring-cyan-500 border-gray-300" 
                    />
                    <span className={`text-sm transition-colors ${selectedCategory === cat ? 'font-bold text-slate-900' : 'text-gray-600 group-hover:text-cyan-600'}`}>
                      {cat}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Also Available On Card */}
          <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
            <div className="flex items-center gap-2 font-bold text-slate-900 mb-5 pb-4 border-b border-gray-100">
              <ExternalLink className="w-5 h-5" /> Also Available On
            </div>

            <div className="flex flex-col gap-3">
              {/* Amazon */}
              <a
                href="https://www.amazon.in/s?k=EWARN+IoT+Kit"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 rounded-xl border border-gray-100 bg-slate-50/70 hover:bg-amber-50/60 hover:border-amber-300 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-slate-900 flex items-center justify-center shrink-0 shadow-sm">
                    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none">
                      <text x="5" y="15" fill="#FFFFFF" fontSize="14" fontWeight="900" fontFamily="Arial, sans-serif">a</text>
                      <path d="M4 18.5c4.5 2.5 11.5 2.5 15.5-.5" stroke="#FF9900" strokeWidth="2" strokeLinecap="round" />
                      <path d="M18.2 16.8l1.6 1-.4 1.8" stroke="#FF9900" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-900 group-hover:text-amber-700 transition-colors">Amazon</div>
                    <div className="text-[11px] text-gray-500">Official Storefront</div>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-amber-600 transition-colors" />
              </a>

              {/* Flipkart */}
              <a
                href="https://www.flipkart.com/search?q=EWARN+IoT+Kit"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 rounded-xl border border-gray-100 bg-slate-50/70 hover:bg-blue-50/60 hover:border-blue-300 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#2874F0] flex items-center justify-center shrink-0 shadow-sm">
                    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none">
                      <path d="M6 7h12l-1 12H7L6 7z" fill="#FFE500" />
                      <path d="M9 7V5.5a3 3 0 0 1 6 0V7" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
                      <text x="9.5" y="16" fill="#2874F0" fontSize="9" fontWeight="900" fontStyle="italic" fontFamily="Arial, sans-serif">f</text>
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-900 group-hover:text-blue-700 transition-colors">Flipkart</div>
                    <div className="text-[11px] text-gray-500">Assured Delivery</div>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-blue-600 transition-colors" />
              </a>

              {/* GeM Portal */}
              <a
                href="https://gem.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 rounded-xl border border-gray-100 bg-slate-50/70 hover:bg-emerald-50/60 hover:border-emerald-300 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-emerald-600 flex items-center justify-center shrink-0 shadow-sm">
                    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none">
                      <path d="M12 3l7 3v5c0 4.5-3 8.4-7 10-4-1.6-7-5.5-7-10V6l7-3z" stroke="#FFFFFF" strokeWidth="1.8" strokeLinejoin="round" />
                      <path d="M9 12l2 2 4-4" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">GeM Portal</div>
                    <div className="text-[11px] text-gray-500">Govt. e-Marketplace</div>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-emerald-600 transition-colors" />
              </a>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Grid */}
      <main className="flex-1 mt-2">
        <div className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">EWARN Inventory</h1>
            <p className="text-gray-500 mt-1">Showing {filtered.length} products</p>
          </div>
          <div className="w-full sm:w-72">
            <input 
              type="text" 
              placeholder="Search components..." 
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 shadow-sm"
            />
          </div>
        </div>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((product, idx) => {
              const priceNumber = parseInt((product.price || '').replace(/[^\d]/g, '') || '0');
              let discountPercent = 0;
              let showMrp = false;

              if (product.mrp) {
                const mrpNumber = parseInt(product.mrp.replace(/[^\d]/g, ''));
                if (mrpNumber > priceNumber) {
                  discountPercent = Math.round(((mrpNumber - priceNumber) / mrpNumber) * 100);
                  showMrp = true;
                }
              }

              return (
                <motion.div 
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className={`group cursor-pointer flex flex-col bg-white p-4 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all ${product.stock === 0 ? "opacity-60 grayscale" : ""}`}
                  onClick={() => navigate(`/product/${product.id}`)}
                >
                  {/* Image Container */}
                  <div className="relative aspect-square bg-gray-50 rounded-xl overflow-hidden mb-4 p-4 flex items-center justify-center">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-500"
                    />
                    {product.stock === 0 ? (<span className="absolute top-2 left-2 bg-red-600/90 backdrop-blur text-white text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded shadow-sm z-10">Out of Stock</span>) : product.badge && (
                      <span className="absolute top-2 left-2 bg-white/90 backdrop-blur text-slate-900 text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded shadow-sm z-10">
                        {product.badge}
                      </span>
                    )}
                    {discountPercent > 0 && product.stock !== 0 && (
                      <span className="absolute bottom-2 left-2 bg-rose-500 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-sm z-10">
                        -{discountPercent}%
                      </span>
                    )}
                  </div>
                  
                  {/* Product Info */}
                  <div className="flex-1 flex flex-col">
                    <div className="text-gray-400 text-[10px] font-bold mb-1 uppercase tracking-wider">{product.category}</div>
                    <h3 className="text-sm font-bold text-slate-900 leading-tight mb-1 group-hover:text-cyan-600 transition-colors line-clamp-2">{product.name}</h3>
                    
                    <div className="mt-auto flex justify-between items-end">
                      <div>{product.stock === 0 ? <div className="text-sm font-black text-rose-500 leading-none mt-2">OUT OF STOCK</div> : <><div className="text-lg font-black text-slate-900 leading-none">{product.price}</div>
                        {showMrp && (<div className="text-[10px] text-gray-400 font-bold line-through mt-0.5">M.R.P: {product.mrp}</div>)}</>}</div>
                      {product.stock !== 0 && (<button onClick={(e) => { e.stopPropagation(); addToCart(product, 1, e); }}
                        className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-600 group-hover:bg-cyan-500 group-hover:text-white transition-colors shrink-0"
                      >
                        <ShoppingBag className="w-4 h-4" /></button>)}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center text-gray-500">
            No products found matching your search criteria.
          </div>
        )}
      </main>
    </div>
  );
};

