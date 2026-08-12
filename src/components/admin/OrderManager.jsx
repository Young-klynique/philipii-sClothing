import React, { useState } from 'react';
import { Truck, MapPin, Phone, Mail, Clock, Eye, CheckCircle2, MessageSquare, Filter, Package } from 'lucide-react';

export default function OrderManager({ orders, onUpdateStatus }) {
  const [selectedStatusFilter, setSelectedStatusFilter] = useState('All');
  const [selectedOrder, setSelectedOrder] = useState(null);

  const statuses = ['All', 'Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];

  const filteredOrders = selectedStatusFilter === 'All'
    ? orders
    : orders.filter(o => o.orderStatus === selectedStatusFilter);

  return (
    <div className="space-y-6">
      {/* Header & Filter Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-zinc-800">
        <div>
          <h2 className="font-serif text-2xl font-bold text-white">Customer Deliveries & Orders</h2>
          <p className="text-xs text-zinc-400">
            View customer delivery addresses, contact numbers, landmarks, and update dispatch progress.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto">
          <Filter size={14} className="text-zinc-500 mr-1" />
          {statuses.map(st => (
            <button
              key={st}
              onClick={() => setSelectedStatusFilter(st)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                selectedStatusFilter === st
                  ? 'bg-amber-400 text-zinc-950 font-bold'
                  : 'bg-zinc-900 text-zinc-400 border border-zinc-800 hover:text-white'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Orders Table */}
      <div className="border border-zinc-800 rounded-2xl overflow-hidden bg-zinc-900/60 shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-zinc-300">
            <thead className="bg-zinc-950 text-amber-400 uppercase tracking-wider font-bold border-b border-zinc-800">
              <tr>
                <th className="p-4">Order ID & Date</th>
                <th className="p-4">Customer Name & Contact</th>
                <th className="p-4">Delivery Location</th>
                <th className="p-4">Amount</th>
                <th className="p-4">Delivery Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/80">
              {filteredOrders.map((order) => {
                const formattedPhone = order.customerPhone ? order.customerPhone.replace(/[^0-9+]/g, '') : '';
                const whatsappUrl = `https://wa.me/${formattedPhone}?text=${encodeURIComponent(`Hello ${order.customerName}, this is Philipii's Clothing regarding your order ${order.orderNumber}.`)}`;

                return (
                  <tr key={order.id} className="hover:bg-zinc-800/40 transition-colors">
                    <td className="p-4">
                      <span className="font-mono font-bold text-amber-300 text-sm">{order.orderNumber}</span>
                      <p className="text-[11px] text-zinc-400">
                        {new Date(order.createdAt).toLocaleDateString()} {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </td>

                    <td className="p-4 space-y-0.5">
                      <p className="font-bold text-white text-sm">{order.customerName}</p>
                      <p className="text-[11px] text-zinc-300 flex items-center gap-1">
                        <Phone size={12} className="text-amber-400" /> {order.customerPhone}
                      </p>
                      <p className="text-[11px] text-zinc-400 truncate max-w-[150px]">{order.customerEmail}</p>
                    </td>

                    <td className="p-4 space-y-0.5 max-w-[220px]">
                      <p className="font-medium text-white line-clamp-1">{order.deliveryAddress}</p>
                      {order.landmark && (
                        <p className="text-[11px] text-amber-300/90 truncate">Landmark: {order.landmark}</p>
                      )}
                      <p className="text-[10px] text-zinc-400 flex items-center gap-1">
                        <Clock size={11} /> {order.deliveryTimeWindow}
                      </p>
                    </td>

                    <td className="p-4">
                      <span className="font-bold text-white text-sm">GHS {order.totalAmount?.toFixed(2)}</span>
                      <span className="block text-[10px] text-zinc-400">{order.paymentMethod} ({order.paymentStatus})</span>
                    </td>

                    <td className="p-4">
                      <select
                        value={order.orderStatus}
                        onChange={(e) => onUpdateStatus(order.id, e.target.value)}
                        className={`text-xs font-bold px-2.5 py-1 rounded-lg border bg-zinc-950 cursor-pointer focus:outline-none ${
                          order.orderStatus === 'Delivered' ? 'text-emerald-300 border-emerald-500/40' :
                          order.orderStatus === 'Shipped' ? 'text-blue-300 border-blue-500/40' :
                          order.orderStatus === 'Processing' ? 'text-amber-300 border-amber-500/40' :
                          'text-zinc-300 border-zinc-700'
                        }`}
                      >
                        <option value="Pending">Pending</option>
                        <option value="Processing">Processing</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>

                    <td className="p-4 text-right space-x-2">
                      {/* WhatsApp quick contact */}
                      {formattedPhone && (
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 p-2 rounded-lg bg-emerald-950 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-600 hover:text-white transition-colors"
                          title="Contact Customer via WhatsApp"
                        >
                          <MessageSquare size={14} />
                        </a>
                      )}

                      <button
                        onClick={() => setSelectedOrder(order)}
                        className="p-2 rounded-lg bg-zinc-800 text-amber-300 hover:bg-amber-400 hover:text-black transition-colors"
                        title="View Full Delivery Receipt"
                      >
                        <Eye size={14} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Expanded Order Detail Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-2xl bg-zinc-950 border border-amber-500/40 rounded-2xl p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
              <div>
                <span className="font-mono text-sm font-bold text-amber-300">{selectedOrder.orderNumber}</span>
                <h3 className="font-serif text-xl font-bold text-white">Delivery Order Breakdown</h3>
              </div>
              <button 
                onClick={() => setSelectedOrder(null)}
                className="text-zinc-400 hover:text-white p-1"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs">
              <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 space-y-1">
                <h4 className="font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1">
                  <MapPin size={13} /> Delivery Destination
                </h4>
                <p className="text-white font-semibold">{selectedOrder.customerName}</p>
                <p className="text-zinc-300">{selectedOrder.deliveryAddress}</p>
                {selectedOrder.landmark && <p className="text-zinc-400">Landmark: {selectedOrder.landmark}</p>}
                {selectedOrder.deliveryNotes && (
                  <p className="text-amber-300 italic pt-1">Driver Note: "{selectedOrder.deliveryNotes}"</p>
                )}
              </div>

              <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 space-y-1">
                <h4 className="font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1">
                  <Phone size={13} /> Customer Contact
                </h4>
                <p className="text-white font-semibold">{selectedOrder.customerPhone}</p>
                <p className="text-zinc-300">{selectedOrder.customerEmail}</p>
                <p className="text-zinc-400 pt-1">Preferred Slot: {selectedOrder.deliveryTimeWindow}</p>
              </div>
            </div>

            <div className="border border-zinc-800 rounded-xl p-3 bg-zinc-900 text-xs space-y-2">
              <h4 className="font-bold text-white uppercase tracking-wider">Ordered Items</h4>
              {selectedOrder.items?.map((item, idx) => (
                <div key={idx} className="flex justify-between text-zinc-300">
                  <span>{item.title} (Size: {item.size}, Color: {item.color}) x {item.quantity}</span>
                  <span className="font-bold text-white">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
              <div className="pt-2 border-t border-zinc-800 flex justify-between font-bold text-sm text-white">
                <span>Total Amount:</span>
                <span className="text-amber-400">GHS {selectedOrder.totalAmount?.toFixed(2)}</span>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setSelectedOrder(null)}
                className="btn-gold text-xs py-2 px-5 rounded-lg"
              >
                Close Modal
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
