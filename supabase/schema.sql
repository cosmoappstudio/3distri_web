-- Run in Supabase SQL Editor

CREATE TABLE IF NOT EXISTS products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug VARCHAR UNIQUE NOT NULL,
  name VARCHAR NOT NULL,
  description TEXT,
  short_description VARCHAR(200),
  price_per_unit NUMERIC(10,2),
  min_order_quantity INTEGER DEFAULT 10,
  images TEXT[] DEFAULT '{}',
  materials TEXT[] DEFAULT '{}',
  colors TEXT[] DEFAULT '{}',
  category VARCHAR,
  tags TEXT[] DEFAULT '{}',
  is_published BOOLEAN DEFAULT false,
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS quotes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name VARCHAR NOT NULL,
  customer_email VARCHAR NOT NULL,
  company_name VARCHAR,
  phone VARCHAR,
  product_id UUID REFERENCES products(id),
  product_name VARCHAR NOT NULL,
  quantity INTEGER NOT NULL CHECK (quantity >= 1),
  material VARCHAR NOT NULL,
  color VARCHAR NOT NULL,
  infill_percentage INTEGER,
  layer_height VARCHAR,
  notes TEXT,
  stl_file_url VARCHAR,
  status VARCHAR DEFAULT 'pending'
    CHECK (status IN ('pending','reviewing','quoted','accepted','rejected')),
  admin_notes TEXT,
  quoted_price NUMERIC(10,2),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS site_settings (
  key VARCHAR PRIMARY KEY,
  value TEXT,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

INSERT INTO site_settings (key, value) VALUES
  ('hero_title', 'Sıradan Promosyonları Unutun. Markanıza Özel 3D Çözümlerle Tanışın!'),
  ('hero_subtitle', '3Distri, markanızın kimliğini yansıtan özel tasarım anahtarlıklar, kalemlikler, kartlıklar ve çok daha fazlasını yüksek kaliteli 3D baskı teknolojisiyle toptan üretiyor. Antalya''dan tüm Türkiye''ye, markanızı masalarda ve ceplerde kalıcı kılıyoruz.'),
  ('contact_email', 'info@3dprint.com'),
  ('contact_phone', '+90 XXX XXX XX XX'),
  ('whatsapp_number', '+90XXXXXXXXXX'),
  ('company_name', '3Distri'),
  ('company_address', 'Adres bilgisi'),
  ('quote_min_quantity', '10')
ON CONFLICT (key) DO NOTHING;

ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE quotes ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public products are viewable by everyone" ON products;
CREATE POLICY "Public products are viewable by everyone"
  ON products FOR SELECT USING (is_published = true);

DROP POLICY IF EXISTS "Anyone can create quotes" ON quotes;
CREATE POLICY "Anyone can create quotes"
  ON quotes FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Public can read site settings" ON site_settings;
CREATE POLICY "Public can read site settings"
  ON site_settings FOR SELECT USING (true);
