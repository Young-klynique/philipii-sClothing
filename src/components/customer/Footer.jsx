import React from 'react';
import { Phone, Mail, MapPin, Globe, Share2, Heart, ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full bg-gray-50 border-t border-gray-200 text-gray-600 text-xs pt-12 pb-8">
      <div className="section-container space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Brand Info */}
          <div className="space-y-3">
            <div className="font-serif text-xl font-bold text-gray-900 flex items-center gap-2">
              <span className="gold-gradient-text">Philipii's</span> 
              <span className="font-sans text-[10px] uppercase tracking-widest text-amber-900 bg-amber-100 px-2 py-0.5 rounded border border-amber-300">
                Clothing Boutique
              </span>
            </div>
            <p className="text-gray-600 leading-relaxed font-normal max-w-sm">
              Premium fashion boutique in Ghana offering handcrafted gowns, elegant dresses, and custom tailored clothing delivered directly to your doorstep.
            </p>
            <div className="flex items-center gap-3 text-amber-700 pt-2">
              <Globe size={18} className="cursor-pointer hover:text-black transition-colors" title="Official Website" />
              <Share2 size={18} className="cursor-pointer hover:text-black transition-colors" title="Share Boutique" />
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-2">
            <h4 className="font-extrabold text-gray-900 text-xs uppercase tracking-wider">Boutique Catalog</h4>
            <ul className="space-y-1.5 text-gray-600 font-medium">
              <li><a href="#catalog" className="hover:text-amber-700 transition-colors">Evening Gowns</a></li>
              <li><a href="#catalog" className="hover:text-amber-700 transition-colors">Summer Collections</a></li>
              <li><a href="#catalog" className="hover:text-amber-700 transition-colors">Two-Piece Sets</a></li>
              <li><a href="#catalog" className="hover:text-amber-700 transition-colors">Cocktail Dresses</a></li>
            </ul>
          </div>

          {/* Customer Service & Delivery */}
          <div className="space-y-2">
            <h4 className="font-extrabold text-gray-900 text-xs uppercase tracking-wider">Delivery & Support</h4>
            <ul className="space-y-1.5 text-gray-600 font-medium">
              <li className="flex items-center gap-1.5">
                <MapPin size={13} className="text-amber-700 shrink-0" />
                <span>Doorstep Delivery Across Ghana</span>
              </li>
              <li className="flex items-center gap-1.5">
                <Phone size={13} className="text-amber-700 shrink-0" />
                <span>+233 24 123 4567</span>
              </li>
              <li className="flex items-center gap-1.5">
                <Mail size={13} className="text-amber-700 shrink-0" />
                <span>orders@philipiiclothing.com</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-6 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between text-gray-500 text-[11px] gap-3">
          <p>© {new Date().getFullYear()} Philipii's Clothing. All Rights Reserved.</p>
          <p className="flex items-center gap-1 font-medium">
            <span>Crafted with</span>
            <Heart size={12} className="text-amber-600 fill-amber-600" />
            <span>for Haute Couture Fashion</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
