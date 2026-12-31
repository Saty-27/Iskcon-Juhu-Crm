-- Homepage reconstruction: dynamic navigation, footer link columns, video
-- duration badge and the extra site-settings fields the header/footer need.
-- Written by hand and fully idempotent: drizzle-kit 0.30.x cannot introspect
-- PostgreSQL 19 serial primary keys, so `push` is not usable locally.

ALTER TABLE videos ADD COLUMN IF NOT EXISTS duration text;

ALTER TABLE site_settings ADD COLUMN IF NOT EXISTS donate_text text NOT NULL DEFAULT 'Donate Now';
ALTER TABLE site_settings ADD COLUMN IF NOT EXISTS donate_link text NOT NULL DEFAULT '/donate';
ALTER TABLE site_settings ADD COLUMN IF NOT EXISTS search_placeholder text NOT NULL DEFAULT 'Search the site';
ALTER TABLE site_settings ADD COLUMN IF NOT EXISTS copyright_text text NOT NULL DEFAULT 'ISKCON Juhu. All Rights Reserved.';

CREATE TABLE IF NOT EXISTS nav_links (
  id serial PRIMARY KEY,
  label text NOT NULL,
  link text NOT NULL DEFAULT '/',
  parent_label text,
  is_active boolean NOT NULL DEFAULT true,
  "order" integer NOT NULL DEFAULT 0,
  created_at timestamp NOT NULL DEFAULT now(),
  updated_at timestamp NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS footer_links (
  id serial PRIMARY KEY,
  "group" text NOT NULL DEFAULT 'quick',
  label text NOT NULL,
  link text NOT NULL DEFAULT '/',
  is_active boolean NOT NULL DEFAULT true,
  "order" integer NOT NULL DEFAULT 0,
  created_at timestamp NOT NULL DEFAULT now(),
  updated_at timestamp NOT NULL DEFAULT now()
);

ALTER TABLE home_sections ADD COLUMN IF NOT EXISTS image_url text;
ALTER TABLE home_sections ADD COLUMN IF NOT EXISTS image_alt text;
