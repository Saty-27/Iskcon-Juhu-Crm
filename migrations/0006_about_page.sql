-- The /about page. Four links in the nav and footer already point here, so it
-- needs real content, and like every other page it is driven from the database.

CREATE TABLE IF NOT EXISTS about_page (
  id serial PRIMARY KEY,
  eyebrow text NOT NULL DEFAULT 'About Us',
  title text NOT NULL DEFAULT 'About ISKCON Juhu',
  subtitle text,
  hero_image_url text,
  hero_image_alt text,
  meta_description text,
  created_at timestamp NOT NULL DEFAULT now(),
  updated_at timestamp NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS about_sections (
  id serial PRIMARY KEY,
  -- Used as the element id so links such as /about#prabhupada land correctly.
  anchor text NOT NULL,
  eyebrow text,
  title text NOT NULL,
  body text NOT NULL DEFAULT '',
  image_url text,
  image_alt text,
  -- Which side the image sits on: left, right, or full for a text-only band.
  layout text NOT NULL DEFAULT 'right',
  is_active boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamp NOT NULL DEFAULT now(),
  updated_at timestamp NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS about_sections_sort_idx ON about_sections (sort_order);
