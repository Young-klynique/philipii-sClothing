import React, { useState, useEffect } from 'react';
import Navbar from './components/customer/Navbar';
import HeroBanner from './components/customer/HeroBanner';
import CategoryRail from './components/customer/CategoryRail';
import ProductGrid from './components/customer/ProductGrid';
import ProductDetailModal from './components/customer/ProductDetailModal';
import CartDrawer from './components/customer/CartDrawer';
import CheckoutModal from './components/customer/CheckoutModal';
import OrderConfirmation from './components/customer/OrderConfirmation';
import OrderTrackerModal from './components/customer/OrderTrackerModal';
import VisualSearchModal from './components/customer/VisualSearchModal';
import Footer from './components/customer/Footer';

// Admin Components
import AdminDashboard from './components/admin/AdminDashboard';
import ProductManager from './components/admin/ProductManager';
import OrderManager from './components/admin/OrderManager';
import SupabaseSettings from './components/admin/SupabaseSettings';

import { store } from './lib/store';
import { LayoutDashboard, Package, ShoppingBag, Database, ArrowLeft, CheckCircle2, Lock, ShieldAlert, LogOut, KeyRound } from 'lucide-react';

const ADMIN_DEFAULT_PASSWORD = 'philipii2026';

export default function App() {
  // Store reactive state
  const [products, setProducts] = useState(store.getProducts());
  const [orders, setOrders] = useState(store.getOrders());
  const [cart, setCart] = useState(store.getCart());

  // Navigation & View mode state (/admin path routing)
  const [viewMode, setViewMode] = useState('customer'); // 'customer' or 'admin'
  const [adminTab, setAdminTab] = useState('dashboard'); // 'dashboard', 'products', 'orders', 'supabase'
  
  // Admin Authentication State
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(() => {
    return sessionStorage.getItem('philipii_admin_authenticated') === 'true';
  });
  const [inputPassword, setInputPassword] = useState('');
  const [authError, setAuthError] = useState('');

  // Check URL pathname for /admin route access (e.g. http://192.168.0.25:5173/admin or http://localhost:5173/admin)
  useEffect(() => {
    const handleLocationChange = () => {
      const path = window.location.pathname.toLowerCase();
      const search = window.location.search.toLowerCase();
      const hash = window.location.hash.toLowerCase();

      if (path.includes('/admin') || search.includes('admin') || hash.includes('admin')) {
        setViewMode('admin');
      } else {
        setViewMode('customer');
      }
    };

    handleLocationChange();

    window.addEventListener('popstate', handleLocationChange);
    return () => window.removeEventListener('popstate', handleLocationChange);
  }, []);

  // Customer UI states
  const [selectedCategory, setSelectedCategory] = useState('All Items');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null); // Detail modal product
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isOrderTrackerOpen, setIsOrderTrackerOpen] = useState(false);
  const [isVisualSearchOpen, setIsVisualSearchOpen] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState(null);
  const [toastMessage, setToastMessage] = useState('');

  // Subscribe to store updates
  useEffect(() => {
    const unsubscribe = store.subscribe(() => {
      setProducts(store.getProducts());
      setOrders(store.getOrders());
      setCart(store.getCart());
    });
    return unsubscribe;
  }, []);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3000);
  };

  // Filtered Products for Customer Grid
  const filteredProducts = products.filter((product) => {
    const matchesCategory = selectedCategory === 'All Items' || product.category === selectedCategory;
    const matchesSearch = searchQuery.trim() === '' || 
      product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (product.material && product.material.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  // Grouped collection lists for Philipii's Clothing Horizontal Category Rails
  const eveningGownsList = products.filter(p => p.category === 'Evening Gowns');
  const dressesList = products.filter(p => p.category === 'Dresses');
  const twoPieceList = products.filter(p => p.category === 'Two-Piece Sets');
  const summerList = products.filter(p => p.category === 'Summer Collection');

  // Cart actions
  const handleAddToCart = (product, size, color, quantity) => {
    store.addToCart(product, size, color, quantity);
    setIsCartOpen(true);
    showToast(`Added "${product.title}" to cart!`);
  };

  const handleQuickAddToCart = (product) => {
    store.addToCart(product, product.availableSizes?.[0] || 'M', product.availableColors?.[0] || 'Default', 1);
    setIsCartOpen(true);
    showToast(`Added "${product.title}" to cart!`);
  };

  const handleUpdateCartQuantity = (cartItemId, newQty) => {
    store.updateCartQuantity(cartItemId, newQty);
  };

  const handleRemoveFromCart = (cartItemId) => {
    store.removeFromCart(cartItemId);
  };

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleSubmitOrder = async (orderData) => {
    const newOrder = await store.createOrder(orderData);
    setIsCheckoutOpen(false);
    setConfirmedOrder(newOrder);
    showToast(`Order ${newOrder.orderNumber} placed successfully!`);
  };

  // Admin Login Handler
  const handleAdminLogin = (e) => {
    e.preventDefault();
    if (inputPassword === ADMIN_DEFAULT_PASSWORD) {
      setIsAdminAuthenticated(true);
      sessionStorage.setItem('philipii_admin_authenticated', 'true');
      setAuthError('');
      setInputPassword('');
      showToast('Admin Access Granted!');
    } else {
      setAuthError('Incorrect Password! Access Denied.');
    }
  };

  const handleAdminLogout = () => {
    setIsAdminAuthenticated(false);
    sessionStorage.removeItem('philipii_admin_authenticated');
    window.history.pushState({}, '', '/');
    setViewMode('customer');
    showToast('Admin Portal Locked.');
  };

  const navigateToCustomerStore = () => {
    window.history.pushState({}, '', '/');
    setViewMode('customer');
  };

  // Admin CRUD actions
  const handleAddProduct = async (productData) => {
    await store.addProduct(productData);
    showToast('New dress added to catalog!');
  };

  const handleUpdateProduct = async (id, updatedFields) => {
    await store.updateProduct(id, updatedFields);
    showToast('Dress details updated!');
  };

  const handleDeleteProduct = async (id) => {
    await store.deleteProduct(id);
    showToast('Dress deleted from catalog.');
  };

  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    await store.updateOrderStatus(orderId, newStatus);
    showToast(`Order status updated to "${newStatus}"`);
  };

  const isMainLanding = selectedCategory === 'All Items' && searchQuery.trim() === '';

  return (
    <div className="min-h-screen w-full bg-white text-gray-900 flex flex-col items-stretch font-sans selection:bg-amber-400 selection:text-black">
      
      {/* Action Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-zinc-900 border border-amber-500/50 text-amber-300 px-4 py-3 rounded-xl shadow-2xl flex items-center gap-2.5 text-xs font-bold animate-fade-in">
          <CheckCircle2 size={16} className="text-amber-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* ===================================================================== */}
      {/* 1. CUSTOMER STOREFRONT VIEW (NO PUBLIC ADMIN LINK)                    */}
      {/* ===================================================================== */}
      {viewMode === 'customer' ? (
        <div className="w-full flex flex-col items-stretch flex-1 bg-white text-gray-900">
          <Navbar
            cartCount={cart.reduce((acc, i) => acc + i.quantity, 0)}
            onOpenCart={() => setIsCartOpen(true)}
            onOpenOrderTracker={() => setIsOrderTrackerOpen(true)}
            onOpenVisualSearch={() => setIsVisualSearchOpen(true)}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
          />

          {isMainLanding && (
            <HeroBanner 
              onExplore={() => {
                const catalogEl = document.getElementById('catalog');
                if (catalogEl) catalogEl.scrollIntoView({ behavior: 'smooth' });
              }} 
            />
          )}

          {/* FASHION NOVA STYLE HORIZONTAL CATEGORY RAILS (MAIN LANDING ONLY) */}
          {isMainLanding && (
            <div className="w-full space-y-2">
              <CategoryRail
                title="Trending Evening Gowns"
                subtitle="Red Carpet & Formal Couture"
                products={eveningGownsList}
                onSelectProduct={(p) => setSelectedProduct(p)}
                onQuickAddToCart={handleQuickAddToCart}
                onViewCategory={() => setSelectedCategory('Evening Gowns')}
              />

              <CategoryRail
                title="Boutique Dresses"
                subtitle="Chic Midi & Wrap Silhouettes"
                products={dressesList}
                onSelectProduct={(p) => setSelectedProduct(p)}
                onQuickAddToCart={handleQuickAddToCart}
                onViewCategory={() => setSelectedCategory('Dresses')}
              />

              <CategoryRail
                title="Two-Piece Sets & Blazers"
                subtitle="Tailored Power Dressing"
                products={twoPieceList}
                onSelectProduct={(p) => setSelectedProduct(p)}
                onQuickAddToCart={handleQuickAddToCart}
                onViewCategory={() => setSelectedCategory('Two-Piece Sets')}
              />

              <CategoryRail
                title="Summer Collection"
                subtitle="Breezy Floral & Chiffon"
                products={summerList}
                onSelectProduct={(p) => setSelectedProduct(p)}
                onQuickAddToCart={handleQuickAddToCart}
                onViewCategory={() => setSelectedCategory('Summer Collection')}
              />
            </div>
          )}

          {/* FULL DEDICATED CATALOG / COLLECTION PAGE GRID */}
          <div className="w-full">
            <ProductGrid
              products={filteredProducts}
              onSelectProduct={(product) => setSelectedProduct(product)}
              onQuickAddToCart={handleQuickAddToCart}
              selectedCategory={selectedCategory}
              searchQuery={searchQuery}
              onClearFilters={() => {
                setSelectedCategory('All Items');
                setSearchQuery('');
              }}
            />
          </div>

          <Footer />

          {/* Customer Modals & Drawers */}
          {selectedProduct && (
            <ProductDetailModal
              product={selectedProduct}
              onClose={() => setSelectedProduct(null)}
              onAddToCart={handleAddToCart}
              onBuyNow={() => {
                handleAddToCart(selectedProduct, selectedProduct.availableSizes?.[0] || 'M', selectedProduct.availableColors?.[0] || 'Default', 1);
                setSelectedProduct(null);
                setIsCheckoutOpen(true);
              }}
            />
          )}

          <CartDrawer
            isOpen={isCartOpen}
            onClose={() => setIsCartOpen(false)}
            cart={cart}
            onUpdateQuantity={handleUpdateCartQuantity}
            onRemoveItem={handleRemoveFromCart}
            onProceedToCheckout={handleProceedToCheckout}
          />

          <CheckoutModal
            isOpen={isCheckoutOpen}
            onClose={() => setIsCheckoutOpen(false)}
            cart={cart}
            onPlaceOrder={handleSubmitOrder}
          />

          <OrderTrackerModal
            isOpen={isOrderTrackerOpen}
            onClose={() => setIsOrderTrackerOpen(false)}
            orders={orders}
          />

          <VisualSearchModal
            isOpen={isVisualSearchOpen}
            onClose={() => setIsVisualSearchOpen(false)}
            onSearchByCategory={(cat) => {
              setSelectedCategory(cat);
              const catalogEl = document.getElementById('catalog');
              if (catalogEl) catalogEl.scrollIntoView({ behavior: 'smooth' });
            }}
          />

          {confirmedOrder && (
            <OrderConfirmation
              order={confirmedOrder}
              onClose={() => setConfirmedOrder(null)}
              onContinueShopping={() => setConfirmedOrder(null)}
            />
          )}
        </div>
      ) : (
        /* ===================================================================== */
        /* 2. SECURE ADMIN MANAGEMENT PORTAL VIEW (/admin PATH ROUTE)            */
        /* ===================================================================== */
        !isAdminAuthenticated ? (
          /* ADMIN LOGIN GATEKEEPER SCREEN */
          <div className="min-h-screen w-full bg-zinc-950 text-white flex items-center justify-center p-4">
            <div className="w-full max-w-md bg-zinc-900 border border-amber-500/40 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6">
              
              <div className="text-center space-y-2">
                <div className="w-16 h-16 rounded-full bg-amber-500/10 border border-amber-500/40 text-amber-400 mx-auto flex items-center justify-center animate-pulse">
                  <Lock size={32} />
                </div>

                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-amber-400 bg-amber-950/80 px-2.5 py-1 rounded-full border border-amber-500/30 inline-block">
                  Protected Management Portal
                </span>

                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  Philipii's Clothing
                </h2>
                <p className="text-xs text-zinc-400 font-mono">
                  Route: /admin
                </p>
                <p className="text-xs text-zinc-400">
                  Enter your admin authorization password to access inventory and orders.
                </p>
              </div>

              <form onSubmit={handleAdminLogin} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                    <KeyRound size={14} className="text-amber-400" /> Admin Security Password
                  </label>
                  <input
                    type="password"
                    required
                    value={inputPassword}
                    onChange={(e) => setInputPassword(e.target.value)}
                    placeholder="Enter security key..."
                    className="w-full bg-zinc-950 border border-zinc-800 focus:border-amber-400 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-600 focus:outline-none transition-all"
                  />
                  {authError && (
                    <p className="text-xs text-red-400 font-bold mt-2 flex items-center gap-1">
                      <ShieldAlert size={14} /> {authError}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full btn-gold py-3 text-xs font-bold uppercase tracking-wider rounded-xl flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                >
                  <Lock size={15} />
                  <span>Log In to Admin Portal</span>
                </button>
              </form>

              <div className="pt-4 border-t border-zinc-800 text-center">
                <button
                  onClick={navigateToCustomerStore}
                  className="text-xs text-zinc-400 hover:text-white transition-colors flex items-center justify-center gap-1 mx-auto cursor-pointer"
                >
                  <ArrowLeft size={14} /> Return to Customer Storefront
                </button>
              </div>

            </div>
          </div>
        ) : (
          /* AUTHENTICATED ADMIN PORTAL */
          <div className="w-full flex flex-col items-center bg-zinc-950 text-zinc-100 min-h-screen">
            {/* Admin Header Navigation */}
            <header className="bg-zinc-950 border-b border-amber-500/30 sticky top-0 z-40 w-full">
              <div className="section-container">
                <div className="flex items-center justify-between h-20 gap-4">
                  
                  {/* Admin Title */}
                  <div className="flex items-center gap-3">
                    <div className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
                      <span className="gold-gradient-text">Philipii's</span>
                      <span className="text-xs font-sans uppercase tracking-widest text-amber-300 bg-amber-950/80 px-2 py-0.5 rounded border border-amber-500/40">
                        /admin
                      </span>
                    </div>
                  </div>

                  {/* Tab Controls */}
                  <div className="hidden md:flex items-center gap-2 bg-zinc-900/90 p-1.5 rounded-xl border border-zinc-800">
                    <button
                      onClick={() => setAdminTab('dashboard')}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                        adminTab === 'dashboard'
                          ? 'bg-amber-400 text-zinc-950 shadow-md font-bold'
                          : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      <LayoutDashboard size={14} /> Overview
                    </button>

                    <button
                      onClick={() => setAdminTab('products')}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                        adminTab === 'products'
                          ? 'bg-amber-400 text-zinc-950 shadow-md font-bold'
                          : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      <Package size={14} /> Dress Catalog ({products.length})
                    </button>

                    <button
                      onClick={() => setAdminTab('orders')}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                        adminTab === 'orders'
                          ? 'bg-amber-400 text-zinc-950 shadow-md font-bold'
                          : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      <ShoppingBag size={14} /> Deliveries & Orders ({orders.length})
                    </button>
                  </div>

                  {/* Lock / Logout Admin Portal button */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleAdminLogout}
                      className="bg-red-950/80 border border-red-500/40 text-red-300 hover:bg-red-900 text-xs py-2 px-3.5 rounded-xl flex items-center gap-1.5 cursor-pointer transition-colors"
                      title="Lock Admin Portal & Logout"
                    >
                      <LogOut size={15} />
                      <span>Lock Portal</span>
                    </button>

                    <button
                      onClick={navigateToCustomerStore}
                      className="btn-secondary text-xs py-2 px-3.5 rounded-xl flex items-center gap-1.5 cursor-pointer"
                    >
                      <ArrowLeft size={15} />
                      <span className="hidden sm:inline">Back to Customer Store</span>
                    </button>
                  </div>

                </div>
              </div>
            </header>

            {/* Admin Body View */}
            <main className="section-container py-8 w-full">
              {adminTab === 'dashboard' && (
                <AdminDashboard 
                  products={products} 
                  orders={orders} 
                  onNavigateTab={(tab) => setAdminTab(tab)} 
                />
              )}

              {adminTab === 'products' && (
                <ProductManager
                  products={products}
                  onAddProduct={handleAddProduct}
                  onUpdateProduct={handleUpdateProduct}
                  onDeleteProduct={handleDeleteProduct}
                />
              )}

              {adminTab === 'orders' && (
                <OrderManager
                  orders={orders}
                  onUpdateStatus={handleUpdateOrderStatus}
                />
              )}

              {adminTab === 'supabase' && (
                <SupabaseSettings />
              )}
            </main>
          </div>
        )
      )}

    </div>
  );
}
