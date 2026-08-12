import React, { useState } from 'react';
import { Eye, ShoppingBag, Star, Layers, AlertCircle, Check, ArrowUpDown, SearchX, Sparkles } from 'lucide-react';

export default function ProductGrid({ 
  products, 
  onSelectProduct, 
  onQuickAddToCart, 
  selectedCategory, 
  searchQuery,
  onClearFilters 
}) {
  const [sortBy, setSortBy] = useState('newest');

  const sortedProducts = [...products].sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'stock') return b.stockQuantity - a.stockQuantity;
    return 0;
  });

  const isDedicatedCategoryPage = selectedCategory !== 'All Items';

  return (
    <section className="section-container py-8" id="catalog">
      
      {/* DEDICATED COLLECTION PAGE BANNER HEADER */}
      {isDedicatedCategoryPage && (
        <div className="mb-8 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-amber-50 via-white to-rose-50 border border-amber-200 shadow-sm text-center space-y-2 animate-fade-in">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 border border-amber-300 text-amber-900 text-[11px] font-extrabold uppercase tracking-wider">
            <Sparkles size={12} className="text-amber-700" /> Dedicated Collection Page
          </div>
          <h1 className="font-serif text-2xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            Philipii's {selectedCategory}
          </h1>
          <p className="text-xs sm:text-sm text-gray-600 max-w-lg mx-auto">
            Browse our exclusive female line of handcrafted {selectedCategory.toLowerCase()}. Tailored for high elegance and delivered across Ghana.
          </p>
        </div>
      )}

      {/* Arranged Header Control Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-gray-200 gap-3 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] uppercase tracking-widest font-extrabold text-amber-700">
              Philipii's Women's Catalog
            </span>
            {isDedicatedCategoryPage && (
              <span className="bg-amber-100 text-amber-900 text-[10px] font-bold px-2 py-0.5 rounded border border-amber-300">
                {selectedCategory}
              </span>
            )}
            {searchQuery && (
              <span className="bg-gray-100 text-gray-700 text-[10px] font-bold px-2 py-0.5 rounded border border-gray-300">
                "{searchQuery}"
              </span>
            )}
          </div>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-gray-900 tracking-tight mt-0.5">
            {isDedicatedCategoryPage ? `${selectedCategory} Showcase` : 'Boutique Dresses Collection'}
          </h2>
        </div>

        {/* Sorting & Item Count */}
        <div className="flex items-center justify-between sm:justify-end gap-3 text-xs">
          <p className="text-gray-500">
            Showing <strong className="text-gray-900 font-bold">{sortedProducts.length}</strong> items
          </p>

          <div className="flex items-center gap-1.5 bg-gray-100 border border-gray-300 rounded-lg px-2.5 py-1.5 text-gray-700">
            <ArrowUpDown size={12} className="text-amber-700" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent text-xs text-gray-900 focus:outline-none cursor-pointer font-medium"
            >
              <option value="newest">Sort: Featured & Newest</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="stock">High Stock First</option>
            </select>
          </div>
        </div>
      </div>

      {/* Item Not Found Friendly Empty State */}
      {sortedProducts.length === 0 ? (
        <div className="py-16 text-center bg-gray-50 border border-gray-200 rounded-2xl max-w-md mx-auto p-6 my-6 space-y-4 shadow-sm animate-fade-in">
          <div className="w-16 h-16 rounded-full bg-amber-100 border-2 border-amber-300 text-amber-800 mx-auto flex items-center justify-center">
            <SearchX size={32} />
          </div>
          <div className="space-y-1.5">
            <h3 className="font-serif text-xl font-bold text-gray-900">Item Not Found</h3>
            <p className="text-gray-600 text-xs max-w-xs mx-auto leading-relaxed">
              We couldn't find any dresses matching <strong className="text-amber-900">"{searchQuery || selectedCategory}"</strong>. Please check your spelling or browse our popular Evening Gowns.
            </p>
          </div>
          <button 
            onClick={onClearFilters}
            className="btn-gold text-xs py-2.5 px-6 rounded-xl cursor-pointer shadow-md"
          >
            Reset Search & View All Dresses
          </button>
        </div>
      ) : (
        /* Cute & Compact Dress Card Grid (5-6 Columns) */
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4">
          {sortedProducts.map((product) => {
            const images = product.images && product.images.length > 0 ? product.images : [];
            const primaryImage = images[0] || 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=800&q=80';
            const secondaryImage = images[1] || primaryImage;
            const isLowStock = product.stockQuantity > 0 && product.stockQuantity <= 5;
            const isOutOfStock = product.stockQuantity === 0;

            return (
              <div
                key={product.id}
                className="group relative bg-white border border-gray-200 rounded-xl overflow-hidden hover:border-amber-500 hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
              >
                {/* Small & Cute Compact Frame */}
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

                  {/* Top Badges */}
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
      )}
    </section>
  );
}
