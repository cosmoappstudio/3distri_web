-- Teklif formu minimum adet ayarı (site_settings.quote_min_quantity) ile uyumlu esnek doğrulama
ALTER TABLE quotes DROP CONSTRAINT IF EXISTS quotes_quantity_check;
ALTER TABLE quotes ADD CONSTRAINT quotes_quantity_check CHECK (quantity >= 1);

INSERT INTO site_settings (key, value) VALUES ('quote_min_quantity', '10')
ON CONFLICT (key) DO NOTHING;
