import React, { useState, useEffect } from 'react';
import { ShoppingBag, Search, Heart, RotateCcw, Camera, ChevronRight, X } from 'lucide-react';

export default function Navbar({ 
  cartCount, 
  onOpenCart, 
  onOpenOrderTracker,
  onOpenVisualSearch,
  searchQuery, 
  setSearchQuery, 
  selectedCategory, 
  setSelectedCategory 
}) {
  const [timeLeft, setTimeLeft] = useState({ hours: 9, minutes: 59, seconds: 12 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (val) => String(val).padStart(2, '0');

  // Philipii's Women's Clothing Category Items
  const categoryItems = [
    { id: 'All Items', label: 'SHOP ALL' },
    { id: 'Dresses', label: 'DRESSES' },
    { id: 'Evening Gowns', label: 'EVENING GOWNS', isCyanActive: true },
    { id: 'Two-Piece Sets', label: 'TWO-PIECE SETS' },
    { id: 'Summer Collection', label: 'SUMMER COLLECTION' },
    { id: 'Casual Wear', label: 'CASUAL WEAR' },
    { id: 'Summer Collection', label: 'HOT DEALS' }
  ];

  const handleSelectCategory = (catId) => {
    setSelectedCategory(catId);
    const catalogEl = document.getElementById('catalog');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white w-full border-b border-gray-200 shadow-sm font-sans">
      
      {/* ===================================================================== */}
      {/* TIER 1: BLACK TOP ANNOUNCEMENT BAR (GHANA GHS 500 SHIPPING THRESHOLD) */}
      {/* ===================================================================== */}
      <div className="w-full bg-black text-white text-[11px] sm:text-xs font-bold py-2 px-4 uppercase tracking-wide text-center flex items-center justify-center gap-1.5 sm:gap-2">
        <span>FREE 1-DAY SHIPPING!</span>
        <span className="normal-case font-normal text-gray-200 hidden sm:inline">On Orders Over <strong className="font-black text-amber-300">GHS 500</strong>! Get It Tomorrow!</span>
        <span className="font-mono text-white font-black ml-1 bg-zinc-900 px-1.5 py-0.5 rounded">
          {formatTime(timeLeft.hours)}h:{formatTime(timeLeft.minutes)}m:{formatTime(timeLeft.seconds)}s
        </span>
        <a 
          href="#catalog" 
          onClick={(e) => {
            e.preventDefault();
            handleSelectCategory('All Items');
          }} 
          className="underline text-blue-400 hover:text-blue-300 font-extrabold ml-1 normal-case cursor-pointer"
        >
          Shop Now
        </a>
      </div>

      {/* ===================================================================== */}
      {/* TIER 2: MIDDLE MAIN HEADER ROW (PHILIPII'S WOMEN'S CLOTHING)          */}
      {/* ===================================================================== */}
      <div className="w-full bg-white border-b border-gray-200 py-3 px-4 sm:px-8">
        <div className="section-container flex items-center justify-between gap-3 lg:gap-6">
          
          {/* Logo & Female Department Links */}
          <div className="flex items-center gap-4 sm:gap-6 shrink-0">
            {/* Logo */}
            <button 
              onClick={() => handleSelectCategory('All Items')}
              className="flex items-center cursor-pointer border-0 bg-transparent p-0 text-left outline-none"
            >
              <span className="font-black text-xl sm:text-2xl tracking-tighter text-black uppercase font-sans">
                PHILIPII'S<span className="text-amber-600"> CLOTHING</span>
              </span>
            </button>

            {/* Female-Only Department Links */}
            <div className="hidden lg:flex items-center gap-4 text-xs font-black uppercase tracking-wider text-black">
              <button 
                onClick={() => handleSelectCategory('All Items')}
                className={`pb-1 border-b-2 transition-colors cursor-pointer bg-transparent outline-none ${
                  selectedCategory === 'All Items' ? 'border-black font-black text-black' : 'border-transparent text-gray-800 hover:text-black'
                }`}
              >
                WOMEN'S COUTURE
              </button>

              <button 
                onClick={() => handleSelectCategory('Dresses')}
                className={`pb-1 border-b-2 transition-colors cursor-pointer bg-transparent outline-none ${
                  selectedCategory === 'Dresses' ? 'border-black font-black text-black' : 'border-transparent text-gray-800 hover:text-black'
                }`}
              >
                BOUTIQUE DRESSES
              </button>

              <button 
                onClick={() => handleSelectCategory('Evening Gowns')}
                className={`pb-1 border-b-2 transition-colors cursor-pointer bg-transparent outline-none ${
                  selectedCategory === 'Evening Gowns' ? 'border-black font-black text-black' : 'border-transparent text-gray-800 hover:text-black'
                }`}
              >
                EVENING GOWNS
              </button>

              <button 
                onClick={() => handleSelectCategory('Two-Piece Sets')}
                className={`pb-1 border-b-2 transition-colors cursor-pointer bg-transparent outline-none relative flex items-center gap-1 ${
                  selectedCategory === 'Two-Piece Sets' ? 'border-black font-black text-black' : 'border-transparent text-gray-800 hover:text-black'
                }`}
              >
                <span className="bg-red-600 text-white text-[8px] font-black px-1 rounded uppercase absolute -top-3 left-1/2 -translate-x-1/2">NEW</span>
                <span>TWO-PIECE SETS</span>
              </button>

              <button 
                onClick={() => handleSelectCategory('Summer Collection')}
                className={`pb-1 border-b-2 transition-colors cursor-pointer bg-transparent outline-none ${
                  selectedCategory === 'Summer Collection' ? 'border-black font-black text-black' : 'border-transparent text-gray-800 hover:text-black'
                }`}
              >
                SUMMER DRESSES
              </button>
            </div>
          </div>

          {/* Search Bar Input with Interactive Camera Search */}
          <div className="flex-1 max-w-lg mx-2 hidden md:block">
            <div className="relative w-full">
              <Search size={16} className="absolute left-4 top-3 text-gray-400 pointer-events-none" />
              <input
                type="text"
                placeholder="Search within Philipii's Women's Clothing..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  const catalogEl = document.getElementById('catalog');
                  if (catalogEl) catalogEl.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full bg-white border border-gray-300 focus:border-black rounded-full pl-10 pr-10 py-2 text-xs text-gray-900 placeholder-gray-400 focus:outline-none transition-all shadow-inner"
              />
              <button
                onClick={onOpenVisualSearch}
                className="absolute right-3 top-2 text-gray-600 hover:text-amber-700 p-1 transition-colors cursor-pointer"
                title="Search by Photo / Camera"
              >
                <Camera size={16} />
              </button>
            </div>
          </div>

          {/* Utility Icons (gh, Order Tracker, Wishlist, Cart) */}
          <div className="flex items-center gap-3 sm:gap-4 shrink-0 text-black">
            
            {/* gh Ghana Country Indicator */}
            <span className="hidden sm:inline text-xs font-black text-black uppercase tracking-wider bg-amber-100 px-1.5 py-0.5 rounded border border-amber-300">
              gh
            </span>

            {/* Order Tracking Icon */}
            <button
              onClick={onOpenOrderTracker}
              className="p-1.5 rounded-lg bg-gray-100 hover:bg-amber-100 hover:text-amber-900 transition-all cursor-pointer border border-gray-200 flex items-center gap-1 text-xs font-bold"
              title="Track Your Order"
            >
              <RotateCcw size={16} className="text-amber-700" />
              <span className="hidden sm:inline">Track Order</span>
            </button>

            {/* Wishlist Heart */}
            <button
              className="p-1 hover:text-rose-600 transition-colors cursor-pointer border-0 bg-transparent outline-none"
              title="Saved Wishlist"
            >
              <Heart size={20} />
            </button>

            {/* Shopping Bag Icon with Counter */}
            <button
              onClick={onOpenCart}
              className="relative p-1 hover:text-amber-600 transition-colors cursor-pointer border-0 bg-transparent outline-none"
              aria-label="Shopping Bag"
            >
              <ShoppingBag size={22} />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-black text-white font-black text-[9px] w-4 h-4 rounded-full flex items-center justify-center border border-white shadow">
                  {cartCount}
                </span>
              )}
            </button>

          </div>

        </div>
      </div>

      {/* ===================================================================== */}
      {/* TIER 3: SUB-HEADER DEDICATED CATEGORY NAVIGATION ROW                  */}
      {/* ===================================================================== */}
      <div className="w-full bg-white border-b border-gray-200 py-2.5 px-4 sm:px-8">
        <div className="section-container flex items-center justify-between">
          <nav className="flex items-center gap-5 sm:gap-7 text-xs font-black uppercase tracking-wider overflow-x-auto hide-scrollbar w-full">
            {categoryItems.map((item, idx) => {
              const isCyan = item.isCyanActive;
              const isSelected = selectedCategory === item.id;
              
              return (
                <button
                  key={idx}
                  onClick={() => handleSelectCategory(item.id)}
                  className={`py-0.5 border-0 bg-transparent outline-none transition-colors cursor-pointer whitespace-nowrap ${
                    isCyan
                      ? 'text-[#00AEEF] font-black border-b-2 border-[#00AEEF]'
                      : isSelected 
                      ? 'text-black border-b-2 border-black font-black' 
                      : 'text-black hover:text-[#00AEEF]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <ChevronRight size={16} className="text-gray-400 shrink-0 ml-2 hidden sm:block pointer-events-none" />
        </div>
      </div>

    </header>
  );
}
