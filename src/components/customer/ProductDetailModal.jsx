import React, { useState, useEffect } from 'react';
import { X, Star, ShoppingBag, Truck, ShieldCheck, Check, ChevronLeft, ChevronRight, AlertCircle, Layers } from 'lucide-react';

export default function ProductDetailModal({ product, onClose, onAddToCart, onBuyNow }) {
  if (!product) return null;

  const images = product.images && product.images.length > 0
    ? product.images
    : ["https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=800&q=80"];

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.availableSizes?.[0] || 'M');
  const [selectedColor, setSelectedColor] = useState(product.availableColors?.[0] || 'Default');
  const [quantity, setQuantity] = useState(1);
  const [addedToast, setAddedToast] = useState(false);

  useEffect(() => {
    setActiveImageIndex(0);
    setSelectedSize(product.availableSizes?.[0] || 'M');
    setSelectedColor(product.availableColors?.[0] || 'Default');
    setQuantity(1);
  }, [product]);

  const handleNextImage = () => {
    setActiveImageIndex((prev) => (prev + 1) % images.length);
  };

  const handlePrevImage = () => {
    setActiveImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleAddToCart = () => {
    onAddToCart(product, selectedSize, selectedColor, quantity);
    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 2500);
  };

  const handleDirectBuy = () => {
    onAddToCart(product, selectedSize, selectedColor, quantity);
    onBuyNow();
  };

  const isLowStock = product.stockQuantity > 0 && product.stockQuantity <= 5;
  const isOutOfStock = product.stockQuantity === 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm overflow-y-auto animate-fade-in">
      <div 
        className="relative w-full max-w-4xl bg-white border border-gray-200 rounded-2xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col md:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-gray-100 border border-gray-300 text-gray-700 hover:text-black flex items-center justify-center transition-colors"
          aria-label="Close modal"
        >
          <X size={18} />
        </button>

        {/* LEFT COLUMN: Gallery */}
        <div className="md:w-1/2 bg-gray-50 p-4 flex flex-col justify-between border-b md:border-b-0 md:border-r border-gray-200">
          
          <div className="relative aspect-[3/4] w-full rounded-xl overflow-hidden bg-gray-200 border border-gray-300 group">
            <img
              src={images[activeImageIndex]}
              alt={`${product.title} angle ${activeImageIndex + 1}`}
              className="w-full h-full object-cover object-center transition-all duration-300"
            />
            
            {images.length > 1 && (
              <>
                <button
                  onClick={handlePrevImage}
                  className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 text-gray-800 flex items-center justify-center shadow hover:bg-amber-600 hover:text-white transition-colors"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  onClick={handleNextImage}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 text-gray-800 flex items-center justify-center shadow hover:bg-amber-600 hover:text-white transition-colors"
                >
                  <ChevronRight size={16} />
                </button>
              </>
            )}

            <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-md text-[11px] font-bold text-amber-900 border border-amber-200 flex items-center gap-1.5 shadow-sm">
              <Layers size={12} />
              <span>Photo {activeImageIndex + 1} of {images.length}</span>
            </div>
          </div>

          {images.length > 1 && (
            <div className="mt-3">
              <p className="text-[11px] font-bold text-gray-500 mb-1.5 uppercase tracking-wider">
                Select Photo Angle:
              </p>
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {images.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative w-14 h-16 rounded-lg overflow-hidden border-2 transition-all shrink-0 cursor-pointer ${
                      activeImageIndex === idx
                        ? 'border-amber-600 ring-2 ring-amber-500/30 scale-105'
                        : 'border-gray-300 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={imgUrl} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: Details */}
        <div className="md:w-1/2 p-6 overflow-y-auto flex flex-col justify-between space-y-5 bg-white">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-800 bg-amber-100 px-2.5 py-1 rounded border border-amber-300">
                {product.category}
              </span>
              
              <div className="flex items-center gap-1 text-amber-600 text-xs font-bold">
                <Star size={14} className="fill-amber-500 text-amber-500" />
                <span>{product.rating || '4.9'}</span>
              </div>
            </div>

            <h2 className="font-serif text-2xl font-bold text-gray-900 leading-tight mb-2">
              {product.title}
            </h2>

            <div className="flex items-baseline gap-3 my-3">
              <span className="text-2xl font-extrabold text-amber-700">GHS {product.price?.toFixed(2)}</span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-sm text-gray-400 line-through">GHS {product.originalPrice?.toFixed(2)}</span>
              )}

              <div className="ml-auto">
                {isOutOfStock ? (
                  <span className="badge badge-danger">Out of Stock</span>
                ) : isLowStock ? (
                  <span className="badge badge-warning flex items-center gap-1">
                    <AlertCircle size={12} /> Only {product.stockQuantity} Left!
                  </span>
                ) : (
                  <span className="badge badge-success flex items-center gap-1">
                    <Check size={12} /> {product.stockQuantity} Available
                  </span>
                )}
              </div>
            </div>

            <p className="text-xs text-gray-600 leading-relaxed mb-4 font-normal">
              {product.description}
            </p>

            {product.material && (
              <div className="bg-gray-50 border border-gray-200 rounded-xl p-3 mb-4 text-xs space-y-1">
                <div className="flex justify-between">
                  <span className="text-gray-500 font-medium">Fabric Material:</span>
                  <span className="text-gray-900 font-bold">{product.material}</span>
                </div>
                {product.careInstructions && (
                  <div className="flex justify-between">
                    <span className="text-gray-500 font-medium">Care Advice:</span>
                    <span className="text-gray-700">{product.careInstructions}</span>
                  </div>
                )}
              </div>
            )}

            {product.availableSizes && product.availableSizes.length > 0 && (
              <div className="mb-4">
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
                  Select Size:
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.availableSizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[40px] h-9 px-3 rounded-lg text-xs font-bold transition-all border cursor-pointer ${
                        selectedSize === size
                          ? 'bg-amber-600 text-white border-amber-600 shadow'
                          : 'bg-white text-gray-800 border-gray-300 hover:border-amber-500'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {product.availableColors && product.availableColors.length > 0 && (
              <div className="mb-4">
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
                  Color Option: <span className="text-amber-800 font-bold">{selectedColor}</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.availableColors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                        selectedColor === color
                          ? 'bg-amber-100 text-amber-900 border-amber-400'
                          : 'bg-white text-gray-700 border-gray-300 hover:text-black'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="mb-6">
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
                Quantity:
              </label>
              <div className="flex items-center gap-3">
                <div className="flex items-center bg-gray-100 border border-gray-300 rounded-lg overflow-hidden">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1 || isOutOfStock}
                    className="w-9 h-9 flex items-center justify-center text-gray-700 hover:bg-gray-200 disabled:opacity-30"
                  >
                    -
                  </button>
                  <span className="w-10 text-center text-xs font-bold text-gray-900">{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stockQuantity || 99, quantity + 1))}
                    disabled={quantity >= product.stockQuantity || isOutOfStock}
                    className="w-9 h-9 flex items-center justify-center text-gray-700 hover:bg-gray-200 disabled:opacity-30"
                  >
                    +
                  </button>
                </div>
                <span className="text-xs text-gray-600">
                  Total: <strong className="text-amber-700 font-extrabold">GHS {(product.price * quantity).toFixed(2)}</strong>
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-2.5 pt-2 border-t border-gray-200">
            {addedToast && (
              <div className="p-2 rounded-lg bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs font-bold text-center animate-fade-in flex items-center justify-center gap-2">
                <Check size={14} /> Added to cart successfully!
              </div>
            )}

            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={handleAddToCart}
                disabled={isOutOfStock}
                className="btn-secondary py-3 text-xs font-bold rounded-xl flex items-center justify-center gap-2 cursor-pointer"
              >
                <ShoppingBag size={15} />
                <span>Add to Cart</span>
              </button>

              <button
                onClick={handleDirectBuy}
                disabled={isOutOfStock}
                className="btn-gold py-3 text-xs font-bold rounded-xl flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Checkout Now</span>
              </button>
            </div>

            <p className="text-[11px] text-gray-500 text-center flex items-center justify-center gap-3 pt-1">
              <span className="flex items-center gap-1"><Truck size={12} className="text-amber-700" /> Direct Delivery</span>
              <span>•</span>
              <span className="flex items-center gap-1"><ShieldCheck size={12} className="text-amber-700" /> Verified Customer Support</span>
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
