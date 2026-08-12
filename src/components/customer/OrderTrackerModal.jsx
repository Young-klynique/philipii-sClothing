import React, { useState } from 'react';
import { X, Search, RotateCcw, MapPin, Calendar, Phone, CheckCircle2, Clock, Truck, PackageCheck, AlertCircle } from 'lucide-react';

export default function OrderTrackerModal({ isOpen, onClose, orders = [] }) {
  if (!isOpen) return null;

  const [searchQuery, setSearchQuery] = useState('');
  const [trackedOrder, setTrackedOrder] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    const query = searchQuery.trim().toLowerCase();
    const match = orders.find(o => 
      o.orderNumber?.toLowerCase() === query ||
      o.customerPhone?.replace(/[^0-9]/g, '').includes(query.replace(/[^0-9]/g, '')) ||
      o.customerEmail?.toLowerCase() === query
    );

    setTrackedOrder(match || null);
    setHasSearched(true);
  };

  const getStatusStep = (status) => {
    switch (status?.toLowerCase()) {
      case 'processing': return 2;
      case 'shipped':
      case 'dispatched': return 3;
      case 'delivered': return 4;
      default: return 1;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm overflow-y-auto animate-fade-in text-gray-900">
      <div 
        className="relative w-full max-w-2xl bg-white border border-gray-200 rounded-2xl shadow-2xl overflow-hidden my-auto p-6 sm:p-8 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-200 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2.5 rounded-xl bg-amber-100 text-amber-900 border border-amber-300">
              <RotateCcw size={22} />
            </div>
            <div>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-gray-900">Track Your Order</h2>
              <p className="text-xs text-gray-500">Enter your Order Reference ID or Phone number to check delivery progress</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full text-gray-400 hover:text-gray-900 hover:bg-gray-100 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Search Input Form */}
        <form onSubmit={handleSearch} className="space-y-3">
          <div className="relative">
            <Search size={18} className="absolute left-3.5 top-3.5 text-gray-400 pointer-events-none" />
            <input
              type="text"
              required
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="e.g. ORD-92841 or 024 123 4567"
              className="w-full bg-gray-50 border border-gray-300 focus:border-black rounded-xl pl-10 pr-24 py-3 text-xs text-gray-900 placeholder-gray-400 focus:outline-none transition-all"
            />
            <button
              type="submit"
              className="absolute right-1.5 top-1.5 btn-gold py-2 px-4 rounded-lg text-xs font-bold uppercase tracking-wider cursor-pointer"
            >
              Track
            </button>
          </div>

          <p className="text-[11px] text-gray-500">
            Tip: You can find your Order ID on your print receipt or SMS confirmation. Try demo ID: <strong className="text-amber-800 font-mono">ORD-92841</strong>
          </p>
        </form>

        {/* Tracked Order Details Result */}
        {hasSearched && (
          trackedOrder ? (
            <div className="space-y-6 pt-2 animate-fade-in">
              
              {/* Order Status Header */}
              <div className="p-4 rounded-xl bg-gray-50 border border-gray-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] uppercase tracking-widest font-extrabold text-amber-800">Order Found</span>
                  <h3 className="font-serif text-lg font-bold text-gray-900">Reference: {trackedOrder.orderNumber}</h3>
                  <p className="text-xs text-gray-500">Placed on {new Date(trackedOrder.createdAt).toLocaleDateString()}</p>
                </div>

                <div className="px-3 py-1.5 rounded-full bg-amber-100 border border-amber-300 text-amber-900 font-extrabold text-xs">
                  Status: {trackedOrder.orderStatus || 'Processing'}
                </div>
              </div>

              {/* 4-Step Delivery Progress Tracker */}
              <div className="p-5 rounded-2xl bg-white border border-gray-200 shadow-sm space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-700">Delivery Timeline</h4>
                
                <div className="grid grid-cols-4 gap-2 text-center text-[10px] font-bold">
                  {/* Step 1 */}
                  <div className="space-y-2">
                    <div className={`w-8 h-8 rounded-full mx-auto flex items-center justify-center font-bold ${
                      getStatusStep(trackedOrder.orderStatus) >= 1 ? 'bg-emerald-500 text-white shadow' : 'bg-gray-200 text-gray-500'
                    }`}>
                      <CheckCircle2 size={16} />
                    </div>
                    <span className={getStatusStep(trackedOrder.orderStatus) >= 1 ? 'text-gray-900 font-extrabold' : 'text-gray-400'}>
                      Order Placed
                    </span>
                  </div>

                  {/* Step 2 */}
                  <div className="space-y-2">
                    <div className={`w-8 h-8 rounded-full mx-auto flex items-center justify-center font-bold ${
                      getStatusStep(trackedOrder.orderStatus) >= 2 ? 'bg-amber-500 text-white shadow' : 'bg-gray-200 text-gray-500'
                    }`}>
                      <Clock size={16} />
                    </div>
                    <span className={getStatusStep(trackedOrder.orderStatus) >= 2 ? 'text-amber-800 font-extrabold' : 'text-gray-400'}>
                      Processing
                    </span>
                  </div>

                  {/* Step 3 */}
                  <div className="space-y-2">
                    <div className={`w-8 h-8 rounded-full mx-auto flex items-center justify-center font-bold ${
                      getStatusStep(trackedOrder.orderStatus) >= 3 ? 'bg-blue-600 text-white shadow' : 'bg-gray-200 text-gray-500'
                    }`}>
                      <Truck size={16} />
                    </div>
                    <span className={getStatusStep(trackedOrder.orderStatus) >= 3 ? 'text-blue-700 font-extrabold' : 'text-gray-400'}>
                      Out for Delivery
                    </span>
                  </div>

                  {/* Step 4 */}
                  <div className="space-y-2">
                    <div className={`w-8 h-8 rounded-full mx-auto flex items-center justify-center font-bold ${
                      getStatusStep(trackedOrder.orderStatus) >= 4 ? 'bg-emerald-600 text-white shadow' : 'bg-gray-200 text-gray-500'
                    }`}>
                      <PackageCheck size={16} />
                    </div>
                    <span className={getStatusStep(trackedOrder.orderStatus) >= 4 ? 'text-emerald-700 font-extrabold' : 'text-gray-400'}>
                      Delivered
                    </span>
                  </div>
                </div>
              </div>

              {/* Delivery Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-4 rounded-xl bg-gray-50 border border-gray-200 space-y-1.5">
                  <h4 className="font-bold text-amber-800 uppercase tracking-wider flex items-center gap-1.5">
                    <MapPin size={14} /> Destination
                  </h4>
                  <p className="text-gray-900 font-bold">{trackedOrder.customerName}</p>
                  <p className="text-gray-700">{trackedOrder.deliveryAddress}</p>
                  {trackedOrder.landmark && <p className="text-gray-500">Landmark: {trackedOrder.landmark}</p>}
                </div>

                <div className="p-4 rounded-xl bg-gray-50 border border-gray-200 space-y-1.5">
                  <h4 className="font-bold text-amber-800 uppercase tracking-wider flex items-center gap-1.5">
                    <Phone size={14} /> Contact & Slot
                  </h4>
                  <p className="text-gray-900 font-bold">{trackedOrder.customerPhone}</p>
                  <p className="text-amber-800 flex items-center gap-1 font-semibold">
                    <Calendar size={12} /> Time: {trackedOrder.deliveryTimeWindow}
                  </p>
                </div>
              </div>

              {/* Items List */}
              <div className="border border-gray-200 rounded-xl overflow-hidden text-xs">
                <div className="bg-gray-100 p-3 font-bold text-gray-800 flex justify-between border-b border-gray-200">
                  <span>Ordered Dress(es)</span>
                  <span>Subtotal</span>
                </div>
                <div className="p-3 space-y-2 max-h-36 overflow-y-auto bg-white">
                  {trackedOrder.items?.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center text-gray-700">
                      <div>
                        <p className="font-bold text-gray-900">{item.title}</p>
                        <p className="text-[11px] text-gray-500">
                          Size: {item.size} • Color: {item.color} • Qty: {item.quantity}
                        </p>
                      </div>
                      <span className="font-bold text-amber-800">GHS {(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
                <div className="bg-gray-50 p-3 border-t border-gray-200 flex justify-between font-extrabold text-sm text-gray-900">
                  <span>Total Amount Paid:</span>
                  <span className="text-amber-800">GHS {trackedOrder.totalAmount?.toFixed(2)}</span>
                </div>
              </div>

            </div>
          ) : (
            <div className="p-8 rounded-xl bg-amber-50/50 border border-amber-200 text-center space-y-2 animate-fade-in">
              <AlertCircle size={32} className="text-amber-700 mx-auto" />
              <h4 className="font-bold text-gray-900 text-sm">No Order Found</h4>
              <p className="text-xs text-gray-600 max-w-sm mx-auto">
                We couldn't find any order matching "<strong className="text-gray-900">{searchQuery}</strong>". Please check your Reference ID or phone number and try again.
              </p>
            </div>
          )
        )}

      </div>
    </div>
  );
}
