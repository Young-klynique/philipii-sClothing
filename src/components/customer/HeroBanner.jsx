import React from 'react';
import { ArrowRight, Sparkles, Camera, Truck, ShieldCheck } from 'lucide-react';

export default function HeroBanner({ onExplore }) {
  return (
    <section className="w-full relative bg-gradient-to-r from-amber-50/60 via-white to-rose-50/40 border-b border-gray-200 overflow-hidden py-10 md:py-14">
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Editorial Tagline & Buttons */}
          <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100/80 border border-amber-300 text-amber-900 text-[11px] font-extrabold uppercase tracking-widest">
              <Sparkles size={12} className="text-amber-600" />
              <span>Haute Couture & Ready-to-Wear</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-gray-900 leading-tight">
              Crafted Luxury Dresses <br className="hidden sm:inline" />
              <span className="gold-gradient-text">Designed to Captivate</span>
            </h1>

            <p className="text-sm sm:text-base text-gray-600 max-w-xl font-normal leading-relaxed">
              Discover Philipii's Clothing exclusive gown collections. Examine every stitch with multi-angle photos, pick your perfect size, and enjoy fast doorstep delivery.
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
              <button 
                onClick={onExplore}
                className="btn-gold text-xs px-5 py-3 rounded-xl font-bold flex items-center gap-2 shadow cursor-pointer"
              >
                <span>Browse Dresses</span>
                <ArrowRight size={15} />
              </button>

              <a 
                href="#catalog"
                className="btn-secondary text-xs px-5 py-3 rounded-xl font-semibold"
              >
                New Arrivals
              </a>
            </div>

            {/* Micro Feature Indicators */}
            <div className="pt-5 border-t border-gray-200/80 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-gray-600">
              <span className="flex items-center gap-1.5 font-semibold">
                <Camera size={15} className="text-amber-700" /> Multi-Angle Photos
              </span>
              <span className="flex items-center gap-1.5 font-semibold">
                <Truck size={15} className="text-amber-700" /> Doorstep Delivery
              </span>
              <span className="flex items-center gap-1.5 font-semibold">
                <ShieldCheck size={15} className="text-amber-700" /> Verified Quality
              </span>
            </div>
          </div>

          {/* Right Column: Compact Fashion Showcase Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-xs lg:max-w-none">
              
              {/* Primary Photo Frame */}
              <div className="relative rounded-2xl overflow-hidden border border-amber-300 shadow-xl aspect-[3/4] group bg-white">
                <img
                  src="https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=800&q=80"
                  alt="Philipii's Featured Dress"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-transparent to-transparent opacity-70" />
                
                {/* Floating Tag */}
                <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-white/95 backdrop-blur-md border border-amber-300 flex items-center justify-between shadow-lg">
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-amber-800 font-extrabold">Featured Couture</span>
                    <h3 className="font-serif text-sm font-bold text-gray-900">Seraphina Evening Gown</h3>
                  </div>
                  <span className="text-amber-700 font-extrabold text-base">GHS 1,890.00</span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
