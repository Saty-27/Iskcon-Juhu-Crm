-- Homepage redesign (2026): new dynamic content tables.
-- Idempotent: safe to run more than once.

ALTER TABLE "banners" ADD COLUMN IF NOT EXISTS "eyebrow" text;
ALTER TABLE "banners" ADD COLUMN IF NOT EXISTS "subtitle" text;
ALTER TABLE "banners" ADD COLUMN IF NOT EXISTS "secondary_button_text" text;
ALTER TABLE "banners" ADD COLUMN IF NOT EXISTS "secondary_button_link" text;

CREATE TABLE IF NOT EXISTS "site_settings" (
  "id" serial PRIMARY KEY NOT NULL,
  "mantra_text" text NOT NULL DEFAULT 'Hare Krishna Hare Krishna, Krishna Krishna Hare Hare | Hare Rama Hare Rama, Rama Rama Hare Hare',
  "darshan_label" text NOT NULL DEFAULT 'Today''s Darshan',
  "darshan_timing" text NOT NULL DEFAULT '5:00 AM - 9:00 PM',
  "visit_us_link" text NOT NULL DEFAULT '/contact',
  "live_darshan_link" text NOT NULL DEFAULT '/videos',
  "get_updates_link" text NOT NULL DEFAULT '#newsletter',
  "organisation_name" text NOT NULL DEFAULT 'International Society for Krishna Consciousness',
  "newsletter_title" text NOT NULL DEFAULT 'Stay Connected',
  "newsletter_subtitle" text NOT NULL DEFAULT 'Get updates on festivals, programs and spiritual events.',
  "created_at" timestamp DEFAULT now() NOT NULL,
  "updated_at" timestamp DEFAULT now() NOT NULL
);

CREATE TABLE IF NOT EXISTS "quick_links" (
  "id" serial PRIMARY KEY NOT NULL,
  "label" text NOT NULL,
  "sublabel" text,
  "icon" text NOT NULL DEFAULT 'ri-calendar-line',
  "link" text NOT NULL DEFAULT '/',
  "is_active" boolean NOT NULL DEFAULT true,
  "order" integer NOT NULL DEFAULT 0,
  "created_at" timestamp DEFAULT now() NOT NULL,
  "updated_at" timestamp DEFAULT now() NOT NULL
);

CREATE TABLE IF NOT EXISTS "home_about" (
  "id" serial PRIMARY KEY NOT NULL,
  "eyebrow" text NOT NULL DEFAULT 'About ISKCON Juhu',
  "title" text NOT NULL DEFAULT 'A Place for Devotion, Learning and Service',
  "description" text NOT NULL DEFAULT '',
  "image_url" text NOT NULL DEFAULT '',
  "image_alt" text,
  "button_text" text NOT NULL DEFAULT 'Know More',
  "button_link" text NOT NULL DEFAULT '/about',
  "created_at" timestamp DEFAULT now() NOT NULL,
  "updated_at" timestamp DEFAULT now() NOT NULL
);

CREATE TABLE IF NOT EXISTS "explore_cards" (
  "id" serial PRIMARY KEY NOT NULL,
  "title" text NOT NULL,
  "image_url" text NOT NULL,
  "image_alt" text,
  "link" text NOT NULL DEFAULT '/',
  "is_active" boolean NOT NULL DEFAULT true,
  "order" integer NOT NULL DEFAULT 0,
  "created_at" timestamp DEFAULT now() NOT NULL,
  "updated_at" timestamp DEFAULT now() NOT NULL
);

CREATE TABLE IF NOT EXISTS "home_sections" (
  "id" serial PRIMARY KEY NOT NULL,
  "key" text NOT NULL UNIQUE,
  "eyebrow" text,
  "title" text NOT NULL,
  "subtitle" text,
  "cta_text" text,
  "cta_link" text,
  "is_active" boolean NOT NULL DEFAULT true,
  "order" integer NOT NULL DEFAULT 0,
  "created_at" timestamp DEFAULT now() NOT NULL,
  "updated_at" timestamp DEFAULT now() NOT NULL
);
