import React, { useState } from 'react';
import { X, MapPin, Phone, User, Clock, CreditCard, ShieldCheck, CheckCircle, Sparkles } from 'lucide-react';

export default function CheckoutModal({ isOpen, onClose, cart = [], onPlaceOrder }) {
  if (!isOpen) return null;

  const safeCart = Array.isArray(cart) ? cart : [];
  const subtotal = safeCart.reduce((sum, item) => sum + ((item.product?.price || 0) * item.quantity), 0);
  const deliveryFee = subtotal >= 500 || subtotal === 0 ? 0 : 50;
  const total = subtotal + deliveryFee;

  const [formData, setFormData] = useState({
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    deliveryAddress: '',
    landmark: '',
    deliveryTimeWindow: 'Morning (9 AM - 12 PM)',
    deliveryNotes: '',
    paymentMethod: 'Mobile Money (MTN / Vodafone / AirtelTigo)'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const orderPayload = {
      ...formData,
      subtotal,
      deliveryFee,
      totalAmount: total,
      items: safeCart.map(item => ({
        productId: item.product?.id,
        title: item.product?.title,
        size: item.size,
        color: item.color,
        quantity: item.quantity,
        price: item.product?.price || 0,
        image: item.product?.images?.[0]
      }))
    };

    setTimeout(() => {
      setIsSubmitting(false);
      onPlaceOrder(orderPayload);
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm overflow-y-auto animate-fade-in text-gray-900">
      <div 
        className="relative w-full max-w-3xl bg-white border border-gray-200 rounded-2xl shadow-2xl overflow-hidden my-auto p-6 sm:p-8 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-200 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-amber-100 text-amber-900 border border-amber-300">
              <MapPin size={22} />
            </div>
            <div>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-gray-900">Ghana Doorstep Delivery Details</h2>
              <p className="text-xs text-gray-500">Provide your contact info & delivery address for your order</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full text-gray-400 hover:text-gray-900 hover:bg-gray-100 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* LEFT: Customer & Address Information */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-amber-800 flex items-center gap-1.5 border-b border-gray-200 pb-2">
                <User size={15} /> 1. Customer & Delivery Contact
              </h3>

              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Full Name *</label>
                  <input
                    type="text"
                    name="customerName"
                    required
                    value={formData.customerName}
                    onChange={handleChange}
                    placeholder="e.g. Abena Mensah"
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3.5 py-2.5 text-xs text-gray-900 focus:outline-none focus:border-amber-600 focus:bg-white"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Phone / WhatsApp *</label>
                    <input
                      type="tel"
                      name="customerPhone"
                      required
                      value={formData.customerPhone}
                      onChange={handleChange}
                      placeholder="e.g. 024 123 4567"
                      className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3.5 py-2.5 text-xs text-gray-900 focus:outline-none focus:border-amber-600 focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Email Address *</label>
                    <input
                      type="email"
                      name="customerEmail"
                      required
                      value={formData.customerEmail}
                      onChange={handleChange}
                      placeholder="abena@example.com"
                      className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3.5 py-2.5 text-xs text-gray-900 focus:outline-none focus:border-amber-600 focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Delivery Street Address / Location *</label>
                  <textarea
                    name="deliveryAddress"
                    required
                    rows={2}
                    value={formData.deliveryAddress}
                    onChange={handleChange}
                    placeholder="House No, Street Name, Area (e.g. Airport Residential, East Legon, Kumasi)"
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3.5 py-2 text-xs text-gray-900 focus:outline-none focus:border-amber-600 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Nearby Landmark (Optional)</label>
                  <input
                    type="text"
                    name="landmark"
                    value={formData.landmark}
                    onChange={handleChange}
                    placeholder="e.g. Near Shell Fuel Station / Opposite Pharmacy"
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3.5 py-2 text-xs text-gray-900 focus:outline-none focus:border-amber-600 focus:bg-white"
                  />
                </div>
              </div>
            </div>

            {/* RIGHT: Time Slot, Notes & Order Summary */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-amber-800 flex items-center gap-1.5 border-b border-gray-200 pb-2">
                <Clock size={15} /> 2. Delivery Slot & Payment Option
              </h3>

              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Preferred Delivery Time Slot</label>
                  <select
                    name="deliveryTimeWindow"
                    value={formData.deliveryTimeWindow}
                    onChange={handleChange}
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3.5 py-2 text-xs text-gray-900 focus:outline-none focus:border-amber-600 focus:bg-white"
                  >
                    <option value="Morning (9 AM - 12 PM)">Morning (9 AM - 12 PM)</option>
                    <option value="Afternoon (1 PM - 5 PM)">Afternoon (1 PM - 5 PM)</option>
                    <option value="Evening (5 PM - 8 PM)">Evening (5 PM - 8 PM)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Delivery Instructions for Courier</label>
                  <input
                    type="text"
                    name="deliveryNotes"
                    value={formData.deliveryNotes}
                    onChange={handleChange}
                    placeholder="e.g. Call before coming, leave with security gate"
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3.5 py-2 text-xs text-gray-900 focus:outline-none focus:border-amber-600 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Payment Method</label>
                  <div className="grid grid-cols-2 gap-2">
                    <label className={`p-2.5 rounded-xl border text-xs flex items-center gap-2 cursor-pointer transition-all ${
                      formData.paymentMethod.includes('Mobile Money')
                        ? 'border-amber-500 bg-amber-50 text-amber-900 font-bold'
                        : 'border-gray-300 bg-gray-50 text-gray-700'
                    }`}>
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="Mobile Money (MTN / Vodafone / AirtelTigo)"
                        checked={formData.paymentMethod.includes('Mobile Money')}
                        onChange={handleChange}
                        className="accent-amber-600"
                      />
                      <span>Mobile Money</span>
                    </label>

                    <label className={`p-2.5 rounded-xl border text-xs flex items-center gap-2 cursor-pointer transition-all ${
                      formData.paymentMethod === 'Cash on Delivery'
                        ? 'border-amber-500 bg-amber-50 text-amber-900 font-bold'
                        : 'border-gray-300 bg-gray-50 text-gray-700'
                    }`}>
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="Cash on Delivery"
                        checked={formData.paymentMethod === 'Cash on Delivery'}
                        onChange={handleChange}
                        className="accent-amber-600"
                      />
                      <span>Pay on Delivery</span>
                    </label>
                  </div>
                </div>

                {/* Order Summary Box */}
                <div className="p-3.5 rounded-xl bg-gray-50 border border-gray-200 space-y-1 text-xs">
                  <div className="flex justify-between text-gray-600">
                    <span>Items Subtotal ({safeCart.length} item):</span>
                    <span>GHS {subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Ghana Doorstep Delivery Fee:</span>
                    <span>{deliveryFee === 0 ? 'FREE' : `GHS ${deliveryFee.toFixed(2)}`}</span>
                  </div>
                  <div className="flex justify-between text-sm font-extrabold text-gray-900 pt-1.5 border-t border-gray-200">
                    <span>Total Amount Payable:</span>
                    <span className="text-amber-800">GHS {total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Form Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-3 pt-2 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="w-full sm:w-auto btn-secondary py-3 px-6 text-xs font-semibold rounded-xl"
            >
              Back to Bag
            </button>

            <button
              type="submit"
              disabled={isSubmitting || safeCart.length === 0}
              className="w-full sm:flex-1 btn-gold py-3.5 text-xs font-bold uppercase tracking-wider rounded-xl flex items-center justify-center gap-2 cursor-pointer shadow-md disabled:opacity-50"
            >
              {isSubmitting ? (
                <span>Placing Your Order...</span>
              ) : (
                <>
                  <CheckCircle size={16} />
                  <span>Confirm Order • GHS {total.toFixed(2)}</span>
                </>
              )}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}
