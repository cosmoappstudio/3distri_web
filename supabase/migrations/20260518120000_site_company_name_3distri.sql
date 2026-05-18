-- Footer ve vitrin için şirket adı
UPDATE site_settings
SET value = '3Distri', updated_at = NOW()
WHERE key = 'company_name';
