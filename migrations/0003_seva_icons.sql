-- Seva cards on the homepage reuse the existing donation categories, which
-- already drive /donate and the payment routes. They only needed an icon.
ALTER TABLE donation_categories ADD COLUMN IF NOT EXISTS icon text;
