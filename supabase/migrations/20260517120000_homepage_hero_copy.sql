-- Ana sayfa hero metinleri — yalnızca mevcut anahtarları günceller (ON CONFLICT gerektirmez)
UPDATE site_settings
SET
  value =
    'Sıradan Promosyonları Unutun. Markanıza Özel 3D Çözümlerle Tanışın!',
  updated_at = NOW()
WHERE key = 'hero_title';

UPDATE site_settings
SET
  value =
    '3Distri, markanızın kimliğini yansıtan özel tasarım anahtarlıklar, kalemlikler, kartlıklar ve çok daha fazlasını yüksek kaliteli 3D baskı teknolojisiyle toptan üretiyor. Antalya''dan tüm Türkiye''ye, markanızı masalarda ve ceplerde kalıcı kılıyoruz.',
  updated_at = NOW()
WHERE key = 'hero_subtitle';
