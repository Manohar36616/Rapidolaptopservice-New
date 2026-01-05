-- Clean up duplicate system settings
-- Remove legacy keys that were replaced by new ones with the same labels

-- 1. Remove 'service_fee' (Legacy) in favor of 'platform_fee' (New) if both exist or just standarize on 'platform_fee'
DELETE FROM system_settings WHERE key = 'service_fee';

-- 2. Remove 'company_email' (Legacy) in favor of 'support_email' (New)
DELETE FROM system_settings WHERE key = 'company_email';

-- 3. Remove 'company_phone' (Legacy) in favor of 'support_phone' (New)
DELETE FROM system_settings WHERE key = 'company_phone';

-- 4. Ensure consistent labels for the remaining keys
UPDATE system_settings SET label = 'Platform Service Fee', description = 'Base fee charged per booking (₹)' WHERE key = 'platform_fee';
UPDATE system_settings SET label = 'Support Email', description = 'Email displayed to customers' WHERE key = 'support_email';
UPDATE system_settings SET label = 'Support Phone', description = 'Contact number displayed to customers' WHERE key = 'support_phone';
