import React from 'react';
import { DollarSign, Package, ShoppingCart, AlertTriangle, TrendingUp, Sparkles } from 'lucide-react';

export default function AdminDashboard({ products, orders, onNavigateTab }) {
  const totalRevenue = orders.reduce((acc, o) => acc + (o.totalAmount || 0), 0);
  const totalOrdersCount = orders.length;
  const pendingOrdersCount = orders.filter(o => o.orderStatus === 'Pending' || o.orderStatus === 'Processing').length;
  const activeProductsCount = products.length;
  const lowStockProducts = products.filter(p => p.stockQuantity <= 5);

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-[#1D170B] via-[#2A210F] to-[#1D170B] border border-amber-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold uppercase tracking-wider mb-2">
            <Sparkles size={13} /> Philipii's Clothing Portal
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-white">
            Admin Overview & Analytics
          </h1>
          <p className="text-zinc-300 text-xs mt-1">
            Real-time management dashboard for dresses, inventory stock, and customer deliveries.
          </p>
        </div>

        <button
          onClick={() => onNavigateTab('products')}
          className="btn-gold text-xs px-4 py-3 rounded-xl font-bold shrink-0 cursor-pointer"
        >
          + Add New Dress
        </button>
      </div>

      {/* Metrics Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Total Revenue */}
        <div className="p-5 rounded-xl bg-zinc-900/90 border border-zinc-800 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Total Sales</span>
            <div className="w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center">
              <DollarSign size={18} />
            </div>
          </div>
          <p className="text-2xl font-serif font-bold text-amber-700 mt-1">
        GHS {totalRevenue.toFixed(2)}
      </p>
          <p className="text-[11px] text-emerald-400 flex items-center gap-1">
            <TrendingUp size={12} /> Live earnings from orders
          </p>
        </div>

        {/* Total Orders */}
        <div 
          onClick={() => onNavigateTab('orders')}
          className="p-5 rounded-xl bg-zinc-900/90 border border-zinc-800 space-y-2 cursor-pointer hover:border-amber-500/40 transition-all"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Customer Orders</span>
            <div className="w-9 h-9 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center">
              <ShoppingCart size={18} />
            </div>
          </div>
          <p className="text-2xl font-bold text-white">{totalOrdersCount}</p>
          <p className="text-[11px] text-amber-300">
            {pendingOrdersCount} order(s) awaiting delivery dispatch
          </p>
        </div>

        {/* Total Catalog Items */}
        <div 
          onClick={() => onNavigateTab('products')}
          className="p-5 rounded-xl bg-zinc-900/90 border border-zinc-800 space-y-2 cursor-pointer hover:border-amber-500/40 transition-all"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Dress Catalog</span>
            <div className="w-9 h-9 rounded-lg bg-blue-500/10 border border-blue-500/30 text-blue-400 flex items-center justify-center">
              <Package size={18} />
            </div>
          </div>
          <p className="text-2xl font-bold text-white">{activeProductsCount} Dresses</p>
          <p className="text-[11px] text-zinc-400">Active catalog listings</p>
        </div>

        {/* Low Stock Alert */}
        <div className="p-5 rounded-xl bg-zinc-900/90 border border-zinc-800 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Low Stock Warning</span>
            <div className="w-9 h-9 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-400 flex items-center justify-center">
              <AlertTriangle size={18} />
            </div>
          </div>
          <p className="text-2xl font-bold text-rose-400">{lowStockProducts.length} Items</p>
          <p className="text-[11px] text-zinc-400">Require restock soon</p>
        </div>

      </div>

      {/* Quick Recent Activity Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Recent Orders List */}
        <div className="p-5 rounded-2xl bg-zinc-900/80 border border-zinc-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-lg font-bold text-white">Recent Customer Orders</h3>
            <button 
              onClick={() => onNavigateTab('orders')}
              className="text-xs font-medium text-amber-400 hover:underline"
            >
              View All Orders
            </button>
          </div>

          <div className="space-y-3">
            {orders.slice(0, 4).map((order) => (
              <div key={order.id} className="p-3 rounded-xl bg-zinc-950 border border-zinc-800/80 flex items-center justify-between text-xs">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-amber-300">{order.orderNumber}</span>
                    <span className="text-white font-medium">• {order.customerName}</span>
                  </div>
                  <p className="text-zinc-400 text-[11px] truncate max-w-xs">{order.deliveryAddress}</p>
                </div>
                <div className="text-right">
                  <span className="font-bold text-white">${order.totalAmount?.toFixed(2)}</span>
                  <span className="block text-[10px] text-amber-400 font-semibold">{order.orderStatus}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Low Inventory Alerts List */}
        <div className="p-5 rounded-2xl bg-zinc-900/80 border border-zinc-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-lg font-bold text-white">Inventory Stock Status</h3>
            <button 
              onClick={() => onNavigateTab('products')}
              className="text-xs font-medium text-amber-400 hover:underline"
            >
              Manage Stock
            </button>
          </div>

          <div className="space-y-3">
            {products.slice(0, 4).map((product) => {
              const isLow = product.stockQuantity <= 5;
              return (
                <div key={product.id} className="p-3 rounded-xl bg-zinc-950 border border-zinc-800/80 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-3">
                    <img 
                      src={product.images?.[0] || 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=800&q=80'} 
                      alt={product.title} 
                      className="w-10 h-10 object-cover rounded-lg"
                    />
                    <div>
                      <h4 className="font-semibold text-white truncate max-w-[180px]">{product.title}</h4>
                      <p className="text-zinc-400 text-[11px]">${product.price?.toFixed(2)}</p>
                    </div>
                  </div>
                  <div>
                    <span className={`px-2.5 py-1 rounded-md text-xs font-bold ${
                      isLow ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30' : 'bg-emerald-500/15 text-emerald-300'
                    }`}>
                      {product.stockQuantity} items in stock
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
