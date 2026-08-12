import React, { useState } from 'react';
import { X, Camera, Upload, Sparkles, Check, ArrowRight } from 'lucide-react';

export default function VisualSearchModal({ isOpen, onClose, onSearchByCategory }) {
  if (!isOpen) return null;

  const [selectedStyle, setSelectedStyle] = useState(null);

  const sampleStyles = [
    { title: "Silk Evening Gowns", category: "Evening Gowns", image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=400&q=80" },
    { title: "Velvet Wrap Dresses", category: "Dresses", image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=400&q=80" },
    { title: "Floral Summer Maxis", category: "Summer Collection", image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=400&q=80" },
    { title: "Two-Piece Tailored Sets", category: "Two-Piece Sets", image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=400&q=80" }
  ];

  const handleApplySearch = (category) => {
    onSearchByCategory(category);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm overflow-y-auto animate-fade-in text-gray-900">
      <div 
        className="relative w-full max-w-xl bg-white border border-gray-200 rounded-2xl shadow-2xl overflow-hidden my-auto p-6 sm:p-8 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-200 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2.5 rounded-xl bg-amber-100 text-amber-900 border border-amber-300">
              <Camera size={22} />
            </div>
            <div>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-gray-900">Visual Photo Search</h2>
              <p className="text-xs text-gray-500">Search Philipii's Clothing catalog by uploading a photo or selecting a style</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full text-gray-400 hover:text-gray-900 hover:bg-gray-100 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Upload Box */}
        <div className="border-2 border-dashed border-gray-300 hover:border-amber-500 rounded-2xl p-6 text-center space-y-3 bg-gray-50/50 transition-all cursor-pointer">
          <div className="w-14 h-14 rounded-full bg-white border border-gray-200 text-amber-700 mx-auto flex items-center justify-center shadow-sm">
            <Upload size={26} />
          </div>
          <div className="space-y-1">
            <h4 className="font-bold text-gray-900 text-sm">Upload or Drop a Dress Photo</h4>
            <p className="text-xs text-gray-500 max-w-xs mx-auto">
              PNG, JPG, or WEBP up to 10MB. We will analyze the pattern, color, and cut to find matching dresses.
            </p>
          </div>
          <button 
            onClick={() => handleApplySearch('Dresses')}
            className="btn-secondary py-2 px-5 text-xs font-bold rounded-lg inline-flex items-center gap-1.5"
          >
            <Camera size={14} /> Browse Image Files
          </button>
        </div>

        {/* Or Select Sample Dress Styles */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-700 flex items-center gap-1">
              <Sparkles size={14} className="text-amber-600" /> Or Search by Trending Style
            </h4>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {sampleStyles.map((item, idx) => (
              <button
                key={idx}
                onClick={() => handleApplySearch(item.category)}
                className="group relative rounded-xl overflow-hidden border border-gray-200 hover:border-amber-500 transition-all text-left bg-white shadow-sm"
              >
                <img src={item.image} alt={item.title} className="w-full h-24 object-cover group-hover:scale-105 transition-transform duration-300" />
                <div className="p-2 bg-white">
                  <p className="text-[11px] font-bold text-gray-900 line-clamp-1">{item.title}</p>
                  <p className="text-[9px] text-amber-700 font-semibold uppercase">{item.category}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
