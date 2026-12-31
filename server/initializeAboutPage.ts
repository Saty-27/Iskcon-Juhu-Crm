import { db } from "./db";
import { aboutPage, aboutSections } from "@shared/schema";

/**
 * Seeds the /about page. Runs only when the page has no content, so anything
 * edited later in the admin panel is left alone.
 *
 * The copy below is a conservative starting draft: it states only what is
 * widely documented about ISKCON and Srila Prabhupada. The temple should
 * replace it with its own official wording.
 */

const TEMPLE_PHOTO = "/uploads/gallery/iskcon-juhu-temple-1798262788.webp";

const SECTIONS = [
  {
    anchor: "temple",
    eyebrow: "Our Temple",
    title: "Sri Sri Radha Rasabihari Temple",
    layout: "right",
    imageUrl: TEMPLE_PHOTO,
    imageAlt: "The main temple building at ISKCON Juhu",
    body: [
      "The temple at Hare Krishna Land in Juhu is home to the deities of Sri Sri Radha Rasabihari, along with Sri Sri Gaura Nitai and Sri Sri Sita Rama Lakshman Hanuman. It is one of the most visited places of worship in Mumbai.",
      "The doors open early for mangala aarti and the temple remains open through the day for darshan, kirtan and quiet time before the deities. Everyone is welcome, whatever their background or familiarity with the tradition. There is no charge to enter and no requirement to take part in anything.",
      "Alongside the temple hall there is a Govinda's restaurant, a bookstore, and halls used through the year for festivals, classes and community gatherings.",
    ].join("\n\n"),
  },
  {
    anchor: "prabhupada",
    eyebrow: "Founder-Acharya",
    title: "His Divine Grace A.C. Bhaktivedanta Swami Prabhupada",
    layout: "left",
    imageUrl: "",
    imageAlt: "His Divine Grace A.C. Bhaktivedanta Swami Prabhupada",
    body: [
      "Srila Prabhupada was born in Calcutta in 1896. In 1965, at the age of sixty-nine, he travelled by cargo ship to New York with little more than a trunk of books and a request from his spiritual master to carry the teachings of Krishna consciousness to the English-speaking world.",
      "He founded the International Society for Krishna Consciousness in New York in 1966. Over the next eleven years he travelled almost continuously, established temples across the world, and produced translations and commentaries on the Bhagavad-gita, the Srimad-Bhagavatam and the Chaitanya-charitamrita that remain the standard works of the tradition in English.",
      "Hare Krishna Land at Juhu was a project he guided personally in the final years of his life, and the temple here stands as part of that work. He departed in Vrindavan in November 1977.",
    ].join("\n\n"),
  },
  {
    anchor: "mission",
    eyebrow: "Our Mission",
    title: "What the temple is here for",
    layout: "full",
    imageUrl: "",
    imageAlt: "",
    body: [
      "ISKCON exists to make the practice and philosophy of bhakti available to anyone who wants it. In practice that means keeping the temple open and the worship unbroken, teaching from the Bhagavad-gita and the Srimad-Bhagavatam, and offering people a way to take part that fits the life they already have.",
      "It also means service that reaches past the temple gates: feeding people who are hungry, caring for cows, supporting students, and holding festivals that anyone in the city can walk into.",
      "Nothing here depends on belief at the door. People come for the kirtan, for the prasadam, for the quiet, or out of curiosity, and all of that is a fine place to begin.",
    ].join("\n\n"),
  },
  {
    anchor: "service",
    eyebrow: "What We Do",
    title: "Service beyond the temple walls",
    layout: "right",
    imageUrl: "/images/explore/seva-volunteering.webp",
    imageAlt: "Volunteers serving at ISKCON Juhu",
    body: [
      "Anna Daan is the largest of the temple's services: sanctified meals prepared in the temple kitchen and distributed every day, both to those who come here and to families reached through the temple's food relief work.",
      "Gau Seva supports the cows in the temple's care. Sadhu Bhojan provides prasadam for resident devotees and visiting sadhus. Deity seva sponsors the offerings made to the deities through the day.",
      "Beyond that there are Bhagavad-gita courses, youth and student programmes, book distribution, and the festivals that mark the year, from Janmashtami to Gaura Purnima. All of it runs on the time and support given by people who choose to take part.",
    ].join("\n\n"),
  },
];

export async function initializeAboutPage() {
  const existing = await db.select().from(aboutPage);
  if (existing.length > 0) {
    console.log("About page already present, skipping seed");
    return;
  }

  await db.insert(aboutPage).values({
    eyebrow: "About Us",
    title: "About ISKCON Juhu",
    subtitle:
      "Sri Sri Radha Rasabihari Temple on Hare Krishna Land, Juhu — a place of worship, learning and service in the heart of Mumbai, open to everyone.",
    heroImageUrl: TEMPLE_PHOTO,
    heroImageAlt: "Sri Sri Radha Rasabihari temple at ISKCON Juhu",
    metaDescription:
      "About ISKCON Juhu, Sri Sri Radha Rasabihari Temple: our temple, Srila Prabhupada, our mission and the services the temple offers in Mumbai.",
  });

  let order = 0;
  for (const section of SECTIONS) {
    await db.insert(aboutSections).values({
      anchor: section.anchor,
      eyebrow: section.eyebrow,
      title: section.title,
      body: section.body,
      imageUrl: section.imageUrl,
      imageAlt: section.imageAlt,
      layout: section.layout,
      isActive: true,
      sortOrder: order++,
    });
  }

  console.log(`Seeded the about page with ${SECTIONS.length} sections`);
}
