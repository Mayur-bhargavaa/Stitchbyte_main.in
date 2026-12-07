import type { AuditConfig } from "@/components/audit/AuditLanding";
import { PRICES } from "@/data/prices";
import { AUTOMATION_ITEMS } from "@/data/automation-items";

/**
 * Service, industry and offer landing pages. One template (AuditLanding), many configs.
 *
 * Rules for editing this file:
 * - No invented numbers, clients, awards, guarantees or results. Link to real case studies instead.
 * - Prices come from src/data/prices.ts. Entries there with confirmed:false are planning figures: CONFIRM before running ads.
 * - Lines marked CONFIRM are drafted from the owner's brief and must be checked before running ads to them.
 */

export interface LandingEntry {
  path: string;
  breadcrumb: string;
  metaTitle: string;
  metaDescription: string;
  /** Service name for Service structured data (omit for pure offer pages). */
  serviceName?: string;
  config: AuditConfig;
}

const P_TRISHAAYA = {
  title: "Trishaaya: D2C fashion store and Meta Ads",
  text: "A custom e-commerce platform with a storefront, admin dashboard and coupon engine, plus catalogue and retargeting ad campaigns.",
  href: "/marketing/trishaaya-ecommerce-growth",
};
const P_BASIKALI = {
  title: "Basikali: premium clothing brand",
  text: "An Instagram-first content strategy, full-funnel Meta Ads and collection launch campaigns.",
  href: "/marketing/basikali-performance-marketing",
};
const P_EBO = {
  title: "EBO: electronics retail",
  text: "A technical SEO overhaul and product-page content, with Google Shopping and Meta Ads alongside.",
  href: "/marketing/ebo-digital-growth",
};
const P_AARLO = {
  title: "Aarlo Hotel: direct enquiries",
  text: "A hotel website with a direct enquiry flow, Google My Business optimisation and geo-targeted Meta Ads.",
  href: "/marketing/aarlo-hotel-digital-presence",
};

const quoteFaq = {
  q: "How much will this cost?",
  a: "It depends on what you need. After a short call we give you a written quote with what is included and what is not, so there are no surprises. If you only need a business website, see our Business Launch System at Rs 39,999.",
};

export const LANDING_PAGES: Record<string, LandingEntry> = {
  // ---------------------------------------------------------------- Offer
  "business-launch-system": {
    path: "/business-launch-system",
    breadcrumb: "Business Launch System",
    metaTitle: "Business Launch System: Business Website from Rs 39,999",
    metaDescription:
      "Launch a business website from Rs 39,999 with the Business Launch System: mobile-friendly design, enquiry form, WhatsApp button, SEO setup and your own code.",
    serviceName: "Business Launch System",
    config: {
      chrome: "site",
      productName: "Business Launch System",
      badge: "Business Launch System",
      h1: "Launch your professional business website without the agency complexity.",
      sub: "A business website built to capture enquiries, set up for search and tracking, and owned by you. Delivered in about 7 days once we have your content.", // CONFIRM timeline wording
      cta: "Get Website Quote",
      formNote: "Tell us about your business and we will confirm scope and timeline.",
      challengeLabel: "What should your website do for your business?",
      challengePlaceholder: "e.g. Get more appointment requests, show our menu and take enquiries",
      waText: "Hi StitchByte, I want to know more about the Business Launch System website package.",
      benefits: [
        "A clear starting price: Rs 39,999",
        "Built around getting enquiries by form, call and WhatsApp",
        "Source code ownership",
      ],
      problems: [
        { title: "No website, or an outdated one", text: "Customers look you up online first. A missing or old site costs you trust before they ever call." },
        { title: "Agency quotes are confusing", text: "Long proposals, unclear scope and hidden extras make it hard to compare and decide." },
        { title: "Visitors do not become enquiries", text: "A site that does not guide people to call, message or enquire is just a brochure." },
      ],
      audience: [
        "Local and service businesses launching or replacing their website",
        "Clinics, coaching centres, restaurants, salons and professional services",
        "Startups that need a credible website quickly",
        "Owners who want a fixed starting price instead of an open-ended project",
      ],
      coversTitle: "What you get",
      covers: [
        { title: "Professional business website", text: "Pages that explain what you do, who it is for and how to get in touch." },
        { title: "Responsive design", text: "Built to work on phones, tablets and desktops." },
        { title: "Enquiry capture", text: "Contact form plus call and WhatsApp buttons so visitors can reach you the way they prefer." },
        { title: "Basic on-page SEO", text: "Page titles, descriptions, headings and a sitemap so search engines can read your site." },
        { title: "Analytics", text: "Set up so you can see visits and where enquiries come from." },
        { title: "Source code ownership", text: "The code is yours. You are not locked into us." },
      ],
      pricing: {
        name: "Business Launch System",
        price: "Rs 39,999",
        priceNote: "Starting price. Final scope is confirmed in writing before you pay.", // CONFIRM
        included: [
          "Professional business website",
          "Responsive design for mobile, tablet and desktop",
          "Contact form and WhatsApp enquiry button",
          "Basic on-page SEO setup",
          "Analytics setup",
          "Source code ownership",
        ],
        notIncluded: [
          "Ongoing advertising or SEO campaigns (available separately)",
          "Custom software, e-commerce stores and complex integrations (quoted separately)",
          "Hosting, domain and maintenance terms are agreed on the call", // CONFIRM
        ],
      },
      steps: [
        { title: "Share your details", text: "Fill the short form. We reply to confirm scope, timeline and what we need from you." },
        { title: "We build", text: "You send your logo, text and images. We design and build your site and show you progress." },
        { title: "Review and launch", text: "You review, we fix feedback and publish. You receive the code." },
      ],
      proof: [P_AARLO, P_TRISHAAYA],
      faqs: [
        { q: "Can you really launch in 7 days?", a: "Yes, when we have your content (logo, text and images) ready. If your project is larger, we will tell you the real timeline before you commit." },
        { q: "What is not included in Rs 39,999?", a: "Advertising, ongoing SEO, custom software, online stores and complex integrations are quoted separately. We confirm the exact scope in writing before you pay." },
        { q: "Do I own the website?", a: "Yes. You receive the source code." },
        { q: "What about hosting and my domain?", a: "We discuss hosting, domain and maintenance on the call and put them in the quote, so nothing is added later without your approval." },
        { q: "Can I add SEO or ads later?", a: "Yes. Many clients start with the website and add marketing once it is live." },
      ],
    },
  },

  // ------------------------------------------------------------ Industries
  "industries/ecommerce": {
    path: "/industries/ecommerce",
    breadcrumb: "E-commerce",
    metaTitle: "E-commerce Growth: Store, Ads and SEO for Online Brands",
    metaDescription:
      "Turn more store visitors into customers. StitchByte builds online stores and runs Meta Ads, SEO and retargeting for e-commerce brands. Get a free growth audit.",
    serviceName: "E-commerce store development and growth marketing",
    config: {
      chrome: "site",
      productName: "Free E-commerce Growth Audit",
      badge: "For online stores and D2C brands",
      h1: "Turn more store visitors into customers.",
      sub: "Your store gets traffic, but how many visitors actually buy? We review your store, ads and tracking, and show you what to fix first.",
      cta: "Get Free E-commerce Growth Audit",
      challengeLabel: "What is your biggest store problem?",
      challengePlaceholder: "e.g. Lots of visits and add-to-carts, but few orders",
      waText: "Hi StitchByte, I want a free e-commerce growth audit for my store.",
      benefits: [
        "A review of your store from a shopper's point of view",
        "A clear list of what to fix first, in priority order",
        "No obligation to hire us",
      ],
      problems: [
        { title: "Traffic that does not buy", text: "Visitors browse and leave. Product pages, checkout friction and trust gaps are common reasons." },
        { title: "Ads without clear tracking", text: "If purchases are not tracked properly, ad platforms cannot find more buyers and you cannot see what works." },
        { title: "Selling through DMs and WhatsApp", text: "Orders by chat are hard to scale and hard to measure. A proper store with payments fixes both." },
      ],
      audience: [
        "D2C and online retail brands on Shopify or a custom store",
        "Brands selling through Instagram and WhatsApp that want a real store",
        "Stores running Meta Ads that want better tracking and retargeting",
        "Brands that want more organic traffic from search",
      ],
      coversTitle: "What we review",
      covers: [
        { title: "Product and checkout experience", text: "Where shoppers hesitate, from product page to payment." },
        { title: "Meta Ads and catalogue setup", text: "Campaign structure, catalogue sync, retargeting and audiences." },
        { title: "Conversion tracking", text: "Pixel and server-side events, so purchases are counted correctly." },
        { title: "SEO foundations", text: "Product and category pages, speed, structure and schema." },
        { title: "Store performance on mobile", text: "Speed and layout on the devices most shoppers use." },
        { title: "Retention and follow-up", text: "Abandoned carts, WhatsApp follow-up and repeat purchase paths." },
      ],
      steps: [
        { title: "Send your store link", text: "Share your store and your biggest problem through the short form." },
        { title: "We review", text: "Our team looks at your store, ads and tracking." },
        { title: "We walk you through it", text: "We explain what we found and what to fix first." },
      ],
      proof: [P_TRISHAAYA, P_BASIKALI, P_EBO],
      faqs: [
        { q: "Is the audit free?", a: "Yes. There is no charge and no obligation." },
        { q: "Do you work with Shopify?", a: "Yes. We also build custom stores. We will recommend what fits your business." },
        { q: "Do you run the ads as well?", a: "Yes, if you want. We can build the store, set up tracking and run Meta Ads, or only help with the part you need." },
        quoteFaq,
      ],
    },
  },

  "industries/hospitality": {
    path: "/industries/hospitality",
    breadcrumb: "Hospitality",
    metaTitle: "Hospitality: Direct Bookings for Hotels and Resorts",
    metaDescription:
      "Increase direct booking enquiries and reduce dependence on OTAs. Websites, Google My Business and Meta Ads for hotels. Get a free hospitality growth audit.",
    serviceName: "Hotel website, local SEO and Meta Ads",
    config: {
      chrome: "site",
      productName: "Free Hospitality Growth Audit",
      badge: "For hotels, resorts and stays",
      h1: "Increase direct bookings. Reduce your dependence on OTAs.",
      sub: "Stop depending entirely on OTAs. We review how guests find and contact your property, and show what would bring more direct enquiries.",
      cta: "Get Hospitality Growth Audit",
      challengeLabel: "What would you like to improve?",
      challengePlaceholder: "e.g. Most of our bookings come through OTAs and we pay high commission",
      waText: "Hi StitchByte, I want a free hospitality growth audit for my property.",
      benefits: [
        "A review of how guests find and contact you",
        "Clear steps to bring in more direct enquiries",
        "No obligation to hire us",
      ],
      problems: [
        { title: "Dependence on OTAs", text: "Commission on every booking adds up, and the guest relationship belongs to the platform, not you." },
        { title: "No strong website or direct booking path", text: "Guests who find you online need an easy way to enquire or book with you directly." },
        { title: "Weak local visibility", text: "If your Google profile is thin, nearby guests choose properties that look better online." },
      ],
      audience: [
        "Hotels, resorts, guest houses and homestays",
        "Properties paying heavy OTA commission",
        "Properties with no website or an outdated one",
        "Owners who want more WhatsApp and phone enquiries",
      ],
      coversTitle: "What we review",
      covers: [
        { title: "Website and enquiry flow", text: "Photos, rooms, amenities, and how easily a guest can enquire or book directly." },
        { title: "Google My Business", text: "Profile completeness, photos, categories, posts and review handling." },
        { title: "Local search visibility", text: "How you appear for searches near your property." },
        { title: "Meta Ads for direct enquiries", text: "Geo-targeted awareness and enquiry campaigns." },
        { title: "WhatsApp and call handling", text: "How quickly and clearly enquiries get a reply." },
        { title: "Tracking", text: "Whether you can see which channel brings direct enquiries." },
      ],
      steps: [
        { title: "Send your property details", text: "Share your property and what you want to improve through the short form." },
        { title: "We review", text: "Our team looks at your website, Google profile and online presence." },
        { title: "We walk you through it", text: "We explain what we found and what to do first." },
      ],
      proof: [P_AARLO],
      faqs: [
        { q: "Is the audit free?", a: "Yes. There is no charge and no obligation." },
        { q: "Will this remove my OTA listings?", a: "No. The goal is to add a stronger direct channel next to your OTA listings, so you rely on them less over time." },
        { q: "Can you build the website too?", a: "Yes. We build hotel websites with a direct enquiry flow and can add Google My Business and ad support." },
        quoteFaq,
      ],
    },
  },

  "industries/local-business": {
    path: "/industries/local-business",
    breadcrumb: "Local business",
    metaTitle: "Websites and Marketing for Local Businesses",
    metaDescription:
      "A website, Google profile and local marketing that bring calls and WhatsApp enquiries to your local business. Get a free website audit from StitchByte.",
    serviceName: "Website and local marketing for local businesses",
    config: {
      chrome: "site",
      productName: "Free Website Audit (Local Business)",
      badge: "For local and service businesses",
      h1: "Get more calls and WhatsApp enquiries from people searching near you.",
      sub: "Clinics, salons, coaching centres, contractors and shops win customers who search locally. We review your website and Google presence and show what to fix first.",
      cta: "Get My Free Audit",
      challengeLabel: "What is your biggest problem right now?",
      challengePlaceholder: "e.g. People find us on Google but do not call",
      waText: "Hi StitchByte, I want a free audit for my local business.",
      benefits: [
        "A review of your website and Google profile",
        "A clear list of what to fix first",
        "No obligation to hire us",
      ],
      problems: [
        { title: "Customers cannot find you online", text: "If your business is missing or thin on Google, nearby customers pick someone else." },
        { title: "A website that does not get enquiries", text: "Slow, outdated or hard-to-use sites lose people before they call." },
        { title: "Enquiries get lost", text: "Messages arrive on different channels and nobody follows up in time." },
      ],
      audience: [
        "Clinics, salons, gyms and coaching centres",
        "Contractors, repair and home-service businesses",
        "Retail shops and restaurants that want more local customers",
        "Professionals such as lawyers, accountants and consultants",
      ],
      covers: [
        { title: "Website", text: "Whether a first-time visitor understands what you do and how to contact you." },
        { title: "Google profile", text: "Completeness, photos, reviews and categories." },
        { title: "Calls to action", text: "Call, directions and WhatsApp buttons, especially on mobile." },
        { title: "Local search", text: "How you show up for searches in your area." },
        { title: "Follow-up", text: "How fast and consistently enquiries get an answer." },
        { title: "Tracking", text: "Whether you can see where enquiries come from." },
      ],
      steps: [
        { title: "Send your details", text: "Fill the short form with your business and your biggest problem." },
        { title: "We review", text: "Our team looks at your website and Google presence." },
        { title: "We share what we found", text: "We explain what to fix first." },
      ],
      proof: [P_AARLO],
      faqs: [
        { q: "Is the audit free?", a: "Yes. There is no charge and no obligation." },
        { q: "I do not have a website. Can I still apply?", a: "Yes. We will advise on what you need. Our Business Launch System starts at Rs 39,999." },
        quoteFaq,
      ],
    },
  },

  "industries/startups": {
    path: "/industries/startups",
    breadcrumb: "Startups",
    metaTitle: "Product Development and Growth for Startups",
    metaDescription:
      "Launch your startup's website, MVP and early marketing with one team. Custom software, UI/UX and growth marketing from StitchByte, with a written quote first.",
    serviceName: "Startup website, MVP development and growth",
    config: {
      chrome: "site",
      productName: "Startup Enquiry",
      badge: "For startups and founders",
      h1: "Build your product, find your first customers, and automate the busywork.",
      sub: "Early-stage teams need a credible website, a working product and a way to reach customers, without hiring three agencies. Tell us what you are building.",
      cta: "Talk to StitchByte",
      formNote: "Tell us about your idea and we will reply with next steps.",
      challengeLabel: "What are you building?",
      challengePlaceholder: "e.g. A booking app for service providers, or a landing page to test demand",
      waText: "Hi StitchByte, I am a founder and want to discuss building my product.",
      benefits: [
        "Website, product and marketing from one team",
        "Source code ownership",
        "Honest advice on what to build first",
      ],
      problems: [
        { title: "Too many things to build at once", text: "A website, a product, tracking and marketing all compete for the same small budget." },
        { title: "Building before testing demand", text: "A focused landing page and early campaign can show interest before a full build." },
        { title: "Manual operations from day one", text: "Leads, follow-ups and reports done by hand take founder time. Automation gives it back." },
      ],
      audience: [
        "Founders launching a first product or MVP",
        "Startups that need a credible website quickly",
        "Early-stage teams planning lead generation and automation",
        "Founders who want to own their code",
      ],
      coversTitle: "How we can help",
      covers: [
        { title: "Website and landing pages", text: "A clear site that explains the product and captures interest." },
        { title: "Custom software and MVPs", text: "Web and mobile products built on modern stacks." },
        { title: "UI/UX design", text: "Interfaces designed around real user tasks." },
        { title: "Growth marketing", text: "Meta Ads and SEO for early customer acquisition." },
        { title: "Automation", text: "WhatsApp, CRM and workflow automation to reduce manual work." },
        { title: "Source code ownership", text: "You keep the code." },
      ],
      steps: [
        { title: "Tell us what you are building", text: "Share your idea, stage and timeline." },
        { title: "We scope it", text: "We suggest what to build first and give a written quote." },
        { title: "We build and launch", text: "We deliver in stages so you can see progress." },
      ],
      proof: [P_TRISHAAYA],
      faqs: [
        { q: "Do you build MVPs?", a: "Yes. We build custom web and mobile products. We will suggest the smallest version worth launching first." },
        { q: "Do I own the code?", a: "Yes. You receive the source code." },
        quoteFaq,
      ],
    },
  },

  "industries/real-estate": {
    path: "/industries/real-estate",
    breadcrumb: "Real estate",
    metaTitle: "Lead Generation and Websites for Real Estate",
    metaDescription:
      "Property websites, lead capture and instant WhatsApp follow-up for real estate businesses, so fewer enquiries go cold. Get a free audit from StitchByte.",
    serviceName: "Real estate website, lead capture and follow-up",
    config: {
      chrome: "site",
      productName: "Free Website Audit (Real Estate)",
      badge: "For brokers, developers and agents",
      h1: "Capture more property enquiries and follow up before they go cold.",
      sub: "Property buyers enquire with several brokers at once. We review how you capture and answer enquiries, and show how to respond faster.",
      cta: "Get My Free Audit",
      challengeLabel: "What is your biggest challenge?",
      challengePlaceholder: "e.g. We get enquiries from ads but cannot follow up quickly",
      waText: "Hi StitchByte, I want a free audit for my real estate business.",
      benefits: [
        "A review of how you capture and answer enquiries",
        "Clear steps to respond faster",
        "No obligation to hire us",
      ],
      problems: [
        { title: "Slow replies lose buyers", text: "Buyers contact many brokers. The first helpful reply often wins the conversation." },
        { title: "Property pages that do not convert", text: "Listings without clear details, photos and a contact path lose interested buyers." },
        { title: "No view of lead sources", text: "Without tracking you cannot tell which ads or listings bring serious buyers." },
      ],
      audience: [
        "Real estate brokers and agencies",
        "Developers with project websites",
        "Agents running Meta Ads for property leads",
        "Teams handling enquiries by phone and WhatsApp",
      ],
      covers: [
        { title: "Website and listings", text: "Property pages, details, photos and clear contact paths." },
        { title: "Lead capture", text: "Forms, WhatsApp and call buttons that reach your team quickly." },
        { title: "Follow-up", text: "How fast and consistently enquiries get a reply." },
        { title: "Ads and tracking", text: "Whether ad leads are tracked from click to site visit." },
        { title: "Automation options", text: "WhatsApp and CRM automation for qualification and reminders." },
        { title: "Local search", text: "How you appear for property searches in your area." },
      ],
      steps: [
        { title: "Send your details", text: "Share your website and your biggest challenge." },
        { title: "We review", text: "Our team looks at your site, enquiry flow and tracking." },
        { title: "We share findings", text: "We explain what to fix first." },
      ],
      faqs: [
        { q: "Is the audit free?", a: "Yes. There is no charge and no obligation." },
        { q: "Do you have a real estate case study?", a: "Not published yet. We can show related work on lead capture, websites and Meta Ads on our case studies page." },
        quoteFaq,
      ],
    },
  },

  // -------------------------------------------------------------- Services
  "website-development": {
    path: "/website-development",
    breadcrumb: "Website development",
    metaTitle: "Website Development for Business Enquiries",
    metaDescription:
      "Business websites built to capture enquiries, not just to exist. Mobile-friendly, SEO-ready and tracked. Basic sites from ₹25,000; Launch System ₹39,999.",
    serviceName: "Website development",
    config: {
      chrome: "site",
      productName: "Website Development Enquiry",
      badge: "Website development",
      h1: "A website built to bring you enquiries, not just to exist.",
      sub: "We design and build business websites around what visitors need to do: understand your offer, trust you and contact you.",
      cta: "Get Website Quote",
      formNote: "Tell us about your website and we will reply with a written quote.",
      challengeLabel: "What do you need?",
      challengePlaceholder: "e.g. A new website for my clinic, or a redesign of our current site",
      waText: "Hi StitchByte, I want a quote for website development.",
      benefits: [
        "Starting prices shown up front: from ₹25,000",
        "Built for enquiries by form, call and WhatsApp",
        "Source code ownership",
      ],
      problems: [
        { title: "Visitors, but few enquiries", text: "The site does not guide people to a clear next step." },
        { title: "Slow or broken on phones", text: "Most visitors use mobile, and a poor mobile experience loses them." },
        { title: "Hard to update", text: "Small changes take too long or cost too much." },
      ],
      audience: [
        "Businesses launching a website for the first time",
        "Businesses replacing an outdated or slow site",
        "Companies that want a site tied to their lead process",
        "Owners who want to own their code",
      ],
      coversTitle: "What you get",
      covers: [
        { title: "Clear page structure", text: "Pages that answer what you do, who it is for and why to trust you." },
        { title: "Mobile-first build", text: "Designed for phones first, then tablets and desktops." },
        { title: "Enquiry capture", text: "Forms, call and WhatsApp buttons wired to your team." },
        { title: "SEO foundations", text: "Titles, descriptions, headings, schema and a sitemap." },
        { title: "Analytics and tracking", text: "So you can see visits and where enquiries come from." },
        { title: "Handover", text: "You receive the code and a walkthrough." },
      ],
      steps: [
        { title: "Discuss and scope (1-3 days)", text: "A short call to understand your business and goals, then a written quote." },
        { title: "Design and build (about 1-3 weeks)", text: "We build and share progress. A Business Launch System site can launch in about 7 days once we have your content." },
        { title: "Launch and handover (2-4 days)", text: "We publish, check tracking and hand over the code with a walkthrough." },
      ],
      pricing: [
        {
          name: PRICES.websiteBasic.label,
          price: PRICES.websiteBasic.price,
          priceNote: "A clean, fast business website. Final price depends on pages and features; you get it in writing.",
          included: ["Up to a few core pages", "Mobile-friendly design", "Enquiry form and WhatsApp button", "Basic SEO setup", "Source code ownership"],
          notIncluded: ["Domain and hosting fees", "Ongoing ads or SEO work", "GST, charged as applicable"],
        },
        {
          name: PRICES.businessLaunch.label,
          price: PRICES.businessLaunch.price,
          priceNote: "The fuller packaged launch. See exactly what is included.",
          included: ["Professional business website", "Responsive design", "Enquiry form and WhatsApp button", "Basic SEO and analytics setup", "Source code ownership"],
          notIncluded: ["Domain and hosting fees", "Ongoing ads or SEO work", "GST, charged as applicable"],
        },
      ],
      proof: [P_AARLO, P_TRISHAAYA],
      faqs: [
        { q: "How much does a website cost?", a: "A basic business website starts from ₹25,000. Our fuller Business Launch System starts from ₹39,999. Larger or custom builds are quoted after a call, in writing, with what is included and what is not." },
        { q: "How long does it take?", a: "A Business Launch System website can launch in about 7 days once we have your content. Bigger projects take longer and we give the real timeline up front." },
        { q: "Do I own the code?", a: "Yes." },
        { q: "Can you redesign my existing site?", a: "Yes. We can also run a free website audit first to find what to change." },
      ],
    },
  },

  "shopify-development": {
    path: "/shopify-development",
    breadcrumb: "Shopify development",
    metaTitle: "Shopify Development for Online Stores",
    metaDescription:
      "Shopify stores set up for conversion, tracking and growth: store build, theme customisation, Meta Pixel and catalogue setup from StitchByte. Get a quote.",
    serviceName: "Shopify development",
    config: {
      chrome: "site",
      productName: "Shopify Development Enquiry",
      badge: "Shopify development",
      h1: "A Shopify store set up to turn visitors into buyers.",
      sub: "Store build, product and checkout setup, tracking and ad-ready catalogues for brands that want to sell online.",
      cta: "Get Shopify Quote",
      formNote: "Tell us about your store and we will reply with a written quote.",
      challengeLabel: "What do you need?",
      challengePlaceholder: "e.g. A new Shopify store, or fixes to improve conversion",
      waText: "Hi StitchByte, I want a quote for Shopify development.",
      benefits: [
        "Store design and setup focused on conversion",
        "Pixel and catalogue set up for advertising",
        "Clear written quote before you commit",
      ],
      problems: [
        { title: "A store that looks fine but does not sell", text: "Weak product pages and checkout friction lose buyers." },
        { title: "Ads cannot optimise", text: "Without correct tracking and a synced catalogue, ad platforms cannot find buyers." },
        { title: "Theme limits", text: "Template constraints get in the way of what your brand needs." },
      ],
      audience: [
        "Brands launching on Shopify",
        "Existing stores that want better conversion",
        "Stores preparing to run Meta Ads",
        "Sellers moving from Instagram and WhatsApp orders to a store",
      ],
      coversTitle: "What you get",
      covers: [
        { title: "Store setup", text: "Products, collections, pages, shipping and payment setup." },
        { title: "Theme customisation", text: "Layout and design changes to fit your brand." },
        { title: "Conversion improvements", text: "Product page and checkout improvements." },
        { title: "Tracking", text: "Meta Pixel and purchase events set up correctly." },
        { title: "Catalogue for ads", text: "Product catalogue ready for dynamic ads." },
        { title: "Handover", text: "A walkthrough so your team can manage the store." },
      ],
      steps: [
        { title: "Discuss and scope", text: "We learn about your products and goals." },
        { title: "Build and connect", text: "We set up the store, payments and tracking." },
        { title: "Launch and review", text: "We launch and check that orders and events are recorded." },
      ],
      faqs: [
        { q: "Do you build custom stores as well?", a: "Yes. We build custom e-commerce platforms when Shopify is not the right fit. We will recommend what suits your business." },
        { q: "Can you also run my ads?", a: "Yes, if you want. See our e-commerce page for how we approach it." },
        quoteFaq,
      ],
    },
  },

  "custom-software": {
    path: "/custom-software",
    breadcrumb: "Custom software",
    metaTitle: "Custom Software and App Development",
    metaDescription:
      "Custom web and mobile software, dashboards and integrations built around how your business works. You own the source code. Get a written quote from StitchByte.",
    serviceName: "Custom software development",
    config: {
      chrome: "site",
      productName: "Custom Software Enquiry",
      badge: "Custom software development",
      h1: "Software built around how your business actually works.",
      sub: "Web apps, mobile apps, dashboards and integrations, built on modern stacks and delivered with source code you own.",
      cta: "Talk to StitchByte",
      formNote: "Describe what you need and we will reply with next steps.",
      challengeLabel: "What do you want to build?",
      challengePlaceholder: "e.g. An internal dashboard for orders, or a customer app",
      waText: "Hi StitchByte, I want to discuss custom software for my business.",
      benefits: [
        "Built around your process, not a generic template",
        "Source code ownership",
        "Written scope and quote before work starts",
      ],
      problems: [
        { title: "Tools that do not fit", text: "Off-the-shelf software forces you to change how you work." },
        { title: "Work spread across spreadsheets", text: "Data copied by hand between tools causes delays and errors." },
        { title: "Needing a product, not a website", text: "Logins, payments, dashboards and integrations need real software." },
      ],
      audience: [
        "Businesses with a process that standard tools do not handle",
        "Startups building a first product",
        "Teams that want dashboards, portals or internal tools",
        "Businesses that need integrations between existing systems",
      ],
      coversTitle: "What we build",
      covers: [
        { title: "Web applications", text: "Customer portals, dashboards, booking and ordering systems." },
        { title: "Mobile apps", text: "Apps for iOS and Android." },
        { title: "E-commerce platforms", text: "Custom stores with admin panels and payments." },
        { title: "Integrations and APIs", text: "Connecting your tools and data." },
        { title: "UI/UX design", text: "Interfaces designed around user tasks." },
        { title: "Source code ownership", text: "You receive the code." },
      ],
      steps: [
        { title: "Discovery", text: "We learn your process and agree on what to build first." },
        { title: "Build in stages", text: "You see working software as it develops." },
        { title: "Launch and support", text: "We deploy, hand over and agree on support." },
      ],
      proof: [P_TRISHAAYA],
      faqs: [
        { q: "What technologies do you use?", a: "We build mainly with Next.js, Node.js and MongoDB, and choose the right tools for each project." },
        { q: "Do I own the code?", a: "Yes. You receive the source code." },
        { q: "Can I see examples?", a: "See our customized projects and case studies." },
        quoteFaq,
      ],
    },
  },

  seo: {
    path: "/seo",
    breadcrumb: "SEO",
    metaTitle: "SEO Services for Business Growth",
    metaDescription:
      "Technical SEO, on-page optimisation and content for businesses that want more organic enquiries. Get a free SEO audit from StitchByte, then a written plan.",
    serviceName: "Search engine optimisation",
    config: {
      chrome: "site",
      productName: "SEO Enquiry",
      badge: "SEO services",
      h1: "Get found by customers who are already searching for what you sell.",
      sub: "We fix the technical issues that hold your site back and build pages around what your customers search for.",
      cta: "Get Free SEO Audit",
      challengeLabel: "What is your SEO problem?",
      challengePlaceholder: "e.g. We do not appear on Google for our main services",
      waText: "Hi StitchByte, I want a free SEO audit for my website.",
      benefits: [
        "A review of technical and on-page issues",
        "Priority list of what to fix first",
        "No obligation to hire us",
      ],
      problems: [
        { title: "Invisible on Google", text: "Competitors appear for searches that should bring you customers." },
        { title: "Technical problems", text: "Slow pages, missing tags and duplicate content hold rankings back." },
        { title: "Traffic that does not enquire", text: "Ranking for the wrong terms brings visitors who never buy." },
      ],
      audience: [
        "Businesses that want more organic enquiries",
        "Online stores that want more search traffic",
        "Local businesses that want to appear in nearby searches",
        "Sites that dropped in rankings",
      ],
      coversTitle: "What we do",
      covers: [
        { title: "Technical SEO", text: "Speed, crawlability, structure, canonicals and schema." },
        { title: "On-page optimisation", text: "Titles, descriptions, headings and internal links." },
        { title: "Keyword research", text: "Terms customers use when they are ready to buy or enquire." },
        { title: "Content", text: "Pages and articles that answer real questions." },
        { title: "Local SEO", text: "Google My Business and location relevance." },
        { title: "Reporting", text: "Clear updates on what changed and what is next." },
      ],
      steps: [
        { title: "Audit", text: "We review your site and search presence." },
        { title: "Fix and build", text: "We fix technical issues and build priority pages." },
        { title: "Review and improve", text: "We track progress and keep improving." },
      ],
      proof: [P_EBO],
      faqs: [
        { q: "How long does SEO take?", a: "It depends on your site and competition. SEO builds over months, not days, and we will not promise rankings or timelines we cannot control." },
        { q: "Is the audit free?", a: "Yes. There is no charge and no obligation." },
        quoteFaq,
      ],
    },
  },

  "meta-ads": {
    path: "/meta-ads",
    breadcrumb: "Meta Ads and Social Media",
    metaTitle: "Meta Ads and Social Media Management",
    metaDescription:
      "Facebook and Instagram ads with proper tracking and follow-up, plus social media content. Meta Ads from ₹15,000 a month plus ad spend. Get a free audit first.",
    serviceName: "Meta (Facebook and Instagram) advertising and social media management",
    config: {
      chrome: "site",
      productName: "Meta Ads Enquiry",
      badge: "Meta Ads and Social Media",
      h1: "Meta Ads and social media built around leads and customers, not just clicks.",
      sub: "Paid campaigns, landing pages, tracking and follow-up, plus the social content that backs them up, so you can see which ads bring real enquiries.",
      cta: "Get Free Meta Ads Audit",
      challengeLabel: "What is your ads problem?",
      challengePlaceholder: "e.g. We spend on ads but cannot tell which leads are good",
      waText: "Hi StitchByte, I want a free Meta Ads audit.",
      benefits: [
        "A review of your campaigns, landing pages and tracking",
        "Clear list of what to fix first",
        "No obligation to hire us",
      ],
      problems: [
        { title: "Spend without clear results", text: "You pay for clicks but cannot tell which become customers." },
        { title: "Generic landing pages", text: "Sending every ad to the homepage wastes the click." },
        { title: "Slow follow-up", text: "Leads go cold when nobody replies quickly." },
      ],
      audience: [
        "Businesses already running Meta Ads",
        "Businesses planning to start",
        "Online stores and local businesses",
        "Teams who want lead tracking connected to their sales process",
      ],
      coversTitle: "What we do",
      covers: [
        { title: "Campaign strategy", text: "Offers, audiences and creative direction." },
        { title: "Landing pages", text: "Pages that match each ad's promise." },
        { title: "Tracking", text: "Pixel and Conversions API with event de-duplication." },
        { title: "Creative testing", text: "Structured tests of hooks, formats and offers." },
        { title: "Lead follow-up", text: "Instant alerts, WhatsApp and email follow-up." },
        { title: "Social media content", text: "Posts, reels and creatives on a regular calendar, designed to match your ads." },
        { title: "Reporting", text: "Cost per lead and what happens to leads after." },
      ],
      steps: [
        { title: "Audit (2-3 days)", text: "We review your account, pages and tracking." },
        { title: "Set up (about 1 week)", text: "We fix tracking and build the campaign and landing page." },
        { title: "Test and improve (first 2-4 weeks)", text: "We test creative and offers, then report clearly. Results build over months, not days." },
      ],
      pricing: [
        {
          name: PRICES.metaAds.label,
          price: PRICES.metaAds.price,
          priceNote: `${PRICES.metaAds.unit}. Your ad spend goes directly to Meta and is separate.`,
          included: ["Campaign strategy and setup", "Landing page recommendations", "Pixel and Conversions API tracking", "Creative testing", "Monthly reporting"],
          notIncluded: ["Ad spend paid to Meta", "Graphic design and content production, see below", "GST, charged as applicable"],
        },
        {
          name: PRICES.socialDesign.label,
          price: PRICES.socialDesign.price,
          priceNote: `${PRICES.socialDesign.unit}. Scope depends on how many posts and creatives you need.`,
          included: ["Content calendar", "Designed posts and creatives", "Posting and basic community replies", "Monthly summary"],
          notIncluded: ["Paid ads management, priced separately", "GST, charged as applicable"],
        },
      ],
      proof: [P_TRISHAAYA, P_BASIKALI],
      faqs: [
        { q: "How much does it cost?", a: "Meta Ads management starts from ₹15,000 a month, plus your ad spend. Social media and graphic design start from ₹12,000 a month. You get a written quote before you commit." },
        { q: "What ad budget do I need?", a: "It depends on your goal and market. We will recommend a test budget and clear stop rules before you spend more." },
        { q: "Do you guarantee results?", a: "No. Nobody can honestly guarantee ad results. We build tracking so you can see what works and decide with data." },
        { q: "Is the audit free?", a: "Yes. There is no charge and no obligation." },
      ],
    },
  },

  "digital-marketing": {
    path: "/digital-marketing",
    breadcrumb: "Digital marketing",
    metaTitle: "Digital Marketing: SEO, Meta Ads and Content",
    metaDescription:
      "One team for SEO, Meta Ads, content and conversion tracking. Digital marketing built around qualified enquiries, not vanity numbers. Get a free growth audit.",
    serviceName: "Digital marketing",
    config: {
      chrome: "site",
      productName: "Digital Marketing Enquiry",
      badge: "Digital marketing",
      h1: "Digital marketing connected to your enquiries and sales.",
      sub: "SEO, Meta Ads, content and tracking planned together, so every channel has a clear job and you can see the result.",
      cta: "Get Free Growth Audit",
      challengeLabel: "What do you want to grow?",
      challengePlaceholder: "e.g. More enquiries from Google and Instagram",
      waText: "Hi StitchByte, I want a free growth audit.",
      benefits: [
        "A review across your website, search and ads",
        "A clear plan of what to do first",
        "No obligation to hire us",
      ],
      problems: [
        { title: "Channels that do not connect", text: "SEO, ads and the website are handled separately, so nobody sees the full picture." },
        { title: "Posting without a plan", text: "Content that does not support a business goal uses time but brings no enquiries." },
        { title: "No view of what works", text: "Without tracking, decisions are guesses." },
      ],
      audience: [
        "Businesses that want steady enquiries, not one-off spikes",
        "Brands using several channels that want them aligned",
        "Owners who want clear reporting",
        "Businesses that want one team for site, marketing and tracking",
      ],
      coversTitle: "What we do",
      covers: [
        { title: "SEO", text: "Technical and on-page work to bring organic enquiries." },
        { title: "Meta Ads", text: "Campaigns, landing pages and tracking." },
        { title: "Social and content", text: "Content built around your offer and audience." },
        { title: "Conversion optimisation", text: "Improving the pages where enquiries happen." },
        { title: "Local presence", text: "Google My Business and local search." },
        { title: "Reporting", text: "Clear updates on leads, sources and next steps." },
      ],
      steps: [
        { title: "Audit", text: "We review your website, search and ads." },
        { title: "Plan", text: "We agree on priorities and a simple measurement plan." },
        { title: "Execute and report", text: "We run the work and report clearly." },
      ],
      proof: [P_BASIKALI, P_AARLO, P_EBO],
      faqs: [
        { q: "Is the audit free?", a: "Yes. There is no charge and no obligation." },
        { q: "Do you handle everything or only part?", a: "Either. We can run the full mix or only the channel you need." },
        quoteFaq,
      ],
    },
  },

  // ------------------------------------------------------------- Automation
  automation: {
    path: "/automation",
    breadcrumb: "Automation",
    metaTitle: "Business Automation: WhatsApp, CRM and AI Agents",
    metaDescription:
      "Automate lead capture, WhatsApp replies, CRM updates and document work so your team stops copying data by hand. Setup from ₹15,000. Get a free automation audit.",
    serviceName: "Business process and WhatsApp automation",
    config: {
      chrome: "site",
      productName: "Automation Enquiry",
      badge: "Automation",
      h1: "Stop answering the same WhatsApp messages by hand.",
      sub: "We automate lead capture, qualification, follow-up and CRM updates, so your team spends time on customers, not copy and paste.",
      cta: "Get Automation Quote",
      formNote: "Tell us what is slowing your team down and we will reply with a written quote.",
      challengeLabel: "What do you want to automate?",
      challengePlaceholder: "e.g. Reply to enquiries on WhatsApp and add them to our CRM",
      waText: "Hi StitchByte, I want to talk about automating my business.",
      benefits: [
        "Setup from ₹15,000, quoted in writing",
        "WhatsApp, CRM, documents and AI agents",
        "You own the workflows",
      ],
      problems: [
        { title: "Slow replies lose leads", text: "Enquiries go cold while your team is busy." },
        { title: "Data copied by hand", text: "Leads, orders and invoices are re-typed between tools." },
        { title: "No follow-up system", text: "Nobody is reminded to follow up, so good leads slip away." },
      ],
      audience: [
        "Businesses that get many WhatsApp or form enquiries",
        "Teams that copy data between a CRM, sheets and email",
        "Owners who want follow-ups to happen automatically",
        "Companies with repetitive document or invoice work",
      ],
      coversTitle: "What we automate",
      covers: AUTOMATION_ITEMS.map((i) => ({ title: i.title, text: i.shortDescription, href: `/automation/${i.slug}` })),
      pricing: {
        name: PRICES.automation.label,
        price: PRICES.automation.price,
        priceNote: "One-time setup for a standard workflow. Larger, multi-system builds are scoped and quoted in writing.",
        included: ["Workflow design with you", "Build and testing", "Hand-over and walkthrough", "Source and workflow ownership"],
        notIncluded: ["WhatsApp Business API, CRM or AI usage fees charged by those providers", "Ongoing support plans", "GST, charged as applicable"],
      },
      steps: [
        { title: "Map the process (2-3 days)", text: "We walk through how work flows today and pick what to automate first." },
        { title: "Build and test (about 1-3 weeks)", text: "We build the workflow, connect your tools and test with real cases." },
        { title: "Launch and tune (first 2 weeks)", text: "We go live, watch it work and fix edge cases." },
      ],
      faqs: [
        { q: "How much does automation cost?", a: "Setup starts from ₹15,000 for a standard workflow. Bigger builds that connect several systems are quoted in writing after we map the process." },
        { q: "Do I pay for WhatsApp or AI separately?", a: "Usage fees charged by providers such as WhatsApp Business or AI models are paid to them directly. We tell you the expected cost before you start." },
        { q: "Do you do this for my CRM?", a: "Most common CRMs can be connected. Tell us which one you use and we will confirm." },
        quoteFaq,
      ],
    },
  },

  // ------------------------------------------------ Graphic Design and UI/UX
  "ui-ux": {
    path: "/ui-ux",
    breadcrumb: "Graphic Design and UI/UX",
    metaTitle: "Graphic Design and UI/UX Services",
    metaDescription:
      "Brand visuals, social media creatives and UI/UX design for websites and apps from one team. Graphic design and social from ₹12,000 a month. Get a written quote.",
    serviceName: "Graphic design and UI/UX design",
    config: {
      chrome: "site",
      productName: "Design Enquiry",
      badge: "Graphic Design and UI/UX",
      h1: "Design that makes your brand look credible and your product easy to use.",
      sub: "Brand visuals and social creatives for marketing, and UI/UX design for websites and apps, from one team.",
      cta: "Get Design Quote",
      formNote: "Tell us what you need designed and we will reply with a written quote.",
      challengeLabel: "What do you need designed?",
      challengePlaceholder: "e.g. Social media posts every month, or a new app design",
      waText: "Hi StitchByte, I want a quote for design.",
      benefits: [
        "Monthly design from ₹12,000",
        "Graphic design and UI/UX under one roof",
        "Editable source files are yours",
      ],
      problems: [
        { title: "Inconsistent brand look", text: "Posts, ads and the website look like they come from different businesses." },
        { title: "Confusing screens", text: "Visitors and users cannot find the next step." },
        { title: "No time for design", text: "Creatives are always late for campaigns." },
      ],
      audience: [
        "Businesses that need regular social media creatives",
        "Brands launching or refreshing their identity",
        "Teams planning a website or app who need UI/UX first",
        "Advertisers who need fresh ad creatives",
      ],
      coversTitle: "What we design",
      covers: [
        { title: "Social media creatives", text: "Posts, carousels, reels covers and stories on a regular calendar." },
        { title: "Ad creatives", text: "Static and video-ready creatives for Meta Ads." },
        { title: "Brand visuals", text: "Logo usage, colours, type and templates your team can reuse." },
        { title: "UI/UX design", text: "User flows, wireframes and screens for websites and apps." },
        { title: "Design systems", text: "Reusable components so your product stays consistent as it grows." },
        { title: "Handover", text: "Editable source files and a walkthrough." },
      ],
      pricing: {
        name: PRICES.socialDesign.label,
        price: PRICES.socialDesign.price,
        priceNote: `${PRICES.socialDesign.unit}. UI/UX projects are scoped and quoted in writing.`,
        included: ["A set number of designed creatives each month", "Revisions on each creative", "Editable source files", "Monthly summary"],
        notIncluded: ["Paid ads management, priced separately", "Stock photo or font licence costs", "GST, charged as applicable"],
      },
      steps: [
        { title: "Brief (1-2 days)", text: "We learn your brand, audience and what you need each month." },
        { title: "Design (first creatives in about 3-5 days)", text: "We share drafts, you give feedback, we revise." },
        { title: "Deliver and repeat", text: "Final files are delivered. Monthly work follows a calendar; UI/UX projects follow agreed milestones." },
      ],
      proof: [
        { title: "Creative gallery", text: "Graphics and media we have designed across industries.", href: "/ui-ux/gallery" },
        P_TRISHAAYA,
      ],
      faqs: [
        { q: "How much does design cost?", a: "Social media and graphic design start from ₹12,000 a month. UI/UX projects are quoted in writing after we understand the scope." },
        { q: "Do I get the source files?", a: "Yes. You receive the editable files for what we design for you." },
        { q: "Can you design and also run my ads?", a: "Yes. Design pairs with our Meta Ads and social media service." },
        quoteFaq,
      ],
    },
  },

};

// Alwar website page: same offer and prices as /website-development, with local copy.
const web = LANDING_PAGES["website-development"];
LANDING_PAGES["website-development-company-in-alwar"] = {
  ...web,
  path: "/website-development-company-in-alwar",
  breadcrumb: "Website development in Alwar",
  metaTitle: "Website Development Company in Alwar",
  metaDescription:
    "Alwar-based team building business websites for local and growing businesses. Basic sites from ₹25,000; Business Launch System from ₹39,999. Meet in person.",
  serviceName: "Website development in Alwar",
  config: {
    ...web.config,
    productName: "Website Development Enquiry (Alwar)",
    badge: "Website development in Alwar",
    h1: "A website for your Alwar business that brings in enquiries.",
    sub: "We are an Alwar-based team. We build business websites for local and growing businesses, and can meet you in person if you prefer.",
    waText: "Hi StitchByte, I am in Alwar and want a quote for a website.",
  },
};

// Alwar and Bhiwadi pages for the other two services, same offers and prices as the main service pages.
const metaAds = LANDING_PAGES["meta-ads"];
LANDING_PAGES["meta-ads-agency-in-alwar"] = {
  ...metaAds,
  path: "/meta-ads-agency-in-alwar",
  breadcrumb: "Meta Ads agency in Alwar",
  metaTitle: "Meta Ads Agency in Alwar for Local Businesses",
  metaDescription:
    "Alwar-based Meta Ads and social media team. Facebook and Instagram ads with tracking and follow-up, from ₹15,000 a month plus ad spend. Free audit first.",
  serviceName: "Meta Ads and social media in Alwar",
  config: {
    ...metaAds.config,
    productName: "Meta Ads Enquiry (Alwar)",
    badge: "Meta Ads in Alwar",
    h1: "Meta Ads for Alwar businesses, built around leads, not clicks.",
    sub: "We are an Alwar-based team running Facebook and Instagram ads and social media for local and growing businesses, with tracking so you can see which ads bring real enquiries.",
    waText: "Hi StitchByte, I am in Alwar and want a free Meta Ads audit.",
  },
};

const digital = LANDING_PAGES["digital-marketing"];
LANDING_PAGES["digital-marketing-agency-in-alwar-bhiwadi"] = {
  ...digital,
  path: "/digital-marketing-agency-in-alwar-bhiwadi",
  breadcrumb: "Digital marketing in Alwar and Bhiwadi",
  metaTitle: "Digital Marketing Agency in Alwar and Bhiwadi",
  metaDescription:
    "Alwar-based digital marketing for businesses in Alwar and Bhiwadi: websites, Meta Ads, SEO and WhatsApp follow-up that bring in enquiries. Get a free audit.",
  serviceName: "Digital marketing in Alwar and Bhiwadi",
  config: {
    ...digital.config,
    productName: "Digital Marketing Enquiry (Alwar and Bhiwadi)",
    badge: "Digital marketing in Alwar and Bhiwadi",
    h1: "Digital marketing for Alwar and Bhiwadi businesses that brings in enquiries.",
    sub: "One Alwar-based team for your website, ads, SEO and follow-up, so local businesses in Alwar and Bhiwadi get more customers from the internet.",
    waText: "Hi StitchByte, I run a business in Alwar or Bhiwadi and want help with digital marketing.",
  },
};
