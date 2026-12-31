import { pgTable, text, varchar, serial, integer, timestamp, boolean, json } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Users table
export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  email: text("email").notNull().unique(),
  name: text("name").notNull(),
  phone: text("phone"),
  address: text("address"),
  role: text("role").default("user").notNull(),
  isActive: boolean("is_active").default(true).notNull(),
});

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  isActive: true,
});

// Banners table
export const banners = pgTable("banners", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description"),
  imageUrl: text("image_url").notNull(),
  mobileImageUrl: text("mobile_image_url"),
  imageAlt: text("image_alt"), // SEO alt text for banner image
  eyebrow: text("eyebrow"), // small label above the title, e.g. "WELCOME TO"
  subtitle: text("subtitle"), // supporting line under the title
  buttonText: text("button_text"),
  buttonLink: text("button_link"),
  secondaryButtonText: text("secondary_button_text"),
  secondaryButtonLink: text("secondary_button_link"),
  isActive: boolean("is_active").default(true).notNull(),
  order: integer("order").notNull(),
});

export const insertBannerSchema = createInsertSchema(banners).omit({
  id: true,
});

// Quotes table
export const quotes = pgTable("quotes", {
  id: serial("id").primaryKey(),
  text: text("text").notNull(),
  source: text("source"),
  isActive: boolean("is_active").default(true).notNull(),
  order: integer("order").notNull(),
});

export const insertQuoteSchema = createInsertSchema(quotes).omit({
  id: true,
});

// Donation categories table
export const donationCategories = pgTable("donation_categories", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
  imageUrl: text("image_url").notNull(),
  imageAlt: text("image_alt"), // SEO alt text for category image
  heading: text("heading"),
  icon: text("icon"), // Remix Icon class for the seva cards on the homepage
  isActive: boolean("is_active").default(true).notNull(),
  order: integer("order").notNull(),
  suggestedAmounts: json("suggested_amounts").$type<number[] | null>(),
});

export const insertDonationCategorySchema = createInsertSchema(donationCategories).omit({
  id: true,
});

// Donation cards table - predefined donation options for each category
export const donationCards = pgTable("donation_cards", {
  id: serial("id").primaryKey(),
  categoryId: integer("category_id").references(() => donationCategories.id, { onDelete: 'cascade' }).notNull(),
  title: text("title").notNull(),
  amount: integer("amount").notNull(),
  description: text("description"),
  imageUrl: text("image_url"),
  isActive: boolean("is_active").default(true).notNull(),
  order: integer("order").notNull(),
});

export const insertDonationCardSchema = createInsertSchema(donationCards).omit({
  id: true,
});

// Bank details table - for bank transfer information
export const bankDetails = pgTable("bank_details", {
  id: serial("id").primaryKey(),
  accountName: text("account_name").notNull(),
  bankName: text("bank_name").notNull(),
  accountNumber: text("account_number").notNull(),
  ifscCode: text("ifsc_code").notNull(),
  swiftCode: text("swift_code"),
  qrCodeUrl: text("qr_code_url"),
  isActive: boolean("is_active").default(true).notNull(),
});

export const insertBankDetailsSchema = createInsertSchema(bankDetails).omit({
  id: true,
});

// Events table
export const events = pgTable("events", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description"),
  date: timestamp("date").notNull(),
  imageUrl: text("image_url").default("").notNull(),
  imageAlt: text("image_alt"), // SEO alt text for event image
  readMoreUrl: text("read_more_url"),
  // Pretty URL for the public seva page, e.g. /event/happy-new-year-2027
  slug: text("slug").unique(),
  // Long-form introduction shown above the seva categories
  introText: text("intro_text"),
  // Scripture panel at the foot of the seva page
  quoteImageUrl: text("quote_image_url"),
  quoteImageAlt: text("quote_image_alt"),
  // Editable notes shown around the offline payment block
  taxNote: text("tax_note"),
  receiptNote: text("receipt_note"),
  supportNote: text("support_note"),
  offlineNote: text("offline_note"),
  isActive: boolean("is_active").default(true).notNull(),
  suggestedAmounts: json("suggested_amounts").$type<number[] | null>(),
  customDonationEnabled: boolean("custom_donation_enabled").default(true).notNull(),
  customDonationTitle: text("custom_donation_title").default("Any Donation of Your Choice").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const insertEventSchema = createInsertSchema(events).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
}).extend({
  date: z.union([z.string(), z.date()]).transform((val) => 
    typeof val === 'string' ? new Date(val) : val
  ),
});

// Event donation cards table - for predefined donation amounts per event
export const eventDonationCards = pgTable("event_donation_cards", {
  id: serial("id").primaryKey(),
  eventId: integer("event_id").references(() => events.id, { onDelete: 'cascade' }).notNull(),
  // Which seva group this amount belongs to. Null keeps the older
  // ungrouped behaviour working.
  sevaCategoryId: integer("seva_category_id"),
  title: text("title").notNull(),
  amount: integer("amount").notNull(),
  description: text("description"),
  imageUrl: text("image_url"),
  isActive: boolean("is_active").default(true).notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const insertEventDonationCardSchema = createInsertSchema(eventDonationCards).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

// Seva groups within one event, e.g. Anna Daan or Gau Seva. Each group owns a
// set of event_donation_cards and is shown as a card with a "starts from" price.
export const eventSevaCategories = pgTable("event_seva_categories", {
  id: serial("id").primaryKey(),
  eventId: integer("event_id").references(() => events.id, { onDelete: 'cascade' }).notNull(),
  name: text("name").notNull(),
  subtitle: text("subtitle"),
  description: text("description"),
  imageUrl: text("image_url"),
  imageAlt: text("image_alt"),
  isActive: boolean("is_active").default(true).notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type EventSevaCategory = typeof eventSevaCategories.$inferSelect;
export type InsertEventSevaCategory = typeof eventSevaCategories.$inferInsert;

export const insertEventSevaCategorySchema = createInsertSchema(eventSevaCategories).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

// Scripture verses shown at the foot of an event's seva page.
export const eventQuotes = pgTable("event_quotes", {
  id: serial("id").primaryKey(),
  eventId: integer("event_id").references(() => events.id, { onDelete: 'cascade' }).notNull(),
  reference: text("reference").notNull(),
  text: text("text").notNull(),
  isActive: boolean("is_active").default(true).notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type EventQuote = typeof eventQuotes.$inferSelect;
export type InsertEventQuote = typeof eventQuotes.$inferInsert;

export const insertEventQuoteSchema = createInsertSchema(eventQuotes).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

// Event bank details table - specific bank details per event
export const eventBankDetails = pgTable("event_bank_details", {
  id: serial("id").primaryKey(),
  eventId: integer("event_id").references(() => events.id, { onDelete: 'cascade' }).notNull(),
  accountName: text("account_name").notNull(),
  bankName: text("bank_name").notNull(),
  accountNumber: text("account_number").notNull(),
  ifscCode: text("ifsc_code").notNull(),
  swiftCode: text("swift_code"),
  qrCodeUrl: text("qr_code_url"),
  upiId: text("upi_id"),
  upiQrCodeUrl: text("upi_qr_code_url"),
  paytmLink: text("paytm_link"),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const insertEventBankDetailsSchema = createInsertSchema(eventBankDetails).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

// Category-specific bank details table
export const categoryBankDetails = pgTable("category_bank_details", {
  id: serial("id").primaryKey(),
  categoryId: integer("category_id").references(() => donationCategories.id, { onDelete: 'cascade' }).notNull(),
  accountName: text("account_name").notNull(),
  bankName: text("bank_name").notNull(),
  accountNumber: text("account_number").notNull(),
  ifscCode: text("ifsc_code").notNull(),
  swiftCode: text("swift_code"),
  qrCodeUrl: text("qr_code_url"),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const insertCategoryBankDetailsSchema = createInsertSchema(categoryBankDetails).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type CategoryBankDetails = typeof categoryBankDetails.$inferSelect;
export type InsertCategoryBankDetails = typeof categoryBankDetails.$inferInsert;

// Gallery table
export const gallery = pgTable("gallery", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  imageUrl: text("image_url").notNull(),
  imageAlt: text("image_alt"), // SEO alt text for gallery image
  order: integer("order").notNull(),
});

export const insertGallerySchema = createInsertSchema(gallery).omit({
  id: true,
});

// Videos table
export const videos = pgTable("videos", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  thumbnailUrl: text("thumbnail_url").notNull(),
  thumbnailAlt: text("thumbnail_alt"), // SEO alt text for video thumbnail
  youtubeUrl: text("youtube_url").notNull(),
  duration: text("duration"), // e.g. "12:40" — shown on the thumbnail
  order: integer("order").notNull(),
});

export const insertVideoSchema = createInsertSchema(videos).omit({
  id: true,
});

// Live videos table
export const liveVideos = pgTable("live_videos", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  youtubeUrl: text("youtube_url").notNull(),
  isActive: boolean("is_active").default(true).notNull(),
  order: integer("order").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const insertLiveVideoSchema = createInsertSchema(liveVideos).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type LiveVideo = typeof liveVideos.$inferSelect;
export type InsertLiveVideo = typeof liveVideos.$inferInsert;

// Testimonials table
export const testimonials = pgTable("testimonials", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  location: text("location").notNull(),
  message: text("message").notNull(),
  imageUrl: text("image_url"),
  isActive: boolean("is_active").default(true).notNull(),
});

export const insertTestimonialSchema = createInsertSchema(testimonials).omit({
  id: true,
});

// Contact messages table
export const contactMessages = pgTable("contact_messages", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  subject: text("subject").notNull(),
  message: text("message").notNull(),
  isRead: boolean("is_read").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertContactMessageSchema = createInsertSchema(contactMessages).omit({
  id: true,
  isRead: true,
  createdAt: true,
});

// Social links table
export const socialLinks = pgTable("social_links", {
  id: serial("id").primaryKey(),
  platform: text("platform").notNull(),
  url: text("url").notNull(),
  icon: text("icon"),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertSocialLinkSchema = createInsertSchema(socialLinks).omit({
  id: true,
  createdAt: true,
});

// Donations table
export const donations = pgTable("donations", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id),
  categoryId: integer("category_id").references(() => donationCategories.id),
  eventId: integer("event_id").references(() => events.id),
  amount: integer("amount").notNull(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  address: text("address"),
  panCard: text("pan_card"),
  message: text("message"),
  // Human-readable label for what was given, e.g.
  // "Happy New Year 2027 - Anna Daan - 25 Meals"
  purpose: text("purpose"),
  paymentId: text("payment_id"),
  status: text("status").default("pending").notNull(),
  paymentGatewayResponse: text("payment_gateway_response"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow(),
  invoiceNumber: text("invoice_number"),
  receiptSent: boolean("receipt_sent").default(false),
  notificationSent: boolean("notification_sent").default(false),
});

export const insertDonationSchema = createInsertSchema(donations).omit({
  id: true,
  createdAt: true,
});

// Subscriptions table
export const subscriptions = pgTable("subscriptions", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertSubscriptionSchema = createInsertSchema(subscriptions).omit({
  id: true,
  isActive: true,
  createdAt: true,
});

// Export types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type Banner = typeof banners.$inferSelect;
export type InsertBanner = z.infer<typeof insertBannerSchema>;
export type Quote = typeof quotes.$inferSelect;
export type InsertQuote = z.infer<typeof insertQuoteSchema>;
export type DonationCategory = typeof donationCategories.$inferSelect;
export type InsertDonationCategory = z.infer<typeof insertDonationCategorySchema>;
export type DonationCard = typeof donationCards.$inferSelect;
export type InsertDonationCard = z.infer<typeof insertDonationCardSchema>;
export type BankDetails = typeof bankDetails.$inferSelect;
export type InsertBankDetails = z.infer<typeof insertBankDetailsSchema>;
export type Event = typeof events.$inferSelect;
export type InsertEvent = z.infer<typeof insertEventSchema>;
export type EventDonationCard = typeof eventDonationCards.$inferSelect;
export type InsertEventDonationCard = z.infer<typeof insertEventDonationCardSchema>;
export type EventBankDetails = typeof eventBankDetails.$inferSelect;
export type InsertEventBankDetails = z.infer<typeof insertEventBankDetailsSchema>;
export type Gallery = typeof gallery.$inferSelect;
export type InsertGallery = z.infer<typeof insertGallerySchema>;
export type Video = typeof videos.$inferSelect;
export type InsertVideo = z.infer<typeof insertVideoSchema>;
export type Testimonial = typeof testimonials.$inferSelect;
export type InsertTestimonial = z.infer<typeof insertTestimonialSchema>;
export type ContactMessage = typeof contactMessages.$inferSelect;
export type InsertContactMessage = z.infer<typeof insertContactMessageSchema>;
export type SocialLink = typeof socialLinks.$inferSelect;
export type InsertSocialLink = z.infer<typeof insertSocialLinkSchema>;
export type Donation = typeof donations.$inferSelect;
export type InsertDonation = z.infer<typeof insertDonationSchema>;
export type Subscription = typeof subscriptions.$inferSelect;
export type InsertSubscription = z.infer<typeof insertSubscriptionSchema>;

// Stats table for the counter section
export const stats = pgTable("stats", {
  id: serial("id").primaryKey(),
  value: integer("value").notNull(),
  suffix: varchar("suffix", { length: 20 }).notNull(),
  label: varchar("label", { length: 255 }).notNull(),
  isActive: boolean("is_active").default(true).notNull(),
  orderIndex: integer("order_index").default(0),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export type Stat = typeof stats.$inferSelect;
export type InsertStat = typeof stats.$inferInsert;

// Temple schedule table
export const schedules = pgTable("schedules", {
  id: serial("id").primaryKey(),
  time: varchar("time", { length: 10 }).notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  isActive: boolean("is_active").default(true).notNull(),
  orderIndex: integer("order_index").default(0),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export type Schedule = typeof schedules.$inferSelect;
export type InsertSchedule = typeof schedules.$inferInsert;

// Insert schemas for stats and schedules
export const insertStatSchema = createInsertSchema(stats, {
  value: z.number().min(1),
  suffix: z.string().min(1).max(20),
  label: z.string().min(1).max(255),
}).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertScheduleSchema = createInsertSchema(schedules, {
  time: z.string().min(1).max(10),
  title: z.string().min(1).max(255),
  description: z.string().optional(),
}).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

// Blog posts table
export const blogPosts = pgTable("blog_posts", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  slug: text("slug").notNull().unique(),
  excerpt: text("excerpt").notNull(),
  content: text("content").notNull(),
  imageUrl: text("image_url").notNull(),
  imageAlt: text("image_alt"), // SEO alt text for main image
  author: text("author").notNull(),
  readTime: integer("read_time").notNull(), // in minutes
  isPublished: boolean("is_published").default(false).notNull(),
  publishedAt: timestamp("published_at"),
  seoTitle: text("seo_title"), // SEO meta title
  seoDescription: text("seo_description"), // SEO meta description
  seoKeywords: text("seo_keywords"), // SEO keywords
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type BlogPost = typeof blogPosts.$inferSelect;
export type InsertBlogPost = typeof blogPosts.$inferInsert;

export const insertBlogPostSchema = createInsertSchema(blogPosts, {
  title: z.string().min(1).max(255),
  slug: z.string().min(1).max(255),
  excerpt: z.string().min(1),
  content: z.string().min(1),
  imageUrl: z.string().min(1), // Allow any non-empty string for relative URLs
  imageAlt: z.string().min(1).max(125).optional(),
  author: z.string().min(1).max(100),
  readTime: z.number().min(1),
  publishedAt: z.union([z.string(), z.date()]).optional().transform((val) => {
    if (typeof val === 'string') {
      return new Date(val);
    }
    return val;
  }),
  seoTitle: z.string().min(1).max(60).optional(),
  seoDescription: z.string().min(1).max(160).optional(),
  seoKeywords: z.string().optional(),
}).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

// Process/Featured section table (for ISKCON Food for Child section)
export const processSections = pgTable("process_sections", {
  id: serial("id").primaryKey(),
  title: text("title").notNull().default("ISKCON FOOD FOR CHILD"),
  description: text("description"),
  desktopImageUrl: text("desktop_image_url").notNull(),
  mobileImageUrl: text("mobile_image_url").notNull(),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type ProcessSection = typeof processSections.$inferSelect;
export type InsertProcessSection = typeof processSections.$inferInsert;

export const insertProcessSectionSchema = createInsertSchema(processSections, {
  title: z.string().min(1).max(255),
  description: z.string().optional(),
  desktopImageUrl: z.string().min(1),
  mobileImageUrl: z.string().min(1),
  isActive: z.boolean().optional(),
}).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

// Footer settings table
export const footerSettings = pgTable("footer_settings", {
  id: serial("id").primaryKey(),
  address: text("address").notNull().default("Hare Krishna Land, Juhu, Mumbai, Maharashtra 400049, India"),
  phone: text("phone").notNull().default("+91 22 2620 0072"),
  email: text("email").notNull().default("info@iskconjuhu.in"),
  templeHours: text("temple_hours").notNull().default("Daily: 4:30 AM - 9:00 PM"),
  templeHoursSpecial: text("temple_hours_special").notNull().default("Special timings during festivals"),
  introDescription: text("intro_description").notNull().default("We'd love to hear from you. Reach out for inquiries, spiritual guidance, or to participate in our services."),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type FooterSettings = typeof footerSettings.$inferSelect;
export type InsertFooterSettings = typeof footerSettings.$inferInsert;

export const insertFooterSettingsSchema = createInsertSchema(footerSettings, {
  address: z.string().min(1),
  phone: z.string().min(1),
  email: z.string().email(),
  templeHours: z.string().min(1),
  templeHoursSpecial: z.string().min(1),
  introDescription: z.string().min(1),
}).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

// Policies table
export const policies = pgTable("policies", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  slug: text("slug").notNull().unique(),
  content: text("content").notNull(),
  isActive: boolean("is_active").default(true).notNull(),
  order: integer("order").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type Policy = typeof policies.$inferSelect;
export type InsertPolicy = typeof policies.$inferInsert;

export const insertPolicySchema = createInsertSchema(policies, {
  title: z.string().min(1).max(255),
  slug: z.string().min(1).max(255),
  content: z.string().min(1),
  isActive: z.boolean().optional(),
  order: z.number().optional(),
}).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

// Policies Page Settings table
export const policiesPage = pgTable("policies_page", {
  id: serial("id").primaryKey(),
  title: text("title").notNull().default("Policies of Usage"),
  description: text("description").notNull().default("Please review our policies to understand how we operate and your rights as a user."),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type PoliciesPage = typeof policiesPage.$inferSelect;
export type InsertPoliciesPage = typeof policiesPage.$inferInsert;

export const insertPoliciesPageSchema = createInsertSchema(policiesPage, {
  title: z.string().min(1).max(255),
  description: z.string().min(1),
}).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

// ---------------------------------------------------------------------------
// Homepage content tables (2026 redesign)
// ---------------------------------------------------------------------------

// Global site settings rendered in the top bar and newsletter strip
export const siteSettings = pgTable("site_settings", {
  id: serial("id").primaryKey(),
  mantraText: text("mantra_text").notNull().default("Hare Krishna Hare Krishna, Krishna Krishna Hare Hare | Hare Rama Hare Rama, Rama Rama Hare Hare"),
  darshanLabel: text("darshan_label").notNull().default("Today's Darshan"),
  darshanTiming: text("darshan_timing").notNull().default("5:00 AM - 9:00 PM"),
  visitUsLink: text("visit_us_link").notNull().default("/contact"),
  liveDarshanLink: text("live_darshan_link").notNull().default("/videos"),
  getUpdatesLink: text("get_updates_link").notNull().default("#newsletter"),
  organisationName: text("organisation_name").notNull().default("International Society for Krishna Consciousness"),
  newsletterTitle: text("newsletter_title").notNull().default("Stay Connected"),
  newsletterSubtitle: text("newsletter_subtitle").notNull().default("Get updates on festivals, programs and spiritual events."),
  donateText: text("donate_text").notNull().default("Donate Now"),
  donateLink: text("donate_link").notNull().default("/donate"),
  searchPlaceholder: text("search_placeholder").notNull().default("Search the site"),
  copyrightText: text("copyright_text").notNull().default("ISKCON Juhu. All Rights Reserved."),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type SiteSettings = typeof siteSettings.$inferSelect;
export type InsertSiteSettings = typeof siteSettings.$inferInsert;

export const insertSiteSettingsSchema = createInsertSchema(siteSettings).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

// The five shortcut tiles that sit just below the hero
export const quickLinks = pgTable("quick_links", {
  id: serial("id").primaryKey(),
  label: text("label").notNull(),
  sublabel: text("sublabel"),
  icon: text("icon").notNull().default("ri-calendar-line"),
  link: text("link").notNull().default("/"),
  isActive: boolean("is_active").default(true).notNull(),
  order: integer("order").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type QuickLink = typeof quickLinks.$inferSelect;
export type InsertQuickLink = typeof quickLinks.$inferInsert;

export const insertQuickLinkSchema = createInsertSchema(quickLinks).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

// "About ISKCON Juhu" band between the hero and the stats
export const homeAbout = pgTable("home_about", {
  id: serial("id").primaryKey(),
  eyebrow: text("eyebrow").notNull().default("About ISKCON Juhu"),
  title: text("title").notNull().default("A Place for Devotion, Learning and Service"),
  description: text("description").notNull().default(""),
  imageUrl: text("image_url").notNull().default(""),
  imageAlt: text("image_alt"),
  buttonText: text("button_text").notNull().default("Know More"),
  buttonLink: text("button_link").notNull().default("/about"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type HomeAbout = typeof homeAbout.$inferSelect;
export type InsertHomeAbout = typeof homeAbout.$inferInsert;

export const insertHomeAboutSchema = createInsertSchema(homeAbout).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

// "Explore Devotion" image cards
export const exploreCards = pgTable("explore_cards", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  imageUrl: text("image_url").notNull(),
  imageAlt: text("image_alt"),
  link: text("link").notNull().default("/"),
  isActive: boolean("is_active").default(true).notNull(),
  order: integer("order").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type ExploreCard = typeof exploreCards.$inferSelect;
export type InsertExploreCard = typeof exploreCards.$inferInsert;

export const insertExploreCardSchema = createInsertSchema(exploreCards).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

// Section headings so every band on the homepage is editable
export const homeSections = pgTable("home_sections", {
  id: serial("id").primaryKey(),
  key: text("key").notNull().unique(),
  eyebrow: text("eyebrow"),
  title: text("title").notNull(),
  subtitle: text("subtitle"),
  ctaText: text("cta_text"),
  ctaLink: text("cta_link"),
  imageUrl: text("image_url"),
  imageAlt: text("image_alt"),
  isActive: boolean("is_active").default(true).notNull(),
  order: integer("order").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type HomeSection = typeof homeSections.$inferSelect;
export type InsertHomeSection = typeof homeSections.$inferInsert;

export const insertHomeSectionSchema = createInsertSchema(homeSections).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

// The /about page: one header row plus an ordered list of content bands.
export const aboutPage = pgTable("about_page", {
  id: serial("id").primaryKey(),
  eyebrow: text("eyebrow").notNull().default("About Us"),
  title: text("title").notNull().default("About ISKCON Juhu"),
  subtitle: text("subtitle"),
  heroImageUrl: text("hero_image_url"),
  heroImageAlt: text("hero_image_alt"),
  metaDescription: text("meta_description"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type AboutPage = typeof aboutPage.$inferSelect;
export type InsertAboutPage = typeof aboutPage.$inferInsert;

export const insertAboutPageSchema = createInsertSchema(aboutPage).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const aboutSections = pgTable("about_sections", {
  id: serial("id").primaryKey(),
  // Becomes the element id, so /about#prabhupada scrolls to the right band.
  anchor: text("anchor").notNull(),
  eyebrow: text("eyebrow"),
  title: text("title").notNull(),
  body: text("body").notNull().default(""),
  imageUrl: text("image_url"),
  imageAlt: text("image_alt"),
  // "left", "right" or "full" for a text-only band.
  layout: text("layout").notNull().default("right"),
  isActive: boolean("is_active").default(true).notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type AboutSection = typeof aboutSections.$inferSelect;
export type InsertAboutSection = typeof aboutSections.$inferInsert;

export const insertAboutSectionSchema = createInsertSchema(aboutSections).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

// Primary site navigation. A row with a parentLabel becomes a dropdown item
// beneath the top-level entry whose label matches.
export const navLinks = pgTable("nav_links", {
  id: serial("id").primaryKey(),
  label: text("label").notNull(),
  link: text("link").notNull().default("/"),
  parentLabel: text("parent_label"),
  isActive: boolean("is_active").default(true).notNull(),
  order: integer("order").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type NavLink = typeof navLinks.$inferSelect;
export type InsertNavLink = typeof navLinks.$inferInsert;

export const insertNavLinkSchema = createInsertSchema(navLinks).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

// Footer link columns. `group` selects the column: "quick" or "resources".
export const footerLinks = pgTable("footer_links", {
  id: serial("id").primaryKey(),
  group: text("group").notNull().default("quick"),
  label: text("label").notNull(),
  link: text("link").notNull().default("/"),
  isActive: boolean("is_active").default(true).notNull(),
  order: integer("order").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type FooterLink = typeof footerLinks.$inferSelect;
export type InsertFooterLink = typeof footerLinks.$inferInsert;

export const insertFooterLinkSchema = createInsertSchema(footerLinks).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});
