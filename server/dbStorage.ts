import { eq, and, desc } from "drizzle-orm";
import { db } from "./db";
import { 
  users, banners, quotes, donationCategories, donationCards, eventDonationCards, bankDetails, eventBankDetails, categoryBankDetails, events, gallery, videos, liveVideos,
  testimonials, contactMessages, socialLinks, donations, subscriptions,
  stats, schedules, blogPosts, processSections, footerSettings, policies, policiesPage,
  siteSettings, quickLinks, homeAbout, exploreCards, homeSections, navLinks, footerLinks,
  eventSevaCategories, eventQuotes, aboutPage, aboutSections,
  type User, type InsertUser, type Banner, type InsertBanner,
  type Quote, type InsertQuote, type DonationCategory, type InsertDonationCategory,
  type DonationCard, type InsertDonationCard, type EventDonationCard, type InsertEventDonationCard,
  type BankDetails, type InsertBankDetails, type CategoryBankDetails, type InsertCategoryBankDetails,
  type Event, type InsertEvent, type Gallery, type InsertGallery,
  type Video, type InsertVideo, type LiveVideo, type InsertLiveVideo, type Testimonial, type InsertTestimonial,
  type ContactMessage, type InsertContactMessage, type SocialLink, type InsertSocialLink,
  type Donation, type InsertDonation, type Subscription, type InsertSubscription,
  type Stat, type InsertStat, type Schedule, type InsertSchedule,
  type BlogPost, type InsertBlogPost, type ProcessSection, type InsertProcessSection, type FooterSettings, type InsertFooterSettings, type Policy, type InsertPolicy, type PoliciesPage, type InsertPoliciesPage,
  type SiteSettings, type InsertSiteSettings, type QuickLink, type InsertQuickLink,
  type HomeAbout, type InsertHomeAbout, type ExploreCard, type InsertExploreCard,
  type HomeSection, type InsertHomeSection,
  type EventSevaCategory, type InsertEventSevaCategory,
  type EventQuote, type InsertEventQuote,
  type AboutPage, type InsertAboutPage,
  type AboutSection, type InsertAboutSection,
  type NavLink, type InsertNavLink, type FooterLink, type InsertFooterLink
} from "@shared/schema";
import type { IStorage } from "./storage";

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user;
  }

  async createUser(user: InsertUser): Promise<User> {
    const [newUser] = await db.insert(users).values(user).returning();
    return newUser;
  }

  async getUsers(): Promise<User[]> {
    return await db.select().from(users);
  }

  async updateUser(id: number, userData: Partial<User>): Promise<User | undefined> {
    const [user] = await db.update(users).set(userData).where(eq(users.id, id)).returning();
    return user;
  }

  async deleteUser(id: number): Promise<boolean> {
    const result = await db.delete(users).where(eq(users.id, id));
    return result.rowCount > 0;
  }

  // Banner operations
  async getBanners(): Promise<Banner[]> {
    try {
      return await db.select().from(banners);
    } catch (error) {
      console.error('Error in getBanners:', error);
      throw error;
    }
  }

  async getBanner(id: number): Promise<Banner | undefined> {
    const [banner] = await db.select().from(banners).where(eq(banners.id, id));
    return banner;
  }

  async createBanner(banner: InsertBanner): Promise<Banner> {
    try {
      console.log('Inserting banner:', banner);
      const [newBanner] = await db.insert(banners).values(banner).returning();
      console.log('Banner created:', newBanner);
      return newBanner;
    } catch (error) {
      console.error('Error in createBanner:', error);
      throw error;
    }
  }

  async updateBanner(id: number, bannerData: Partial<Banner>): Promise<Banner | undefined> {
    const [banner] = await db.update(banners).set(bannerData).where(eq(banners.id, id)).returning();
    return banner;
  }

  async deleteBanner(id: number): Promise<boolean> {
    const result = await db.delete(banners).where(eq(banners.id, id));
    return result.rowCount > 0;
  }

  // Quote operations
  async getQuotes(): Promise<Quote[]> {
    return await db.select().from(quotes);
  }

  async getQuote(id: number): Promise<Quote | undefined> {
    const [quote] = await db.select().from(quotes).where(eq(quotes.id, id));
    return quote;
  }

  async createQuote(quote: InsertQuote): Promise<Quote> {
    const [newQuote] = await db.insert(quotes).values(quote).returning();
    return newQuote;
  }

  async updateQuote(id: number, quoteData: Partial<Quote>): Promise<Quote | undefined> {
    const [quote] = await db.update(quotes).set(quoteData).where(eq(quotes.id, id)).returning();
    return quote;
  }

  async deleteQuote(id: number): Promise<boolean> {
    const result = await db.delete(quotes).where(eq(quotes.id, id));
    return result.rowCount > 0;
  }

  // Donation category operations
  async getDonationCategories(): Promise<DonationCategory[]> {
    return await db.select().from(donationCategories);
  }

  async getDonationCategory(id: number): Promise<DonationCategory | undefined> {
    const [category] = await db.select().from(donationCategories).where(eq(donationCategories.id, id));
    return category;
  }

  async createDonationCategory(category: InsertDonationCategory): Promise<DonationCategory> {
    const [newCategory] = await db.insert(donationCategories).values(category).returning();
    return newCategory;
  }

  async updateDonationCategory(id: number, categoryData: Partial<DonationCategory>): Promise<DonationCategory | undefined> {
    const [category] = await db.update(donationCategories).set(categoryData).where(eq(donationCategories.id, id)).returning();
    return category;
  }

  async deleteDonationCategory(id: number): Promise<{ success: boolean; message?: string; deletedCards?: number }> {
    try {
      // First check if there are any donations referencing this category
      const existingDonations = await db.select().from(donations).where(eq(donations.categoryId, id));
      
      if (existingDonations.length > 0) {
        return {
          success: false,
          message: `Cannot delete category with ${existingDonations.length} existing donation(s). Please contact administrator to handle existing donations first.`
        };
      }

      // Delete related donation cards first
      const deletedCards = await db.delete(donationCards).where(eq(donationCards.categoryId, id));
      const deletedCardsCount = deletedCards.rowCount || 0;

      // Then delete the category
      const result = await db.delete(donationCategories).where(eq(donationCategories.id, id));
      
      return {
        success: result.rowCount > 0,
        deletedCards: deletedCardsCount
      };
    } catch (error) {
      console.error('Error in deleteDonationCategory:', error);
      return {
        success: false,
        message: 'Database error occurred while deleting category'
      };
    }
  }

  // Donation card operations
  async getDonationCards(): Promise<DonationCard[]> {
    return await db.select().from(donationCards);
  }

  async getDonationCard(id: number): Promise<DonationCard | undefined> {
    const [card] = await db.select().from(donationCards).where(eq(donationCards.id, id));
    return card;
  }

  async getDonationCardsByCategory(categoryId: number): Promise<DonationCard[]> {
    return await db.select().from(donationCards)
      .where(eq(donationCards.categoryId, categoryId))
      .orderBy(donationCards.order, donationCards.id);
  }

  async createDonationCard(card: InsertDonationCard): Promise<DonationCard> {
    // Check for existing card with same title and amount in the same category to prevent duplicates
    const existingCard = await db.select().from(donationCards)
      .where(and(
        eq(donationCards.categoryId, card.categoryId),
        eq(donationCards.title, card.title),
        eq(donationCards.amount, card.amount)
      ))
      .limit(1);
    
    if (existingCard.length > 0) {
      console.log('Duplicate card detected, updating existing instead of creating new:', existingCard[0]);
      // Update the existing card with new data
      const [updatedCard] = await db.update(donationCards)
        .set({
          description: card.description,
          imageUrl: card.imageUrl,
          isActive: card.isActive,
          order: card.order
        })
        .where(eq(donationCards.id, existingCard[0].id))
        .returning();
      return updatedCard;
    }
    
    console.log('Creating new card:', card);
    const [newCard] = await db.insert(donationCards).values(card).returning();
    return newCard;
  }

  async updateDonationCard(id: number, cardData: Partial<DonationCard>): Promise<DonationCard | undefined> {
    const [card] = await db.update(donationCards).set(cardData).where(eq(donationCards.id, id)).returning();
    return card;
  }

  async deleteDonationCard(id: number): Promise<boolean> {
    const result = await db.delete(donationCards).where(eq(donationCards.id, id));
    return result.rowCount > 0;
  }

  // Bank details operations
  async getBankDetails(): Promise<BankDetails[]> {
    return await db.select().from(bankDetails);
  }

  async getBankDetail(id: number): Promise<BankDetails | undefined> {
    const [detail] = await db.select().from(bankDetails).where(eq(bankDetails.id, id));
    return detail;
  }

  async createBankDetails(details: InsertBankDetails): Promise<BankDetails> {
    const [newDetails] = await db.insert(bankDetails).values(details).returning();
    return newDetails;
  }

  async updateBankDetails(id: number, detailsData: Partial<BankDetails>): Promise<BankDetails | undefined> {
    const [details] = await db.update(bankDetails).set(detailsData).where(eq(bankDetails.id, id)).returning();
    return details;
  }

  async deleteBankDetails(id: number): Promise<boolean> {
    const result = await db.delete(bankDetails).where(eq(bankDetails.id, id));
    return result.rowCount > 0;
  }

  // Event-specific bank details operations
  async getEventBankDetails(eventId: number): Promise<BankDetails[]> {
    return await db.select().from(eventBankDetails).where(eq(eventBankDetails.eventId, eventId));
  }

  async getEventBankDetail(id: number): Promise<BankDetails | undefined> {
    const [detail] = await db.select().from(eventBankDetails).where(eq(eventBankDetails.id, id));
    return detail;
  }

  async createEventBankDetails(details: any): Promise<BankDetails> {
    const [newDetails] = await db.insert(eventBankDetails).values(details).returning();
    return newDetails;
  }

  async updateEventBankDetails(id: number, detailsData: any): Promise<BankDetails | undefined> {
    const [details] = await db.update(eventBankDetails).set(detailsData).where(eq(eventBankDetails.id, id)).returning();
    return details;
  }

  async deleteEventBankDetails(id: number): Promise<boolean> {
    const result = await db.delete(eventBankDetails).where(eq(eventBankDetails.id, id));
    return (result.rowCount || 0) > 0;
  }

  // Category-specific bank details operations
  async getCategoryBankDetails(categoryId: number): Promise<CategoryBankDetails[]> {
    return await db.select().from(categoryBankDetails).where(eq(categoryBankDetails.categoryId, categoryId));
  }

  async getCategoryBankDetail(id: number): Promise<CategoryBankDetails | undefined> {
    const [detail] = await db.select().from(categoryBankDetails).where(eq(categoryBankDetails.id, id));
    return detail;
  }

  async createCategoryBankDetails(details: InsertCategoryBankDetails): Promise<CategoryBankDetails> {
    const [newDetails] = await db.insert(categoryBankDetails).values(details).returning();
    return newDetails;
  }

  async updateCategoryBankDetails(id: number, detailsData: Partial<CategoryBankDetails>): Promise<CategoryBankDetails | undefined> {
    const [details] = await db.update(categoryBankDetails).set(detailsData).where(eq(categoryBankDetails.id, id)).returning();
    return details;
  }

  async deleteCategoryBankDetails(id: number): Promise<boolean> {
    const result = await db.delete(categoryBankDetails).where(eq(categoryBankDetails.id, id));
    return (result.rowCount || 0) > 0;
  }

  // Event operations
  async getEvents(): Promise<Event[]> {
    return await db.select().from(events);
  }

  async getEvent(id: number): Promise<Event | undefined> {
    const [event] = await db.select().from(events).where(eq(events.id, id));
    return event;
  }

  async createEvent(event: InsertEvent): Promise<Event> {
    const [newEvent] = await db.insert(events).values(event).returning();
    return newEvent;
  }

  async updateEvent(id: number, eventData: Partial<Event>): Promise<Event | undefined> {
    const [event] = await db.update(events).set(eventData).where(eq(events.id, id)).returning();
    return event;
  }

  async deleteEvent(id: number): Promise<{ success: boolean; message?: string }> {
    try {
      // First check if there are any donations referencing this event
      const existingDonations = await db.select().from(donations).where(eq(donations.eventId, id));
      
      if (existingDonations.length > 0) {
        return {
          success: false,
          message: `Cannot delete event with ${existingDonations.length} existing donation(s). Please contact administrator to handle existing donations first.`
        };
      }

      // Delete related event donation cards first
      await db.delete(eventDonationCards).where(eq(eventDonationCards.eventId, id));
      
      // Delete related bank details
      await db.delete(eventBankDetails).where(eq(eventBankDetails.eventId, id));

      // Then delete the event
      const result = await db.delete(events).where(eq(events.id, id));
      
      return {
        success: result.rowCount > 0
      };
    } catch (error) {
      console.error('Error deleting event:', error);
      return {
        success: false,
        message: 'Database error occurred while deleting event'
      };
    }
  }

  // Event donation card operations
  async getEventDonationCards(eventId: number): Promise<EventDonationCard[]> {
    return await db.select().from(eventDonationCards).where(eq(eventDonationCards.eventId, eventId));
  }

  async getEventDonationCard(id: number): Promise<EventDonationCard | undefined> {
    const [card] = await db.select().from(eventDonationCards).where(eq(eventDonationCards.id, id));
    return card;
  }

  async createEventDonationCard(card: InsertEventDonationCard): Promise<EventDonationCard> {
    const [newCard] = await db.insert(eventDonationCards).values(card).returning();
    return newCard;
  }

  async updateEventDonationCard(id: number, cardData: Partial<EventDonationCard>): Promise<EventDonationCard | undefined> {
    const [card] = await db.update(eventDonationCards).set(cardData).where(eq(eventDonationCards.id, id)).returning();
    return card;
  }

  async deleteEventDonationCard(id: number): Promise<boolean> {
    const result = await db.delete(eventDonationCards).where(eq(eventDonationCards.id, id));
    return result.rowCount > 0;
  }

  // Event seva category operations
  async getEventBySlug(slug: string): Promise<Event | undefined> {
    const [event] = await db.select().from(events).where(eq(events.slug, slug));
    return event;
  }

  async getEventSevaCategories(eventId: number): Promise<EventSevaCategory[]> {
    return await db
      .select()
      .from(eventSevaCategories)
      .where(eq(eventSevaCategories.eventId, eventId))
      .orderBy(eventSevaCategories.sortOrder);
  }

  async getEventSevaCategory(id: number): Promise<EventSevaCategory | undefined> {
    const [row] = await db.select().from(eventSevaCategories).where(eq(eventSevaCategories.id, id));
    return row;
  }

  async createEventSevaCategory(data: InsertEventSevaCategory): Promise<EventSevaCategory> {
    const [row] = await db.insert(eventSevaCategories).values(data).returning();
    return row;
  }

  async updateEventSevaCategory(id: number, data: Partial<EventSevaCategory>): Promise<EventSevaCategory | undefined> {
    const [row] = await db
      .update(eventSevaCategories)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(eventSevaCategories.id, id))
      .returning();
    return row;
  }

  async deleteEventSevaCategory(id: number): Promise<boolean> {
    const result = await db.delete(eventSevaCategories).where(eq(eventSevaCategories.id, id));
    return (result.rowCount ?? 0) > 0;
  }

  // Event scripture quotes
  async getEventQuotes(eventId: number): Promise<EventQuote[]> {
    return await db
      .select()
      .from(eventQuotes)
      .where(eq(eventQuotes.eventId, eventId))
      .orderBy(eventQuotes.sortOrder);
  }

  async createEventQuote(data: InsertEventQuote): Promise<EventQuote> {
    const [row] = await db.insert(eventQuotes).values(data).returning();
    return row;
  }

  async updateEventQuote(id: number, data: Partial<EventQuote>): Promise<EventQuote | undefined> {
    const [row] = await db
      .update(eventQuotes)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(eventQuotes.id, id))
      .returning();
    return row;
  }

  async deleteEventQuote(id: number): Promise<boolean> {
    const result = await db.delete(eventQuotes).where(eq(eventQuotes.id, id));
    return (result.rowCount ?? 0) > 0;
  }

  // About page operations
  async getAboutPage(): Promise<AboutPage | undefined> {
    const [row] = await db.select().from(aboutPage);
    return row;
  }

  async upsertAboutPage(data: Partial<InsertAboutPage>): Promise<AboutPage> {
    const existing = await this.getAboutPage();
    if (!existing) {
      const [row] = await db.insert(aboutPage).values(data as InsertAboutPage).returning();
      return row;
    }
    const [row] = await db
      .update(aboutPage)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(aboutPage.id, existing.id))
      .returning();
    return row;
  }

  async getAboutSections(): Promise<AboutSection[]> {
    return await db.select().from(aboutSections).orderBy(aboutSections.sortOrder);
  }

  async createAboutSection(data: InsertAboutSection): Promise<AboutSection> {
    const [row] = await db.insert(aboutSections).values(data).returning();
    return row;
  }

  async updateAboutSection(id: number, data: Partial<AboutSection>): Promise<AboutSection | undefined> {
    const [row] = await db
      .update(aboutSections)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(aboutSections.id, id))
      .returning();
    return row;
  }

  async deleteAboutSection(id: number): Promise<boolean> {
    const result = await db.delete(aboutSections).where(eq(aboutSections.id, id));
    return (result.rowCount ?? 0) > 0;
  }

  // Gallery operations
  async getGalleryItems(): Promise<Gallery[]> {
    return await db.select().from(gallery);
  }

  async getGalleryItem(id: number): Promise<Gallery | undefined> {
    const [item] = await db.select().from(gallery).where(eq(gallery.id, id));
    return item;
  }

  async createGalleryItem(galleryItem: InsertGallery): Promise<Gallery> {
    const [newItem] = await db.insert(gallery).values(galleryItem).returning();
    return newItem;
  }

  async updateGalleryItem(id: number, galleryData: Partial<Gallery>): Promise<Gallery | undefined> {
    const [item] = await db.update(gallery).set(galleryData).where(eq(gallery.id, id)).returning();
    return item;
  }

  async deleteGalleryItem(id: number): Promise<boolean> {
    const result = await db.delete(gallery).where(eq(gallery.id, id));
    return result.rowCount > 0;
  }

  // Video operations
  async getVideos(): Promise<Video[]> {
    return await db.select().from(videos);
  }

  async getVideo(id: number): Promise<Video | undefined> {
    const [video] = await db.select().from(videos).where(eq(videos.id, id));
    return video;
  }

  async createVideo(video: InsertVideo): Promise<Video> {
    const [newVideo] = await db.insert(videos).values(video).returning();
    return newVideo;
  }

  async updateVideo(id: number, videoData: Partial<Video>): Promise<Video | undefined> {
    const [video] = await db.update(videos).set(videoData).where(eq(videos.id, id)).returning();
    return video;
  }

  async deleteVideo(id: number): Promise<boolean> {
    const result = await db.delete(videos).where(eq(videos.id, id));
    return result.rowCount > 0;
  }

  // Live Video operations
  async getLiveVideos(): Promise<LiveVideo[]> {
    return await db.select().from(liveVideos);
  }

  async getLiveVideo(id: number): Promise<LiveVideo | undefined> {
    const [liveVideo] = await db.select().from(liveVideos).where(eq(liveVideos.id, id));
    return liveVideo;
  }

  async createLiveVideo(liveVideo: InsertLiveVideo): Promise<LiveVideo> {
    const [newLiveVideo] = await db.insert(liveVideos).values(liveVideo).returning();
    return newLiveVideo;
  }

  async updateLiveVideo(id: number, liveVideoData: Partial<LiveVideo>): Promise<LiveVideo | undefined> {
    const [liveVideo] = await db.update(liveVideos).set(liveVideoData).where(eq(liveVideos.id, id)).returning();
    return liveVideo;
  }

  async deleteLiveVideo(id: number): Promise<boolean> {
    const result = await db.delete(liveVideos).where(eq(liveVideos.id, id));
    return result.rowCount > 0;
  }

  // Testimonial operations
  async getTestimonials(): Promise<Testimonial[]> {
    return await db.select().from(testimonials);
  }

  async getTestimonial(id: number): Promise<Testimonial | undefined> {
    const [testimonial] = await db.select().from(testimonials).where(eq(testimonials.id, id));
    return testimonial;
  }

  async createTestimonial(testimonial: InsertTestimonial): Promise<Testimonial> {
    const [newTestimonial] = await db.insert(testimonials).values(testimonial).returning();
    return newTestimonial;
  }

  async updateTestimonial(id: number, testimonialData: Partial<Testimonial>): Promise<Testimonial | undefined> {
    const [testimonial] = await db.update(testimonials).set(testimonialData).where(eq(testimonials.id, id)).returning();
    return testimonial;
  }

  async deleteTestimonial(id: number): Promise<boolean> {
    const result = await db.delete(testimonials).where(eq(testimonials.id, id));
    return result.rowCount > 0;
  }

  // Contact message operations
  async getContactMessages(): Promise<ContactMessage[]> {
    return await db.select().from(contactMessages);
  }

  async getContactMessage(id: number): Promise<ContactMessage | undefined> {
    const [message] = await db.select().from(contactMessages).where(eq(contactMessages.id, id));
    return message;
  }

  async createContactMessage(message: InsertContactMessage): Promise<ContactMessage> {
    const [newMessage] = await db.insert(contactMessages).values(message).returning();
    return newMessage;
  }

  async updateContactMessage(id: number, messageData: Partial<ContactMessage>): Promise<ContactMessage | undefined> {
    const [message] = await db.update(contactMessages).set(messageData).where(eq(contactMessages.id, id)).returning();
    return message;
  }

  async markContactMessageAsRead(id: number): Promise<ContactMessage | undefined> {
    const [message] = await db.update(contactMessages)
      .set({ isRead: true })
      .where(eq(contactMessages.id, id))
      .returning();
    return message;
  }

  async deleteContactMessage(id: number): Promise<boolean> {
    const result = await db.delete(contactMessages).where(eq(contactMessages.id, id));
    return result.rowCount > 0;
  }

  // Social link operations
  async getSocialLinks(): Promise<SocialLink[]> {
    return await db.select().from(socialLinks);
  }

  async getSocialLink(id: number): Promise<SocialLink | undefined> {
    const [link] = await db.select().from(socialLinks).where(eq(socialLinks.id, id));
    return link;
  }

  async createSocialLink(link: InsertSocialLink): Promise<SocialLink> {
    const [newLink] = await db.insert(socialLinks).values(link).returning();
    return newLink;
  }

  async updateSocialLink(id: number, linkData: Partial<SocialLink>): Promise<SocialLink | undefined> {
    const [link] = await db.update(socialLinks).set(linkData).where(eq(socialLinks.id, id)).returning();
    return link;
  }

  async deleteSocialLink(id: number): Promise<boolean> {
    const result = await db.delete(socialLinks).where(eq(socialLinks.id, id));
    return result.rowCount > 0;
  }

  // Donation operations
  async getDonations(): Promise<Donation[]> {
    return await db.select().from(donations);
  }

  async getAllDonations(): Promise<any[]> {
    return await db
      .select({
        id: donations.id,
        amount: donations.amount,
        name: donations.name,
        email: donations.email,
        phone: donations.phone,
        address: donations.address,
        panCard: donations.panCard,
        message: donations.message,
        paymentId: donations.paymentId,
        status: donations.status,
        createdAt: donations.createdAt,
        categoryName: donationCategories.name,
        eventTitle: events.title,
        purpose: donations.purpose,
        invoiceNumber: donations.invoiceNumber,
        receiptSent: donations.receiptSent,
        notificationSent: donations.notificationSent
      })
      .from(donations)
      .leftJoin(donationCategories, eq(donations.categoryId, donationCategories.id))
      .leftJoin(events, eq(donations.eventId, events.id))
      .orderBy(desc(donations.createdAt));
  }

  async getDonation(id: number): Promise<Donation | undefined> {
    const [donation] = await db.select().from(donations).where(eq(donations.id, id));
    return donation;
  }

  async getDonationByPaymentId(paymentId: string): Promise<Donation | undefined> {
    const [donation] = await db.select().from(donations).where(eq(donations.paymentId, paymentId));
    return donation;
  }

  async getUserDonations(userId: number): Promise<Donation[]> {
    return await db.select().from(donations).where(eq(donations.userId, userId));
  }

  async createDonation(donation: InsertDonation): Promise<Donation> {
    const [newDonation] = await db.insert(donations).values(donation).returning();
    return newDonation;
  }

  async updateDonation(id: number, donationData: Partial<Donation>): Promise<Donation | undefined> {
    const [donation] = await db.update(donations).set(donationData).where(eq(donations.id, id)).returning();
    return donation;
  }

  async deleteDonation(id: number): Promise<boolean> {
    const result = await db.delete(donations).where(eq(donations.id, id));
    return result.rowCount > 0;
  }

  async getDonationsByDateRange(fromDate: Date, toDate: Date): Promise<any[]> {
    return await db
      .select({
        id: donations.id,
        amount: donations.amount,
        name: donations.name,
        email: donations.email,
        phone: donations.phone,
        address: donations.address,
        panCard: donations.panCard,
        message: donations.message,
        paymentId: donations.paymentId,
        status: donations.status,
        createdAt: donations.createdAt,
        categoryName: donationCategories.name,
        eventTitle: events.title,
        purpose: donations.purpose,
        invoiceNumber: donations.invoiceNumber,
        receiptSent: donations.receiptSent,
        notificationSent: donations.notificationSent
      })
      .from(donations)
      .leftJoin(donationCategories, eq(donations.categoryId, donationCategories.id))
      .leftJoin(events, eq(donations.eventId, events.id))
      .where(and(
        donations.createdAt >= fromDate,
        donations.createdAt <= toDate
      ))
      .orderBy(desc(donations.createdAt));
  }

  // Subscription operations
  async getSubscriptions(): Promise<Subscription[]> {
    return await db.select().from(subscriptions);
  }

  async getSubscription(id: number): Promise<Subscription | undefined> {
    const [subscription] = await db.select().from(subscriptions).where(eq(subscriptions.id, id));
    return subscription;
  }

  async getSubscriptionByEmail(email: string): Promise<Subscription | undefined> {
    const [subscription] = await db.select().from(subscriptions).where(eq(subscriptions.email, email));
    return subscription;
  }

  async createSubscription(subscription: InsertSubscription): Promise<Subscription> {
    const [newSubscription] = await db.insert(subscriptions).values(subscription).returning();
    return newSubscription;
  }

  async updateSubscription(id: number, subscriptionData: Partial<Subscription>): Promise<Subscription | undefined> {
    const [subscription] = await db.update(subscriptions).set(subscriptionData).where(eq(subscriptions.id, id)).returning();
    return subscription;
  }

  async deleteSubscription(id: number): Promise<boolean> {
    const result = await db.delete(subscriptions).where(eq(subscriptions.id, id));
    return result.rowCount > 0;
  }

  // Stats operations
  async getStats(): Promise<Stat[]> {
    return await db.select().from(stats);
  }

  async getStat(id: number): Promise<Stat | undefined> {
    const [stat] = await db.select().from(stats).where(eq(stats.id, id));
    return stat;
  }

  async createStat(stat: InsertStat): Promise<Stat> {
    const [newStat] = await db.insert(stats).values(stat).returning();
    return newStat;
  }

  async updateStat(id: number, statData: Partial<Stat>): Promise<Stat | undefined> {
    const [stat] = await db.update(stats).set(statData).where(eq(stats.id, id)).returning();
    return stat;
  }

  async deleteStat(id: number): Promise<boolean> {
    const result = await db.delete(stats).where(eq(stats.id, id));
    return result.rowCount > 0;
  }

  // Schedule operations
  async getSchedules(): Promise<Schedule[]> {
    return await db.select().from(schedules);
  }

  async getSchedule(id: number): Promise<Schedule | undefined> {
    const [schedule] = await db.select().from(schedules).where(eq(schedules.id, id));
    return schedule;
  }

  async createSchedule(schedule: InsertSchedule): Promise<Schedule> {
    const [newSchedule] = await db.insert(schedules).values(schedule).returning();
    return newSchedule;
  }

  async updateSchedule(id: number, scheduleData: Partial<Schedule>): Promise<Schedule | undefined> {
    const [schedule] = await db.update(schedules).set(scheduleData).where(eq(schedules.id, id)).returning();
    return schedule;
  }

  async deleteSchedule(id: number): Promise<boolean> {
    const result = await db.delete(schedules).where(eq(schedules.id, id));
    return result.rowCount > 0;
  }

  // Blog post operations
  async getBlogPosts(): Promise<BlogPost[]> {
    return await db.select().from(blogPosts);
  }

  async getBlogPost(id: number): Promise<BlogPost | undefined> {
    const [post] = await db.select().from(blogPosts).where(eq(blogPosts.id, id));
    return post;
  }

  async getBlogPostBySlug(slug: string): Promise<BlogPost | undefined> {
    const [post] = await db.select().from(blogPosts).where(eq(blogPosts.slug, slug));
    return post;
  }

  async createBlogPost(post: InsertBlogPost): Promise<BlogPost> {
    const [newPost] = await db.insert(blogPosts).values(post).returning();
    return newPost;
  }

  async updateBlogPost(id: number, postData: Partial<BlogPost>): Promise<BlogPost | undefined> {
    const [post] = await db.update(blogPosts).set(postData).where(eq(blogPosts.id, id)).returning();
    return post;
  }

  async deleteBlogPost(id: number): Promise<boolean> {
    const result = await db.delete(blogPosts).where(eq(blogPosts.id, id));
    return result.rowCount > 0;
  }

  // Process section operations
  async getProcessSection(): Promise<ProcessSection | undefined> {
    const [section] = await db.select().from(processSections).limit(1);
    return section;
  }

  async updateProcessSection(sectionData: Partial<ProcessSection>): Promise<ProcessSection | undefined> {
    const existing = await this.getProcessSection();
    if (!existing) {
      // Create if doesn't exist
      const [newSection] = await db.insert(processSections).values(sectionData as InsertProcessSection).returning();
      return newSection;
    }
    // Update existing
    const [updated] = await db.update(processSections).set(sectionData).where(eq(processSections.id, existing.id)).returning();
    return updated;
  }

  // Footer settings operations
  async getFooterSettings(): Promise<FooterSettings | undefined> {
    const [settings] = await db.select().from(footerSettings).limit(1);
    return settings;
  }

  async updateFooterSettings(settingsData: Partial<FooterSettings>): Promise<FooterSettings | undefined> {
    const existing = await this.getFooterSettings();
    if (!existing) {
      // Create if doesn't exist
      const [newSettings] = await db.insert(footerSettings).values(settingsData as InsertFooterSettings).returning();
      return newSettings;
    }
    // Update existing
    const [updated] = await db.update(footerSettings).set(settingsData).where(eq(footerSettings.id, existing.id)).returning();
    return updated;
  }

  // Policy operations
  async getPolicies(): Promise<Policy[]> {
    return await db.select().from(policies).where(eq(policies.isActive, true)).orderBy(policies.order);
  }

  async getPolicy(id: number): Promise<Policy | undefined> {
    const [policy] = await db.select().from(policies).where(eq(policies.id, id));
    return policy;
  }

  async getPolicyBySlug(slug: string): Promise<Policy | undefined> {
    const [policy] = await db.select().from(policies).where(eq(policies.slug, slug));
    return policy;
  }

  async createPolicy(policy: InsertPolicy): Promise<Policy> {
    const [newPolicy] = await db.insert(policies).values(policy).returning();
    return newPolicy;
  }

  async updatePolicy(id: number, policyData: Partial<Policy>): Promise<Policy | undefined> {
    const [policy] = await db.update(policies).set(policyData).where(eq(policies.id, id)).returning();
    return policy;
  }

  async deletePolicy(id: number): Promise<boolean> {
    const result = await db.delete(policies).where(eq(policies.id, id));
    return result.rowCount > 0;
  }

  async getAllPolicies(): Promise<Policy[]> {
    return await db.select().from(policies).orderBy(policies.order);
  }

  // Policies Page Settings operations
  async getPoliciesPage(): Promise<PoliciesPage | undefined> {
    const [page] = await db.select().from(policiesPage).limit(1);
    return page;
  }

  async updatePoliciesPage(pageData: Partial<PoliciesPage>): Promise<PoliciesPage | undefined> {
    const existing = await this.getPoliciesPage();
    if (!existing) {
      // Create if doesn't exist
      const [newPage] = await db.insert(policiesPage).values(pageData as InsertPoliciesPage).returning();
      return newPage;
    }
    // Update existing
    const [updated] = await db.update(policiesPage).set(pageData).where(eq(policiesPage.id, existing.id)).returning();
    return updated;
  }

  // -------------------------------------------------------------------------
  // Homepage content operations (2026 redesign)
  // -------------------------------------------------------------------------
  async getSiteSettings(): Promise<SiteSettings | undefined> {
    const [row] = await db.select().from(siteSettings).limit(1);
    return row;
  }

  async updateSiteSettings(data: Partial<SiteSettings>): Promise<SiteSettings | undefined> {
    const existing = await this.getSiteSettings();
    if (!existing) {
      const [created] = await db.insert(siteSettings).values(data as InsertSiteSettings).returning();
      return created;
    }
    const [updated] = await db.update(siteSettings)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(siteSettings.id, existing.id)).returning();
    return updated;
  }

  async getQuickLinks(): Promise<QuickLink[]> {
    return await db.select().from(quickLinks).where(eq(quickLinks.isActive, true)).orderBy(quickLinks.order);
  }

  async getAllQuickLinks(): Promise<QuickLink[]> {
    return await db.select().from(quickLinks).orderBy(quickLinks.order);
  }

  async createQuickLink(data: InsertQuickLink): Promise<QuickLink> {
    const [row] = await db.insert(quickLinks).values(data).returning();
    return row;
  }

  async updateQuickLink(id: number, data: Partial<QuickLink>): Promise<QuickLink | undefined> {
    const [row] = await db.update(quickLinks)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(quickLinks.id, id)).returning();
    return row;
  }

  async deleteQuickLink(id: number): Promise<boolean> {
    const result = await db.delete(quickLinks).where(eq(quickLinks.id, id));
    return (result.rowCount ?? 0) > 0;
  }

  async getHomeAbout(): Promise<HomeAbout | undefined> {
    const [row] = await db.select().from(homeAbout).limit(1);
    return row;
  }

  async updateHomeAbout(data: Partial<HomeAbout>): Promise<HomeAbout | undefined> {
    const existing = await this.getHomeAbout();
    if (!existing) {
      const [created] = await db.insert(homeAbout).values(data as InsertHomeAbout).returning();
      return created;
    }
    const [updated] = await db.update(homeAbout)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(homeAbout.id, existing.id)).returning();
    return updated;
  }

  async getExploreCards(): Promise<ExploreCard[]> {
    return await db.select().from(exploreCards).where(eq(exploreCards.isActive, true)).orderBy(exploreCards.order);
  }

  async getAllExploreCards(): Promise<ExploreCard[]> {
    return await db.select().from(exploreCards).orderBy(exploreCards.order);
  }

  async createExploreCard(data: InsertExploreCard): Promise<ExploreCard> {
    const [row] = await db.insert(exploreCards).values(data).returning();
    return row;
  }

  async updateExploreCard(id: number, data: Partial<ExploreCard>): Promise<ExploreCard | undefined> {
    const [row] = await db.update(exploreCards)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(exploreCards.id, id)).returning();
    return row;
  }

  async deleteExploreCard(id: number): Promise<boolean> {
    const result = await db.delete(exploreCards).where(eq(exploreCards.id, id));
    return (result.rowCount ?? 0) > 0;
  }

  async getHomeSections(): Promise<HomeSection[]> {
    return await db.select().from(homeSections).orderBy(homeSections.order);
  }

  async getHomeSection(key: string): Promise<HomeSection | undefined> {
    const [row] = await db.select().from(homeSections).where(eq(homeSections.key, key));
    return row;
  }

  async upsertHomeSection(key: string, data: Partial<HomeSection>): Promise<HomeSection | undefined> {
    const existing = await this.getHomeSection(key);
    if (!existing) {
      const [created] = await db.insert(homeSections).values({ ...data, key } as InsertHomeSection).returning();
      return created;
    }
    const [updated] = await db.update(homeSections)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(homeSections.id, existing.id)).returning();
    return updated;
  }
  // Navigation ---------------------------------------------------------------
  async getNavLinks(): Promise<NavLink[]> {
    return await db.select().from(navLinks).where(eq(navLinks.isActive, true)).orderBy(navLinks.order);
  }

  async getAllNavLinks(): Promise<NavLink[]> {
    return await db.select().from(navLinks).orderBy(navLinks.order);
  }

  async createNavLink(data: InsertNavLink): Promise<NavLink> {
    const [row] = await db.insert(navLinks).values(data).returning();
    return row;
  }

  async updateNavLink(id: number, data: Partial<NavLink>): Promise<NavLink | undefined> {
    const [row] = await db.update(navLinks)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(navLinks.id, id)).returning();
    return row;
  }

  async deleteNavLink(id: number): Promise<boolean> {
    const result = await db.delete(navLinks).where(eq(navLinks.id, id));
    return (result.rowCount ?? 0) > 0;
  }

  // Footer link columns ------------------------------------------------------
  async getFooterLinks(): Promise<FooterLink[]> {
    return await db.select().from(footerLinks).where(eq(footerLinks.isActive, true)).orderBy(footerLinks.order);
  }

  async getAllFooterLinks(): Promise<FooterLink[]> {
    return await db.select().from(footerLinks).orderBy(footerLinks.order);
  }

  async createFooterLink(data: InsertFooterLink): Promise<FooterLink> {
    const [row] = await db.insert(footerLinks).values(data).returning();
    return row;
  }

  async updateFooterLink(id: number, data: Partial<FooterLink>): Promise<FooterLink | undefined> {
    const [row] = await db.update(footerLinks)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(footerLinks.id, id)).returning();
    return row;
  }

  async deleteFooterLink(id: number): Promise<boolean> {
    const result = await db.delete(footerLinks).where(eq(footerLinks.id, id));
    return (result.rowCount ?? 0) > 0;
  }
}
