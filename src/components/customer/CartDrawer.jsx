import React from 'react';
import { X, Trash2, ShoppingBag, ArrowRight, ShieldCheck } from 'lucide-react';

export default function CartDrawer({ isOpen, onClose, cart = [], onUpdateQuantity, onRemoveItem, onProceedToCheckout }) {
  if (!isOpen) return null;

  const safeCart = Array.isArray(cart) ? cart : [];
  const subtotal = safeCart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const deliveryFee = subtotal >= 500 || subtotal === 0 ? 0 : 50;
  const total = subtotal + deliveryFee;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="absolute inset-0" onClick={onClose} />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white border-l border-gray-200 shadow-2xl flex flex-col justify-between text-gray-900">
          
          {/* Cart Header */}
          <div className="p-5 border-b border-gray-200 flex items-center justify-between bg-white">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-lg bg-amber-100 text-amber-800">
                <ShoppingBag size={20} />
              </div>
              <div>
                <h2 className="font-serif text-lg font-bold text-gray-900">Your Shopping Bag</h2>
                <p className="text-xs text-gray-500">{safeCart.length} item(s) selected</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full text-gray-400 hover:text-gray-900 hover:bg-gray-100 transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-gray-50">
            {safeCart.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-16 h-16 rounded-full bg-amber-50 border border-amber-200 text-amber-700 mx-auto flex items-center justify-center">
                  <ShoppingBag size={32} />
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-gray-900 text-base">Your bag is empty</h3>
                  <p className="text-xs text-gray-500 max-w-xs mx-auto">
                    Explore Philipii's Clothing collections and add your favorite dresses to your order.
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="btn-gold py-2.5 px-6 rounded-xl text-xs font-bold uppercase tracking-wider cursor-pointer inline-block"
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              safeCart.map((item) => (
                <div 
                  key={item.cartItemId}
                  className="p-3.5 bg-white border border-gray-200 rounded-xl flex gap-3.5 shadow-sm hover:border-amber-300 transition-all"
                >
                  <img 
                    src={item.product?.images?.[0] || 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=800&q=80'} 
                    alt={item.product?.title || 'Dress'}
                    className="w-20 h-24 object-cover rounded-lg shrink-0 bg-gray-100" 
                  />

                  <div className="flex-1 flex flex-col justify-between text-xs">
                    <div>
                      <div className="flex justify-between items-start gap-2">
                        <h4 className="font-serif font-bold text-gray-900 line-clamp-1">{item.product?.title}</h4>
                        <button
                          onClick={() => onRemoveItem(item.cartItemId)}
                          className="text-gray-400 hover:text-red-600 transition-colors p-1"
                          title="Remove item"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>

                      <div className="flex items-center gap-2 mt-1 text-[11px] text-gray-500">
                        <span>Size: <strong className="text-gray-900">{item.size}</strong></span>
                        <span>•</span>
                        <span>Color: <strong className="text-gray-900">{item.color}</strong></span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2 mt-2 border-t border-gray-100">
                      <div className="flex items-center border border-gray-200 rounded-lg bg-gray-50">
                        <button
                          onClick={() => onUpdateQuantity(item.cartItemId, item.quantity - 1)}
                          className="px-2 py-0.5 text-gray-600 hover:text-black font-bold"
                        >
                          -
                        </button>
                        <span className="px-2 font-bold text-gray-900">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.cartItemId, item.quantity + 1)}
                          className="px-2 py-0.5 text-gray-600 hover:text-black font-bold"
                        >
                          +
                        </button>
                      </div>

                      <span className="font-extrabold text-amber-700 text-sm">
                        GHS {((item.product?.price || 0) * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Cart Summary & Checkout Footer */}
          {safeCart.length > 0 && (
            <div className="p-5 border-t border-gray-200 bg-white space-y-4">
              
              {/* Delivery Threshold Banner */}
              <div className="text-center p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-[11px]">
                {subtotal >= 500 ? (
                  <span className="font-extrabold text-amber-900">🎉 Congratulations! You unlocked Free 1-Day Delivery in Ghana!</span>
                ) : (
                  <span>
                    Add <strong className="font-bold text-amber-900">GHS {(500 - subtotal).toFixed(2)}</strong> more for Free Delivery!
                  </span>
                )}
              </div>

              {/* Price Breakdown */}
              <div className="space-y-1.5 text-xs text-gray-600">
                <div className="flex justify-between">
                  <span>Bag Subtotal</span>
                  <span className="font-bold text-gray-900">GHS {subtotal.toFixed(2)}</span>
                </div>

                <div className="flex justify-between">
                  <span>Estimated Ghana Doorstep Delivery</span>
                  <span className="font-bold text-gray-900">
                    {deliveryFee === 0 ? <strong className="text-emerald-600">FREE</strong> : `GHS ${deliveryFee.toFixed(2)}`}
                  </span>
                </div>

                <div className="flex justify-between text-sm font-extrabold text-gray-900 pt-2 border-t border-gray-200">
                  <span>Order Total</span>
                  <span className="text-amber-800">GHS {total.toFixed(2)}</span>
                </div>
              </div>

              {/* Checkout Action Button */}
              <button
                onClick={() => {
                  onClose();
                  onProceedToCheckout();
                }}
                className="w-full btn-gold py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight size={16} />
              </button>

              <div className="flex items-center justify-center gap-1 text-[10px] text-gray-500 font-medium">
                <ShieldCheck size={13} className="text-amber-700" />
                <span>Secure Checkout • Fast Doorstep Delivery Across Ghana</span>
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
}
