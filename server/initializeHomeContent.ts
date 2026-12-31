import { db } from "./db";
import {
  siteSettings,
  quickLinks,
  homeAbout,
  exploreCards,
  homeSections,
  navLinks,
  footerLinks,
  banners,
  events,
  quotes,
  stats,
  videos,
  blogPosts,
  socialLinks,
  footerSettings,
} from "@shared/schema";

/**
 * Seeds the content the homepage renders.
 *
 * Every block only runs when its table is empty, so anything an admin has
 * edited is never overwritten. Image URLs are deliberately left blank: the
 * page reserves the exact frame and shows a neutral placeholder until a real
 * photograph is uploaded, which keeps the layout identical either way.
 */

const NAV = [
  { label: "Home", link: "/", parentLabel: null, order: 1 },
  { label: "About", link: "/about", parentLabel: null, order: 2 },
  { label: "Our Temple", link: "/about", parentLabel: "About", order: 3 },
  { label: "Srila Prabhupada", link: "/about#prabhupada", parentLabel: "About", order: 4 },
  { label: "Policies", link: "/policies", parentLabel: "About", order: 5 },
  { label: "Darshan", link: "/darshan", parentLabel: null, order: 6 },
  { label: "Bhagavad Gita", link: "/bhagavad-gita", parentLabel: null, order: 7 },
  { label: "Read Online", link: "/bhagavad-gita", parentLabel: "Bhagavad Gita", order: 8 },
  { label: "Courses", link: "/courses", parentLabel: "Bhagavad Gita", order: 9 },
  { label: "Programs", link: "/events", parentLabel: null, order: 10 },
  { label: "Festivals & Events", link: "/events", parentLabel: "Programs", order: 11 },
  { label: "Daily Schedule", link: "/darshan", parentLabel: "Programs", order: 12 },
  { label: "Seva", link: "/donate", parentLabel: null, order: 13 },
  { label: "Donate", link: "/donate", parentLabel: "Seva", order: 14 },
  { label: "Volunteering", link: "/donate", parentLabel: "Seva", order: 15 },
  { label: "Media", link: "/gallery", parentLabel: null, order: 16 },
  { label: "Contact", link: "/contact", parentLabel: null, order: 17 },
];

const FOOTER_LINKS = [
  { group: "quick", label: "About Us", link: "/about", order: 1 },
  { group: "quick", label: "Darshan Timings", link: "/darshan", order: 2 },
  { group: "quick", label: "Events", link: "/events", order: 3 },
  { group: "quick", label: "Seva", link: "/donate", order: 4 },
  { group: "quick", label: "Donate", link: "/donate", order: 5 },
  { group: "resources", label: "Bhagavad Gita", link: "/bhagavad-gita", order: 1 },
  { group: "resources", label: "Books & Publications", link: "/books", order: 2 },
  { group: "resources", label: "Online Courses", link: "/courses", order: 3 },
  { group: "resources", label: "Media Gallery", link: "/gallery", order: 4 },
  { group: "resources", label: "Spiritual Articles", link: "/blog", order: 5 },
];

const QUICK_LINKS = [
  { label: "Daily", sublabel: "Darshan", icon: "ri-calendar-2-line", link: "/darshan", order: 1 },
  { label: "Prasadam", sublabel: "(Free Food)", icon: "ri-bowl-line", link: "/prasadam", order: 2 },
  { label: "Bhagavad Gita", sublabel: "Classes", icon: "ri-book-open-line", link: "/bhagavad-gita", order: 3 },
  { label: "Programs", sublabel: "& Festivals", icon: "ri-group-line", link: "/events", order: 4 },
  { label: "Seva &", sublabel: "Volunteering", icon: "ri-heart-add-line", link: "/donate", order: 5 },
];

const EXPLORE_CARDS = [
  { title: "Darshan", link: "/darshan", order: 1 },
  { title: "Festivals", link: "/events", order: 2 },
  { title: "Seva & Volunteering", link: "/donate", order: 3 },
  { title: "Bhagavad Gita", link: "/bhagavad-gita", order: 4 },
  { title: "Spiritual Courses", link: "/courses", order: 5 },
  { title: "Prasadam", link: "/prasadam", order: 6 },
];

const SECTIONS = [
  {
    key: "programs",
    eyebrow: "Upcoming Programs",
    title: "Join Our Spiritual Programs",
    subtitle: null,
    ctaText: "View All Programs",
    ctaLink: "/events",
    order: 1,
  },
  {
    key: "explore",
    eyebrow: null,
    title: "Explore Devotion",
    subtitle: "Discover the teachings, festivals, seva opportunities and much more.",
    ctaText: null,
    ctaLink: null,
    order: 2,
  },
  {
    key: "quote",
    eyebrow: null,
    title: "Spiritual Quote",
    subtitle: null,
    ctaText: null,
    ctaLink: null,
    order: 3,
  },
  {
    key: "media",
    eyebrow: null,
    title: "Media & Updates",
    subtitle: "Watch, read and stay connected with the latest from ISKCON Juhu.",
    ctaText: null,
    ctaLink: null,
    order: 4,
  },
  {
    key: "updates",
    eyebrow: null,
    title: "Latest Updates",
    subtitle: null,
    ctaText: null,
    ctaLink: null,
    order: 5,
  },
  {
    key: "gita_promo",
    eyebrow: "Read",
    title: "Bhagavad Gita Online",
    subtitle: "Wisdom for a happier, more peaceful life.",
    ctaText: "Read Now",
    ctaLink: "/bhagavad-gita",
    order: 6,
  },
];

const PROGRAMS = [
  { title: "Daily Aarti & Darshan", description: "Every Day · 5:00 AM - 9:00 PM", days: 0 },
  { title: "Kirtan Evening", description: "Every Saturday · 6:00 PM", days: 3 },
  { title: "Bhagavad Gita Class", description: "Every Sunday · 10:30 AM", days: 4 },
  { title: "Festival Celebrations", description: "Throughout the Year", days: 21 },
];

const STATS = [
  { value: 300, suffix: "Cr+", label: "Meals Distributed", orderIndex: 1 },
  { value: 55, suffix: "Years", label: "of Service in Mumbai", orderIndex: 2 },
  { value: 110, suffix: "+", label: "Spiritual Initiatives", orderIndex: 3 },
];

const SOCIALS = [
  { platform: "YouTube", url: "https://www.youtube.com/@iskconjuhu", icon: "ri-youtube-fill" },
  { platform: "Instagram", url: "https://www.instagram.com/iskconjuhu", icon: "ri-instagram-fill" },
  { platform: "Facebook", url: "https://www.facebook.com/iskconjuhu", icon: "ri-facebook-fill" },
  { platform: "X", url: "https://x.com/iskconjuhu", icon: "ri-twitter-x-fill" },
  { platform: "WhatsApp", url: "https://wa.me/912226200404", icon: "ri-whatsapp-fill" },
];

const ABOUT_TEXT =
  "ISKCON Juhu is a renowned center for Krishna consciousness, spreading the timeless " +
  "teachings of Bhagavad Gita, devotion, and a life of higher purpose.";

export async function initializeHomeContent() {
  try {
    const existingSettings = await db.select().from(siteSettings);
    if (existingSettings.length === 0) {
      console.log("Initializing site settings...");
      await db.insert(siteSettings).values({});
    }

    const existingNav = await db.select().from(navLinks);
    if (existingNav.length === 0) {
      console.log("Initializing navigation...");
      await db.insert(navLinks).values(NAV.map((n) => ({ ...n, isActive: true })));
    }

    const existingFooterLinks = await db.select().from(footerLinks);
    if (existingFooterLinks.length === 0) {
      console.log("Initializing footer links...");
      await db.insert(footerLinks).values(FOOTER_LINKS.map((f) => ({ ...f, isActive: true })));
    }

    const existingQuickLinks = await db.select().from(quickLinks);
    if (existingQuickLinks.length === 0) {
      console.log("Initializing quick links...");
      await db.insert(quickLinks).values(QUICK_LINKS.map((q) => ({ ...q, isActive: true })));
    }

    const existingAbout = await db.select().from(homeAbout);
    if (existingAbout.length === 0) {
      console.log("Initializing home about section...");
      await db.insert(homeAbout).values({
        eyebrow: "About ISKCON Juhu",
        title: "A Place for Devotion, Learning and Service",
        description: ABOUT_TEXT,
        imageUrl: "",
        imageAlt: "ISKCON Juhu temple",
        buttonText: "Know More",
        buttonLink: "/about",
      });
    }

    const existingExplore = await db.select().from(exploreCards);
    if (existingExplore.length === 0) {
      console.log("Initializing explore cards...");
      await db.insert(exploreCards).values(
        EXPLORE_CARDS.map((c) => ({
          title: c.title,
          link: c.link,
          order: c.order,
          imageUrl: "",
          imageAlt: c.title,
          isActive: true,
        })),
      );
    }

    const existingBanners = await db.select().from(banners);
    if (existingBanners.length === 0) {
      console.log("Initializing hero banner...");
      await db.insert(banners).values({
        title: "ISKCON Juhu",
        eyebrow: "Welcome to",
        subtitle: "A Spiritual Home in the Heart of Mumbai",
        description:
          "Experience the timeless teachings of Bhagavad Gita, chanting, prasadam and a life of higher purpose.",
        imageUrl: "",
        imageAlt: "Sri Sri Radha Rasabihari at ISKCON Juhu",
        buttonText: "Plan Your Visit",
        buttonLink: "/contact",
        secondaryButtonText: "Donate Now",
        secondaryButtonLink: "/donate",
        isActive: true,
        order: 1,
      });
    }

    const existingEvents = await db.select().from(events);
    if (existingEvents.length === 0) {
      console.log("Initializing programs...");
      const now = Date.now();
      await db.insert(events).values(
        PROGRAMS.map((p) => ({
          title: p.title,
          description: p.description,
          date: new Date(now + p.days * 86400000),
          imageUrl: "",
          imageAlt: p.title,
          isActive: true,
        })),
      );
    }

    const existingStats = await db.select().from(stats);
    if (existingStats.length === 0) {
      console.log("Initializing statistics...");
      await db.insert(stats).values(STATS.map((s) => ({ ...s, isActive: true })));
    }

    const existingQuotes = await db.select().from(quotes);
    if (existingQuotes.length === 0) {
      console.log("Initializing quotes...");
      await db.insert(quotes).values([
        {
          text: "Chant Hare Krishna and be happy.",
          source: "Srila Prabhupada",
          isActive: true,
          order: 1,
        },
      ]);
    }

    const existingSocials = await db.select().from(socialLinks);
    if (existingSocials.length === 0) {
      console.log("Initializing social links...");
      await db.insert(socialLinks).values(SOCIALS.map((s) => ({ ...s, isActive: true })));
    }

    const existingFooter = await db.select().from(footerSettings);
    if (existingFooter.length === 0) {
      console.log("Initializing footer settings...");
      await db.insert(footerSettings).values({
        address: "ISKCON Juhu, Juhu Tara Road, Juhu, Mumbai - 400049",
        phone: "+91 22 2620 0404",
        email: "info@iskconjuhu.in",
        templeHours: "5:00 AM - 9:00 PM",
        introDescription:
          "International Society for Krishna Consciousness. Founder-Acharya: His Divine Grace A.C. Bhaktivedanta Swami Prabhupada.",
      });
    }

    const existingSections = await db.select().from(homeSections);
    const existingKeys = new Set(existingSections.map((s) => s.key));
    const missingSections = SECTIONS.filter((s) => !existingKeys.has(s.key));
    if (missingSections.length > 0) {
      console.log(`Initializing ${missingSections.length} home section heading(s)...`);
      await db.insert(homeSections).values(
        missingSections.map((s) => ({ ...s, isActive: true })),
      );
    }
  } catch (error) {
    console.error("Error initializing home content:", error);
  }
}
