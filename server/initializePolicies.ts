import { db } from "./db";
import { policies } from "@shared/schema";

const DEFAULT_POLICIES = [
  {
    title: "Privacy Policy",
    slug: "privacy-policy",
    order: 1,
    content: `ISKCON Juhu respects your privacy and is committed to protecting the personal information you share with us. This policy explains what we collect, why we collect it, and the choices available to you.

Information We Collect
When you make a donation, register for an event, subscribe to our newsletter, or contact us through this website, we may collect your name, email address, postal address, telephone number, and details of your contribution. Payment card details are entered directly on the secure page of our payment partner and are never stored on our servers.

How We Use Your Information
We use the information you provide to process donations, issue receipts and tax exemption certificates, confirm event registrations, respond to your enquiries, and send occasional updates about temple activities, festivals, and seva opportunities. We do not sell, rent, or trade your personal information to any third party.

Sharing and Disclosure
We share information only with service providers who help us operate this website and process payments, and only to the extent necessary for them to perform that work. We may also disclose information where required by law or to protect the rights and safety of the temple, its devotees, and visitors.

Data Security and Retention
We apply reasonable technical and organisational safeguards to protect your information against loss, misuse, and unauthorised access. Donation records are retained for the period required under applicable accounting and taxation rules.

Cookies
This website uses cookies to keep you signed in, remember your preferences, and understand how the site is used. You may disable cookies in your browser settings, though some features may then not work as intended.

Your Choices
You may ask us to access, correct, or delete the personal information we hold about you, and you may unsubscribe from our mailing list at any time using the link in our emails or by contacting us.

Contact Us
For any question about this Privacy Policy or your personal data, please write to us through the Contact page of this website.`,
  },
  {
    title: "Terms of Service",
    slug: "terms-of-service",
    order: 2,
    content: `These Terms of Service govern your access to and use of the ISKCON Juhu website. By browsing this website or using any of its features, you agree to these terms. Please do not use the site if you do not accept them.

Use of the Website
You may use this website for lawful, personal, and devotional purposes only. You agree not to disrupt the site, attempt to gain unauthorised access to any part of it, upload harmful code, scrape its content by automated means, or use it in any way that could damage the temple's reputation or interfere with another visitor's use of it.

Accounts
If you create an account, you are responsible for keeping your password confidential and for all activity that takes place under your account. Please notify us immediately if you believe your account has been used without your permission. We may suspend or close an account that is used in breach of these terms.

Content and Intellectual Property
All text, images, audio, video, artwork, and design on this website belong to ISKCON Juhu or its licensors and are protected by applicable copyright law. You may view and share this material for personal, non-commercial, devotional use with attribution. Any other reproduction, distribution, or commercial use requires our prior written permission.

Information Accuracy
We publish festival timings, event schedules, and temple information in good faith and update them regularly. Timings may change at short notice on account of festivals, weather, or temple requirements, and we therefore do not warrant that every detail on the site is complete or current at all times.

Third Party Links
This website may link to external sites operated by others. We provide those links for convenience and are not responsible for the content, policies, or practices of any external site.

Limitation of Liability
This website is provided on an "as is" basis. To the extent permitted by law, ISKCON Juhu shall not be liable for any indirect or consequential loss arising from the use of, or inability to use, this website.

Changes and Governing Law
We may revise these terms from time to time, and the revised version takes effect when published on this page. These terms are governed by the laws of India, and the courts at Mumbai shall have exclusive jurisdiction.`,
  },
  {
    title: "Terms and Conditions",
    slug: "terms-and-conditions",
    order: 3,
    content: `These Terms and Conditions apply to donations, seva bookings, and event registrations made through the ISKCON Juhu website.

Donations
All donations made through this website are voluntary and are applied towards the temple's religious, charitable, and humanitarian activities, including food distribution, education, festival celebrations, and the maintenance of the temple premises. Where a donation is offered for a specific seva or category, we apply it to that purpose, subject to the temple's overall requirements.

Payments
Payments are processed by authorised payment gateways over a secure connection. You are responsible for ensuring that the payment details and contact information you provide are accurate and that you are authorised to use the payment instrument. A confirmation is sent to the email address you supply once a payment is successfully processed. If an amount is debited without a confirmation being generated, please contact us with the transaction reference so that we may verify it.

Receipts and Tax Exemption
Official receipts are issued for donations received. Tax exemption certificates are issued in accordance with the provisions applicable at the time of the donation, and it is necessary that you provide accurate identification details for such a certificate to be issued.

Refunds and Cancellations
Donations, once made, are ordinarily treated as final and non-refundable, as funds are committed to temple services soon after receipt. Where a payment has been made in error, has been duplicated, or has been debited more than once for the same transaction, please write to us within seven days of the transaction with the relevant details. Approved refunds are returned to the original payment method, and the credit may take seven to fourteen working days to reflect, depending on your bank or card issuer.

Event Registrations
Registrations for festivals, courses, and temple programmes are subject to available capacity and may be subject to additional conditions notified at the time of registration. The temple may reschedule or cancel a programme where circumstances require it.

Conduct at the Temple
Visitors are requested to dress modestly, maintain silence in the temple hall, follow the instructions of temple staff and volunteers, and respect the sanctity of the premises.

Contact
For any question concerning donations, receipts, or refunds, please reach us through the Contact page of this website.`,
  },
];

export async function initializePolicies() {
  try {
    const existingPolicies = await db.select().from(policies);
    const existingSlugs = new Set(existingPolicies.map((p) => p.slug));

    const missing = DEFAULT_POLICIES.filter((p) => !existingSlugs.has(p.slug));

    if (missing.length === 0) {
      return;
    }

    console.log(`Initializing ${missing.length} default policy page(s)...`);
    await db.insert(policies).values(
      missing.map((p) => ({
        title: p.title,
        slug: p.slug,
        content: p.content,
        isActive: true,
        order: p.order,
      }))
    );
    console.log("Default policy pages initialized successfully");
  } catch (error) {
    console.error("Error initializing policy pages:", error);
  }
}
