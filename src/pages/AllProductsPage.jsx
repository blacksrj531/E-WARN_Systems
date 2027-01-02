import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { PRODUCTS } from '../data/products';
import { Filter, ShoppingBag, ArrowUpDown, ExternalLink, ChevronDown } from 'lucide-react';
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
  const [openCard, setOpenCard] = useState(null); // null | 'sort' | 'filters' | 'marketplaces'

  const toggleCard = (card) => {
    setOpenCard(prev => (prev === card ? null : card));
  };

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
    <div className="pt-20 md:pt-28 min-h-screen bg-slate-50 flex flex-col md:flex-row max-w-[1400px] mx-auto px-4 md:px-8 gap-4 md:gap-8 pb-20">
      
      {/* Mobile & Smartwatch Sticky Controls (Horizontal Sort / Filters / Also Available On + Search) */}
      <div className="md:hidden sticky top-16 z-20 bg-slate-50/95 backdrop-blur-md pt-3 pb-3 -mx-4 px-4 border-b border-gray-200/80">
        <div className="grid grid-cols-3 gap-1.5">
          <button
            type="button"
            onClick={() => toggleCard('sort')}
            className={`px-2 py-2.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-1 transition-colors ${openCard === 'sort' ? 'bg-cyan-50 border-cyan-400 text-cyan-800' : 'bg-white border-gray-200 text-slate-800'}`}
          >
            <ArrowUpDown className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">Sort</span>
            <ChevronDown className={`w-3 h-3 shrink-0 transition-transform ${openCard === 'sort' ? 'rotate-180' : ''}`} />
          </button>

          <button
            type="button"
            onClick={() => toggleCard('filters')}
            className={`px-2 py-2.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-1 transition-colors ${openCard === 'filters' ? 'bg-cyan-50 border-cyan-400 text-cyan-800' : 'bg-white border-gray-200 text-slate-800'}`}
          >
            <Filter className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">Filters</span>
            <ChevronDown className={`w-3 h-3 shrink-0 transition-transform ${openCard === 'filters' ? 'rotate-180' : ''}`} />
          </button>

          <button
            type="button"
            onClick={() => toggleCard('marketplaces')}
            className={`px-2 py-2.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-1 transition-colors ${openCard === 'marketplaces' ? 'bg-cyan-50 border-cyan-400 text-cyan-800' : 'bg-white border-gray-200 text-slate-800'}`}
          >
            <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">Available</span>
            <ChevronDown className={`w-3 h-3 shrink-0 transition-transform ${openCard === 'marketplaces' ? 'rotate-180' : ''}`} />
          </button>
        </div>

        <AnimatePresence initial={false}>
          {openCard && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <div className="mt-2 bg-white rounded-xl border border-gray-200 shadow-lg p-4 max-h-60 overflow-y-auto overscroll-contain">
                {openCard === 'sort' && (
                  <div className="space-y-4">
                    <div>
                      <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2 block">Sort Order</label>
                      <div className="flex flex-col gap-2">
                        {[
                          { id: 'default', label: 'Featured' },
                          { id: 'low-to-high', label: 'Price: Low to High' },
                          { id: 'high-to-low', label: 'Price: High to Low' },
                        ].map(option => (
                          <label key={option.id} className="flex items-center gap-2.5 cursor-pointer">
                            <input
                              type="radio"
                              name="sortByMobile"
                              checked={sortBy === option.id}
                              onChange={() => setSortBy(option.id)}
                              className="w-4 h-4 text-cyan-600 focus:ring-cyan-500 border-gray-300"
                            />
                            <span className={`text-xs ${sortBy === option.id ? 'font-bold text-slate-900' : 'text-gray-600'}`}>
                              {option.label}
                            </span>
                          </label>
                        ))}
                      </div>
                    </div>
                    <div className="pt-3 border-t border-gray-100">
                      <div className="flex items-center justify-between mb-1.5">
                        <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Max Price: ₹{maxPrice.toLocaleString('en-IN')}</label>
                        {maxPrice < maxProductPrice && (
                          <button type="button" onClick={() => setMaxPrice(maxProductPrice)} className="text-xs font-bold text-cyan-600">Reset</button>
                        )}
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
                    </div>
                  </div>
                )}

                {openCard === 'filters' && (
                  <div>
                    <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2 block">Categories</label>
                    <div className="grid grid-cols-2 gap-2">
                      {categories.map(cat => (
                        <label key={cat} className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="categoryMobile"
                            checked={selectedCategory === cat}
                            onChange={() => setSelectedCategory(cat)}
                            className="w-3.5 h-3.5 text-cyan-600 focus:ring-cyan-500 border-gray-300"
                          />
                          <span className={`text-xs truncate ${selectedCategory === cat ? 'font-bold text-slate-900' : 'text-gray-600'}`}>
                            {cat}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>
                )}

                {openCard === 'marketplaces' && (
                  <div className="flex flex-col gap-2">
                    <a href="https://www.amazon.in/dp/B0DM1TWSRS" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between p-2.5 rounded-lg border border-gray-100 bg-slate-50">
                      <span className="text-xs font-bold text-slate-900">Amazon — Official Storefront</span>
                      <ExternalLink className="w-3.5 h-3.5 text-gray-400" />
                    </a>
                    <a href="https://www.flipkart.com/search?q=iot+kit" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between p-2.5 rounded-lg border border-gray-100 bg-slate-50">
                      <span className="text-xs font-bold text-slate-900">Flipkart — Assured Delivery</span>
                      <ExternalLink className="w-3.5 h-3.5 text-gray-400" />
                    </a>
                    <a href="https://mkp.gem.gov.in/internet-things-iot-lab-kit-gold-kit/all-one-iot-kit/p-5116877-17826926180-cat.html#variant_id=5116877-17826926180" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between p-2.5 rounded-lg border border-gray-100 bg-slate-50">
                      <span className="text-xs font-bold text-slate-900">GeM Portal — Govt. e-Marketplace</span>
                      <ExternalLink className="w-3.5 h-3.5 text-gray-400" />
                    </a>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-3 flex items-center justify-between gap-2">
          <div className="shrink-0">
            <h1 className="text-lg font-black text-slate-900 leading-tight">EWARN Inventory</h1>
            <p className="text-[11px] text-gray-500">Showing {filtered.length} products</p>
          </div>
          <div className="flex-1 max-w-[200px]">
            <input
              type="text"
              placeholder="Search components..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full bg-white border border-gray-200 rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 shadow-sm"
            />
          </div>
        </div>
      </div>

      {/* Desktop Sidebar Sort & Filters */}
      <aside className="hidden md:block w-64 shrink-0 mt-2">
        <div className="md:sticky md:top-28 md:max-h-[calc(100vh-8rem)] md:overflow-y-auto md:pr-1 overscroll-contain flex flex-col gap-6">
          {/* Sort Card */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <button
              type="button"
              onClick={() => toggleCard('sort')}
              className="w-full p-5 flex items-center justify-between font-bold text-slate-900 hover:bg-slate-50/70 transition-colors"
            >
              <span className="flex items-center gap-2">
                <ArrowUpDown className="w-5 h-5" /> Sort
              </span>
              <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${openCard === 'sort' ? 'rotate-180 text-cyan-600' : ''}`} />
            </button>

            <AnimatePresence initial={false}>
              {openCard === 'sort' && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-6 pt-4 border-t border-gray-100 max-h-72 overflow-y-auto overscroll-contain">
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
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Filters Card */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <button
              type="button"
              onClick={() => toggleCard('filters')}
              className="w-full p-5 flex items-center justify-between font-bold text-slate-900 hover:bg-slate-50/70 transition-colors"
            >
              <span className="flex items-center gap-2">
                <Filter className="w-5 h-5" /> Filters
              </span>
              <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${openCard === 'filters' ? 'rotate-180 text-cyan-600' : ''}`} />
            </button>
            
            <AnimatePresence initial={false}>
              {openCard === 'filters' && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-6 pt-4 border-t border-gray-100 max-h-72 overflow-y-auto overscroll-contain">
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
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Also Available On Card */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <button
              type="button"
              onClick={() => toggleCard('marketplaces')}
              className="w-full p-5 flex items-center justify-between font-bold text-slate-900 hover:bg-slate-50/70 transition-colors"
            >
              <span className="flex items-center gap-2">
                <ExternalLink className="w-5 h-5" /> Also Available On
              </span>
              <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${openCard === 'marketplaces' ? 'rotate-180 text-cyan-600' : ''}`} />
            </button>

            <AnimatePresence initial={false}>
              {openCard === 'marketplaces' && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-6 pt-4 border-t border-gray-100 max-h-72 overflow-y-auto overscroll-contain flex flex-col gap-3">
                    {/* Amazon */}
                    <a
                      href="https://www.amazon.in/dp/B0DM1TWSRS"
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
                      href="https://www.flipkart.com/search?q=iot+kit"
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
                      href="https://mkp.gem.gov.in/internet-things-iot-lab-kit-gold-kit/all-one-iot-kit/p-5116877-17826926180-cat.html#variant_id=5116877-17826926180"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-3 rounded-xl border border-gray-100 bg-slate-50/70 hover:bg-emerald-50/60 hover:border-emerald-300 transition-all group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-white border border-gray-200 flex items-center justify-center shrink-0 shadow-sm p-1 overflow-hidden">
                          <img src="/gem-logo.png" alt="GeM Portal" className="w-full h-full object-contain" />
                        </div>
                        <div>
                          <div className="text-sm font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">GeM Portal</div>
                          <div className="text-[11px] text-gray-500">Govt. e-Marketplace</div>
                        </div>
                      </div>
                      <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-emerald-600 transition-colors" />
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </aside>

      {/* Main Grid */}
      <main className="flex-1 mt-2">
        <div className="hidden md:flex mb-8 flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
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

