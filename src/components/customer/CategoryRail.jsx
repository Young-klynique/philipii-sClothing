import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, Eye, ShoppingBag, Star, Layers, AlertCircle, Check } from 'lucide-react';

export default function CategoryRail({ 
  title, 
  subtitle, 
  products, 
  onSelectProduct, 
  onQuickAddToCart, 
  onViewCategory 
}) {
  const scrollRef = useRef(null);

  if (!products || products.length === 0) return null;

  const handleScroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -280 : 280;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div className="section-container py-6 border-b border-gray-200">
      
      {/* Section Header */}
      <div className="flex items-end justify-between mb-4">
        <div>
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-700">
            {subtitle || 'Philipii\'s Signature Collection'}
          </span>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-gray-900 tracking-tight mt-0.5">
            {title}
          </h2>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          {onViewCategory && (
            <button
              onClick={onViewCategory}
              className="hidden sm:inline-flex text-xs font-bold uppercase tracking-wider text-amber-700 hover:text-amber-900 mr-2 transition-colors cursor-pointer"
            >
              View Collection →
            </button>
          )}

          <button
            onClick={() => handleScroll('left')}
            className="w-8 h-8 rounded-full bg-white border border-gray-300 text-gray-700 hover:text-amber-700 hover:border-amber-500 shadow-sm flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Scroll left"
          >
            <ChevronLeft size={16} />
          </button>
          
          <button
            onClick={() => handleScroll('right')}
            className="w-8 h-8 rounded-full bg-white border border-gray-300 text-gray-700 hover:text-amber-700 hover:border-amber-500 shadow-sm flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Scroll right"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      {/* HORIZONTAL COMPACT CAROUSEL TRACK */}
      <div 
        ref={scrollRef}
        className="flex gap-3 sm:gap-4 overflow-x-auto hide-scrollbar snap-x-mandatory py-1 px-0.5"
      >
        {products.map((product) => {
          const images = product.images && product.images.length > 0 ? product.images : [];
          const primaryImage = images[0] || 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=800&q=80';
          const secondaryImage = images[1] || primaryImage;
          const isLowStock = product.stockQuantity > 0 && product.stockQuantity <= 5;
          const isOutOfStock = product.stockQuantity === 0;

          return (
            <div
              key={product.id}
              className="snap-start-card min-w-[170px] sm:min-w-[190px] max-w-[210px] flex-shrink-0 group relative bg-white border border-gray-200 rounded-xl overflow-hidden hover:border-amber-500 hover:shadow-md transition-all duration-300 flex flex-col justify-between"
            >
              {/* Compact Frame */}
              <div 
                className="relative aspect-[3/4] w-full bg-gray-100 overflow-hidden cursor-pointer"
                onClick={() => onSelectProduct(product)}
              >
                {/* Primary Image */}
                <img
                  src={primaryImage}
                  alt={product.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 group-hover:opacity-0 transition-all duration-500"
                />

                {/* Secondary Hover Image */}
                <img
                  src={secondaryImage}
                  alt={`${product.title} back angle`}
                  className="absolute inset-0 w-full h-full object-cover object-center opacity-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                />

                {/* Badges */}
                <div className="absolute top-1.5 left-1.5 right-1.5 flex items-center justify-between pointer-events-none">
                  <span className="badge badge-gold text-[8px] px-1.5 py-0.5 shadow-sm">
                    {product.category}
                  </span>

                  {isOutOfStock ? (
                    <span className="badge badge-danger text-[8px] px-1.5 py-0.5 shadow-sm">Sold Out</span>
                  ) : isLowStock ? (
                    <span className="badge badge-warning text-[8px] px-1.5 py-0.5 shadow-sm flex items-center gap-0.5">
                      <AlertCircle size={8} /> {product.stockQuantity} Left
                    </span>
                  ) : (
                    <span className="badge badge-success text-[8px] px-1.5 py-0.5 shadow-sm flex items-center gap-0.5">
                      <Check size={8} /> In Stock
                    </span>
                  )}
                </div>

                {/* Multi-Photo Indicator */}
                {images.length > 1 && (
                  <div className="absolute bottom-1.5 left-1.5 bg-white/90 backdrop-blur-sm px-1.5 py-0.5 rounded text-[9px] font-extrabold text-amber-800 border border-gray-200 flex items-center gap-0.5 shadow-sm pointer-events-none">
                    <Layers size={9} />
                    <span>{images.length} Pics</span>
                  </div>
                )}

                {/* Quick View Button */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-black/30 backdrop-blur-[1px]">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectProduct(product);
                    }}
                    className="btn-gold text-[10px] px-2.5 py-1.5 rounded-lg font-bold shadow flex items-center gap-1"
                  >
                    <Eye size={11} />
                    <span>View Pics</span>
                  </button>
                </div>
              </div>

              {/* Cute Compact Content Box */}
              <div className="p-2.5 flex flex-col justify-between flex-1 space-y-1.5">
                <div>
                  <div className="flex items-center justify-between text-[10px] text-gray-500 mb-0.5">
                    <span className="truncate max-w-[100px]">{product.material || 'Silk Couture'}</span>
                    <span className="flex items-center gap-0.5 text-amber-600 font-bold">
                      <Star size={10} className="fill-amber-500 text-amber-500" /> {product.rating || '4.9'}
                    </span>
                  </div>

                  <h3 
                    onClick={() => onSelectProduct(product)}
                    className="font-serif text-xs font-bold text-gray-900 hover:text-amber-700 transition-colors line-clamp-1 cursor-pointer"
                    title={product.title}
                  >
                    {product.title}
                  </h3>
                </div>

                {/* Price & Cart Action */}
                <div className="flex items-center justify-between pt-1 border-t border-gray-100">
                  <div>
                    <span className="text-sm font-extrabold text-amber-700">GHS {product.price?.toFixed(2)}</span>
                    {product.originalPrice && product.originalPrice > product.price && (
                      <span className="text-[10px] text-gray-400 line-through ml-1">GHS {product.originalPrice?.toFixed(2)}</span>
                    )}
                  </div>

                  <button
                    onClick={() => onQuickAddToCart(product)}
                    disabled={isOutOfStock}
                    className="w-7 h-7 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 hover:bg-amber-600 hover:text-white flex items-center justify-center transition-all disabled:opacity-30 cursor-pointer"
                    title="Add to Cart"
                  >
                    <ShoppingBag size={13} />
                  </button>
                </div>
              </div>

            </div>
          );
        })}
      </div>
    </div>
  );
}
