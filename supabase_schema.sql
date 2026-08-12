-- =====================================================================
-- Philipii's Clothing - Supabase Database Setup & Schema Script
-- Run this script in your Supabase SQL Editor to set up all tables!
-- =====================================================================

-- 1. Create PRODUCTS table
CREATE TABLE IF NOT EXISTS public.products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    original_price DECIMAL(10,2),
    description TEXT,
    material VARCHAR(255),
    stock_quantity INT NOT NULL DEFAULT 10,
    available_sizes TEXT[] DEFAULT ARRAY['S', 'M', 'L', 'XL'],
    available_colors TEXT[] DEFAULT ARRAY['Black', 'Emerald', 'Champagne', 'Rose'],
    is_featured BOOLEAN DEFAULT FALSE,
    status VARCHAR(50) DEFAULT 'published',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Create PRODUCT_IMAGES table for multi-photo support per dress
CREATE TABLE IF NOT EXISTS public.product_images (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id UUID REFERENCES public.products(id) ON DELETE CASCADE,
    image_url TEXT NOT NULL,
    display_order INT DEFAULT 0,
    is_cover BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. Create ORDERS table for customer delivery details & status
CREATE TABLE IF NOT EXISTS public.orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_number VARCHAR(50) UNIQUE NOT NULL,
    customer_name VARCHAR(255) NOT NULL,
    customer_email VARCHAR(255) NOT NULL,
    customer_phone VARCHAR(50) NOT NULL,
    delivery_address TEXT NOT NULL,
    landmark TEXT,
    delivery_time_window VARCHAR(100),
    delivery_notes TEXT,
    subtotal DECIMAL(10,2) NOT NULL,
    delivery_fee DECIMAL(10,2) DEFAULT 50.00,
    total_amount DECIMAL(10,2) NOT NULL,
    payment_method VARCHAR(50) NOT NULL DEFAULT 'Mobile Money',
    payment_status VARCHAR(50) DEFAULT 'Pending',
    order_status VARCHAR(50) DEFAULT 'Pending', -- Pending, Processing, Shipped, Delivered, Cancelled
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. Create ORDER_ITEMS table
CREATE TABLE IF NOT EXISTS public.order_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id UUID REFERENCES public.orders(id) ON DELETE CASCADE,
    product_id UUID REFERENCES public.products(id) ON DELETE SET NULL,
    product_title VARCHAR(255) NOT NULL,
    selected_size VARCHAR(20),
    selected_color VARCHAR(50),
    quantity INT NOT NULL DEFAULT 1,
    price_per_unit DECIMAL(10,2) NOT NULL,
    subtotal DECIMAL(10,2) NOT NULL
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;

-- Allow public read access to products & product images
CREATE POLICY "Allow public read access to products" ON public.products FOR SELECT USING (true);
CREATE POLICY "Allow public read access to product_images" ON public.product_images FOR SELECT USING (true);

-- Allow public to insert orders during checkout
CREATE POLICY "Allow public order placement" ON public.orders FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public order items creation" ON public.order_items FOR INSERT WITH CHECK (true);

-- Allow public read of orders by order_number for order tracking
CREATE POLICY "Allow order tracking by order_number" ON public.orders FOR SELECT USING (true);

-- Seed initial products for Philipii's Clothing (GHS Currency)
INSERT INTO public.products (title, category, price, original_price, description, material, stock_quantity, available_sizes, available_colors, is_featured)
VALUES 
('Philipii Seraphina Silk Evening Gown', 'Evening Gowns', 1890.00, 2400.00, 'Floor-length pure silk gown featuring a draped cowl neckline, side slit, and cross-back straps.', '100% Mulberry Silk', 12, ARRAY['XS', 'S', 'M', 'L', 'XL'], ARRAY['Champagne Gold', 'Emerald Green', 'Midnight Black'], true),
('Royal Velvet Wrap Boutique Dress', 'Dresses', 1450.00, 1750.00, 'Lush plush velvet wrap dress with romantic bell sleeves and adjustable sash waist.', 'Luxury Stretch Velvet', 8, ARRAY['S', 'M', 'L', 'XL'], ARRAY['Burgundy Wine', 'Navy Blue', 'Deep Forest Green'], true),
('Celestial Floral Tiered Summer Dress', 'Summer Collection', 1280.00, 1500.00, 'Breezy tiered midi dress with hand-painted floral motifs and smocked bodice.', 'Chiffon & Cotton Lining', 15, ARRAY['XS', 'S', 'M', 'L'], ARRAY['Blush Floral', 'Pastel Lavender', 'Cream Ivory'], true),
('Atelier Tailored Two-Piece Blazer Set', 'Two-Piece Sets', 2150.00, 2600.00, 'Structured double-breasted blazer with gilded buttons and wide-leg trousers.', 'Wool Crepe Blend', 6, ARRAY['S', 'M', 'L'], ARRAY['Obsidian Black', 'Snow White', 'Sand Camel'], true);
