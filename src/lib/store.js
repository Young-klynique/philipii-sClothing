import { INITIAL_PRODUCTS } from '../data/initialProducts';
import { getSupabaseClient, isSupabaseConfigured } from './supabase';

const PRODUCTS_STORAGE_KEY = 'philipii_products_catalog_v2';
const ORDERS_STORAGE_KEY = 'philipii_customer_orders_v2';
const CART_STORAGE_KEY = 'philipii_customer_cart_v2';

const INITIAL_ORDERS = [
  {
    id: "ord-1001",
    orderNumber: "ORD-92841",
    customerName: "Sarah Jenkins",
    customerEmail: "sarah.j@example.com",
    customerPhone: "+233 24 123 4567",
    deliveryAddress: "Airport Residential Area, House No. 14",
    landmark: "Near Kotoka International Airport Gate 3",
    deliveryTimeWindow: "Morning (9 AM - 12 PM)",
    deliveryNotes: "Please call upon arrival at the security gate.",
    subtotal: 1890.00,
    deliveryFee: 50.00,
    totalAmount: 1940.00,
    paymentMethod: "Mobile Money",
    paymentStatus: "Paid",
    orderStatus: "Processing",
    createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
    items: [
      {
        id: "item-1",
        productId: "prod-1",
        title: "Philipii Seraphina Silk Evening Gown",
        size: "M",
        color: "Champagne Gold",
        quantity: 1,
        price: 1890.00
      }
    ]
  },
  {
    id: "ord-1002",
    orderNumber: "ORD-92842",
    customerName: "Amanda Williams",
    customerEmail: "amanda.w@example.com",
    customerPhone: "+233 55 987 6543",
    deliveryAddress: "Cantonments, 128 Circular Road",
    landmark: "Near Embassy Gardens",
    deliveryTimeWindow: "Afternoon (1 PM - 5 PM)",
    deliveryNotes: "Leave with front desk concierge if not home.",
    subtotal: 2150.00,
    deliveryFee: 50.00,
    totalAmount: 2200.00,
    paymentMethod: "Mobile Money",
    paymentStatus: "Paid",
    orderStatus: "Shipped",
    createdAt: new Date(Date.now() - 3600000 * 24).toISOString(),
    items: [
      {
        id: "item-2",
        productId: "prod-4",
        title: "Atelier Tailored Two-Piece Blazer Set",
        size: "S",
        color: "Obsidian Black",
        quantity: 1,
        price: 2150.00
      }
    ]
  }
];

class DataStore {
  constructor() {
    this.listeners = new Set();
    this.products = this.loadProducts();
    this.orders = this.loadOrders();
    this.cart = this.loadCart();
  }

  subscribe(callback) {
    this.listeners.add(callback);
    return () => this.listeners.delete(callback);
  }

  notify() {
    this.listeners.forEach(cb => cb());
  }

  loadProducts() {
    try {
      const saved = localStorage.getItem(PRODUCTS_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (err) {}
    localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(INITIAL_PRODUCTS));
    return INITIAL_PRODUCTS;
  }

  saveProducts(products) {
    this.products = products;
    try {
      localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(products));
    } catch (err) {}
    this.notify();
  }

  getProducts() {
    return this.products;
  }

  getProductById(id) {
    return this.products.find(p => p.id === id);
  }

  async addProduct(newProduct) {
    const productWithId = {
      ...newProduct,
      id: `prod-${Date.now()}`,
      rating: 5.0,
      isFeatured: newProduct.isFeatured ?? false,
      images: newProduct.images && newProduct.images.length > 0 
        ? newProduct.images 
        : ["https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=800&q=80"]
    };

    const updated = [productWithId, ...this.products];
    this.saveProducts(updated);

    if (isSupabaseConfigured()) {
      const supabase = getSupabaseClient();
      if (supabase) {
        try {
          await supabase.from('products').insert([{
            title: productWithId.title,
            category: productWithId.category,
            price: productWithId.price,
            original_price: productWithId.originalPrice,
            description: productWithId.description,
            material: productWithId.material,
            stock_quantity: productWithId.stockQuantity,
            available_sizes: productWithId.availableSizes,
            available_colors: productWithId.availableColors,
            is_featured: productWithId.isFeatured
          }]);
        } catch (err) {}
      }
    }

    return productWithId;
  }

  async updateProduct(id, updatedFields) {
    const updated = this.products.map(p => {
      if (p.id === id) {
        return { ...p, ...updatedFields };
      }
      return p;
    });
    this.saveProducts(updated);
  }

  async deleteProduct(id) {
    const updated = this.products.filter(p => p.id !== id);
    this.saveProducts(updated);
  }

  loadCart() {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return [];
  }

  saveCart(cart) {
    this.cart = cart;
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (e) {}
    this.notify();
  }

  getCart() {
    return this.cart;
  }

  addToCart(product, selectedSize, selectedColor, quantity = 1) {
    const existingIndex = this.cart.findIndex(
      item => item.product.id === product.id && item.size === selectedSize && item.color === selectedColor
    );

    let newCart = [...this.cart];
    if (existingIndex > -1) {
      newCart[existingIndex].quantity += quantity;
    } else {
      newCart.push({
        cartItemId: `cart-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
        product,
        size: selectedSize || product.availableSizes[0] || 'M',
        color: selectedColor || product.availableColors[0] || 'Default',
        quantity
      });
    }
    this.saveCart(newCart);
  }

  updateCartQuantity(cartItemId, newQuantity) {
    if (newQuantity <= 0) {
      this.removeFromCart(cartItemId);
      return;
    }
    const newCart = this.cart.map(item => item.cartItemId === cartItemId ? { ...item, quantity: newQuantity } : item);
    this.saveCart(newCart);
  }

  removeFromCart(cartItemId) {
    const newCart = this.cart.filter(item => item.cartItemId !== cartItemId);
    this.saveCart(newCart);
  }

  clearCart() {
    this.saveCart([]);
  }

  loadOrders() {
    try {
      const saved = localStorage.getItem(ORDERS_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (err) {}
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(INITIAL_ORDERS));
    return INITIAL_ORDERS;
  }

  saveOrders(orders) {
    this.orders = orders;
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch (err) {}
    this.notify();
  }

  getOrders() {
    return this.orders;
  }

  async createOrder(orderData) {
    const newOrder = {
      ...orderData,
      id: `ord-${Date.now()}`,
      orderNumber: `ORD-${Math.floor(10000 + Math.random() * 90000)}`,
      createdAt: new Date().toISOString(),
      orderStatus: 'Pending',
      paymentStatus: orderData.paymentMethod === 'Cash on Delivery' ? 'Pending' : 'Paid'
    };

    const updatedProducts = this.products.map(product => {
      const orderedItem = newOrder.items.find(i => i.productId === product.id);
      if (orderedItem) {
        const remainingStock = Math.max(0, product.stockQuantity - orderedItem.quantity);
        return { ...product, stockQuantity: remainingStock };
      }
      return product;
    });
    this.saveProducts(updatedProducts);

    const updatedOrders = [newOrder, ...this.orders];
    this.saveOrders(updatedOrders);
    this.clearCart();

    if (isSupabaseConfigured()) {
      const supabase = getSupabaseClient();
      if (supabase) {
        try {
          await supabase.from('orders').insert([{
            order_number: newOrder.orderNumber,
            customer_name: newOrder.customerName,
            customer_email: newOrder.customerEmail,
            customer_phone: newOrder.customerPhone,
            delivery_address: newOrder.deliveryAddress,
            landmark: newOrder.landmark,
            delivery_time_window: newOrder.deliveryTimeWindow,
            delivery_notes: newOrder.deliveryNotes,
            subtotal: newOrder.subtotal,
            delivery_fee: newOrder.deliveryFee,
            total_amount: newOrder.totalAmount,
            payment_method: newOrder.paymentMethod,
            payment_status: newOrder.paymentStatus,
            order_status: newOrder.orderStatus
          }]);
        } catch (e) {}
      }
    }

    return newOrder;
  }

  async updateOrderStatus(orderId, newStatus) {
    const updated = this.orders.map(o => o.id === orderId ? { ...o, orderStatus: newStatus } : o);
    this.saveOrders(updated);
  }
}

export const store = new DataStore();
