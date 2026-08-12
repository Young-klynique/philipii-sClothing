import React from 'react';
import { CheckCircle2, MapPin, Phone, Calendar, ArrowRight, Printer, Sparkles } from 'lucide-react';

export default function OrderConfirmation({ order, onClose, onContinueShopping }) {
  if (!order) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm overflow-y-auto animate-fade-in text-gray-900">
      <div 
        className="relative w-full max-w-2xl bg-white border border-gray-200 rounded-2xl shadow-2xl overflow-hidden my-auto p-6 sm:p-8 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Success Header */}
        <div className="text-center space-y-3">
          <div className="w-16 h-16 rounded-full bg-emerald-100 border-2 border-emerald-500 text-emerald-600 mx-auto flex items-center justify-center animate-bounce">
            <CheckCircle2 size={34} />
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 border border-amber-300 text-amber-900 text-xs font-bold">
            <Sparkles size={13} className="text-amber-700" /> Order Placed Successfully
          </div>

          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
            Thank You for Shopping with Philipii's Clothing!
          </h2>

          <p className="text-sm text-gray-600">
            Order Reference ID: <strong className="text-amber-800 font-mono text-base">{order.orderNumber}</strong>
          </p>
        </div>

        {/* Live Delivery Tracker Bar */}
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 space-y-3">
          <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-amber-800">
            <span>Delivery Status</span>
            <span className="bg-amber-100 px-2.5 py-0.5 rounded text-amber-900 border border-amber-300">
              {order.orderStatus || 'Processing'}
            </span>
          </div>

          <div className="grid grid-cols-4 gap-2 pt-2 text-center text-[10px] font-bold text-gray-500">
            <div className="space-y-1">
              <div className="w-6 h-6 rounded-full bg-emerald-500 text-white mx-auto flex items-center justify-center font-bold">1</div>
              <span className="text-gray-900">Placed</span>
            </div>
            <div className="space-y-1">
              <div className="w-6 h-6 rounded-full bg-amber-500 text-white mx-auto flex items-center justify-center font-bold">2</div>
              <span className="text-amber-800">Processing</span>
            </div>
            <div className="space-y-1 opacity-50">
              <div className="w-6 h-6 rounded-full bg-gray-200 text-gray-600 mx-auto flex items-center justify-center font-bold">3</div>
              <span>Dispatched</span>
            </div>
            <div className="space-y-1 opacity-50">
              <div className="w-6 h-6 rounded-full bg-gray-200 text-gray-600 mx-auto flex items-center justify-center font-bold">4</div>
              <span>Delivered</span>
            </div>
          </div>
        </div>

        {/* Delivery Details Summary Card */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          
          <div className="p-4 rounded-xl bg-gray-50 border border-gray-200 space-y-1.5">
            <h4 className="font-bold text-amber-800 uppercase tracking-wider flex items-center gap-1.5">
              <MapPin size={14} /> Delivery Destination
            </h4>
            <p className="text-gray-900 font-bold">{order.customerName}</p>
            <p className="text-gray-700">{order.deliveryAddress}</p>
            {order.landmark && <p className="text-gray-500">Landmark: {order.landmark}</p>}
            <p className="text-amber-800 pt-1 flex items-center gap-1 font-semibold">
              <Calendar size={12} /> Time: {order.deliveryTimeWindow}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-gray-50 border border-gray-200 space-y-1.5">
            <h4 className="font-bold text-amber-800 uppercase tracking-wider flex items-center gap-1.5">
              <Phone size={14} /> Contact Details
            </h4>
            <p className="text-gray-900 font-bold">{order.customerPhone}</p>
            <p className="text-gray-700">{order.customerEmail}</p>
            <p className="text-gray-500 pt-1">
              Payment: <strong className="text-gray-900">{order.paymentMethod}</strong> ({order.paymentStatus})
            </p>
          </div>

        </div>

        {/* Ordered Items Table */}
        <div className="border border-gray-200 rounded-xl overflow-hidden text-xs">
          <div className="bg-gray-100 p-3 font-bold text-gray-800 flex justify-between border-b border-gray-200">
            <span>Ordered Item(s)</span>
            <span>Subtotal</span>
          </div>
          <div className="p-3 space-y-2 max-h-40 overflow-y-auto bg-white">
            {order.items?.map((item, idx) => (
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

          <div className="bg-gray-50 p-3 border-t border-gray-200 space-y-1 font-bold">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal:</span>
              <span>GHS {order.subtotal?.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Delivery Fee:</span>
              <span>GHS {order.deliveryFee?.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm font-extrabold text-gray-900 pt-1 border-t border-gray-200">
              <span>Total Paid:</span>
              <span className="text-amber-800">GHS {order.totalAmount?.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
          <button
            onClick={handlePrint}
            className="w-full sm:w-auto btn-secondary py-3 px-5 text-xs font-semibold rounded-xl flex items-center justify-center gap-2"
          >
            <Printer size={16} /> Print Order Receipt
          </button>

          <button
            onClick={onContinueShopping}
            className="w-full sm:flex-1 btn-gold py-3 text-xs font-bold rounded-xl flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Continue Shopping</span>
            <ArrowRight size={16} />
          </button>
        </div>

      </div>
    </div>
  );
}
