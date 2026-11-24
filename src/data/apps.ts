export type ShopifyApp = {
  slug: string;
  name: string;
  category: string;
  bestFor: string;
  pricing: string;
  priceDetail: string;
  rating: string;
  shopifyDepth: 'Native' | 'Deep' | 'Basic' | 'Integration' | 'Unverified';
  automationDepth: 'Advanced' | 'Solid' | 'Basic' | 'Minimal' | 'Unverified';
  tagline: string;
  strengths: string[];
  limits: string[];
  features: string[];
  channels: string[];
  shopifyFit: string;
};

export const APPS: ShopifyApp[] = [
  {
    "slug": "sequenzy",
    "name": "Sequenzy",
    "category": "Lifecycle email & automation",
    "bestFor": "Evaluation brief: Shopify teams wanting agent-first lifecycle strategy without enterprise bloat",
    "pricing": "Current quote required",
    "priceDetail": "Compare total cost at your contact and message volumes",
    "rating": "Not independently rated",
    "shopifyDepth": "Unverified",
    "automationDepth": "Unverified",
    "tagline": "Assess Sequenzy against the workflow requirements below; inclusion is not an endorsement.",
    "strengths": [
      "Use a controlled integration test before considering Shopify lifecycle ownership."
    ],
    "limits": [
      "No independent workflow test or comparative score is established here.",
      "Confirm current availability, eligible markets, plan limits and integration ownership before selection.",
      "Test permission changes, delayed events and purchase exits before enabling promotional sends."
    ],
    "features": [
      "Demonstrate Shopify event ingestion and recoverable links; native support is not established here.",
      "Demonstrate idempotent purchase exits and queued-message cancellation.",
      "Verify transactional and promotional stream configuration and current billing terms."
    ],
    "channels": [
      "email",
      "marketing"
    ],
    "shopifyFit": "For Sequenzy, request a demonstration using a permitted test profile, a real product variant and a completed test order. Record event latency, field mapping, queue cancellation and total operating cost. Reject a proposed workflow if its required event or suppression cannot be demonstrated; a feature name alone does not establish Shopify support."
  },
  {
    "slug": "klaviyo",
    "name": "Klaviyo",
    "category": "Email & SMS automation",
    "bestFor": "Evaluation brief: Stores needing deep ecommerce segmentation and proven Shopify-native flows",
    "pricing": "Current quote required",
    "priceDetail": "Compare total cost at your contact and message volumes",
    "rating": "Not independently rated",
    "shopifyDepth": "Unverified",
    "automationDepth": "Unverified",
    "tagline": "Assess Klaviyo against the workflow requirements below; inclusion is not an endorsement.",
    "strengths": [
      "Acceptance check, not a verified capability: demonstrate real-time shopify sync with your store data.",
      "Acceptance check, not a verified capability: demonstrate predictive clv with your store data.",
      "Acceptance check, not a verified capability: demonstrate flow a/b testing with your store data.",
      "Acceptance check, not a verified capability: demonstrate dynamic product blocks with your store data."
    ],
    "limits": [
      "No independent workflow test or comparative score is established here.",
      "Confirm current availability, eligible markets, plan limits and integration ownership before selection.",
      "Test permission changes, delayed events and purchase exits before enabling promotional sends."
    ],
    "features": [
      "Verify availability and plan scope: Real-time Shopify sync",
      "Verify availability and plan scope: Predictive CLV",
      "Verify availability and plan scope: Flow A/B testing",
      "Verify availability and plan scope: Dynamic product blocks",
      "Verify availability and plan scope: RFM segmentation",
      "Verify availability and plan scope: SMS + email journeys",
      "Verify availability and plan scope: Benchmark reporting",
      "Verify availability and plan scope: Reviews integration"
    ],
    "channels": [
      "email",
      "sms",
      "marketing"
    ],
    "shopifyFit": "For Klaviyo, request a demonstration using a permitted test profile, a real product variant and a completed test order. Record event latency, field mapping, queue cancellation and total operating cost. Reject a proposed workflow if its required event or suppression cannot be demonstrated; a feature name alone does not establish Shopify support."
  },
  {
    "slug": "omnisend",
    "name": "Omnisend",
    "category": "Email, SMS & push",
    "bestFor": "Evaluation brief: SMB Shopify stores wanting multichannel automation without enterprise complexity",
    "pricing": "Current quote required",
    "priceDetail": "Compare total cost at your contact and message volumes",
    "rating": "Not independently rated",
    "shopifyDepth": "Unverified",
    "automationDepth": "Unverified",
    "tagline": "Assess Omnisend against the workflow requirements below; inclusion is not an endorsement.",
    "strengths": [
      "Acceptance check, not a verified capability: demonstrate prebuilt automations with your store data.",
      "Acceptance check, not a verified capability: demonstrate product picker blocks with your store data.",
      "Acceptance check, not a verified capability: demonstrate sms workflows with your store data.",
      "Acceptance check, not a verified capability: demonstrate push notifications with your store data."
    ],
    "limits": [
      "No independent workflow test or comparative score is established here.",
      "Confirm current availability, eligible markets, plan limits and integration ownership before selection.",
      "Test permission changes, delayed events and purchase exits before enabling promotional sends."
    ],
    "features": [
      "Verify availability and plan scope: Prebuilt automations",
      "Verify availability and plan scope: Product picker blocks",
      "Verify availability and plan scope: SMS workflows",
      "Verify availability and plan scope: Push notifications",
      "Verify availability and plan scope: Audience sync",
      "Verify availability and plan scope: Gamified signup forms",
      "Verify availability and plan scope: Campaign presets",
      "Verify availability and plan scope: Revenue per message"
    ],
    "channels": [
      "email",
      "sms",
      "marketing"
    ],
    "shopifyFit": "For Omnisend, request a demonstration using a permitted test profile, a real product variant and a completed test order. Record event latency, field mapping, queue cancellation and total operating cost. Reject a proposed workflow if its required event or suppression cannot be demonstrated; a feature name alone does not establish Shopify support."
  },
  {
    "slug": "shopify-email",
    "name": "Shopify Messaging (formerly Shopify Email)",
    "category": "Shopify messaging and automations",
    "bestFor": "Evaluation brief: Shops wanting low-friction email inside Shopify Admin",
    "pricing": "Current quote required",
    "priceDetail": "Compare total cost at your contact and message volumes",
    "rating": "Not independently rated",
    "shopifyDepth": "Unverified",
    "automationDepth": "Unverified",
    "tagline": "Assess Shopify Email against the workflow requirements below; inclusion is not an endorsement.",
    "strengths": [
      "Start with the existing Shopify setup and demonstrate the required workflow before adding a sender."
    ],
    "limits": [
      "No independent workflow test or comparative score is established here.",
      "Confirm current availability, eligible markets, plan limits and integration ownership before selection.",
      "Test permission changes, delayed events and purchase exits before enabling promotional sends."
    ],
    "features": [
      "Shopify documents abandoned checkout automation in Shopify Messaging; verify eligibility and configuration in your store.",
      "Test checkout entry, customer permission, purchase exit and recoverable checkout links."
    ],
    "channels": [
      "email",
      "marketing"
    ],
    "shopifyFit": "Shopify documents abandoned checkout automation in Shopify Messaging. Do not exclude it as campaign-only; verify trigger, recipient eligibility and checkout content in your store. Source: https://help.shopify.com/en/manual/promoting-marketing/create-marketing/migrate-abandoned-checkout"
  },
  {
    "slug": "yotpo-email-sms",
    "name": "Yotpo Email & SMS",
    "category": "Legacy product — decommissioned",
    "bestFor": "Existing users researching migration history; not a new sender shortlist",
    "pricing": "Current quote required",
    "priceDetail": "Compare total cost at your contact and message volumes",
    "rating": "Not independently rated",
    "shopifyDepth": "Unverified",
    "automationDepth": "Unverified",
    "tagline": "Yotpo Email & SMS has been decommissioned; this legacy URL is retained for migration context.",
    "strengths": [
      "Inventory historical automations and export permission and suppression records before migration."
    ],
    "limits": [
      "No independent workflow test or comparative score is established here.",
      "Confirm current availability, eligible markets, plan limits and integration ownership before selection.",
      "Test permission changes, delayed events and purchase exits before enabling promotional sends."
    ],
    "features": [
      "Migration requirement: reconcile active queues, stored templates and customer event history."
    ],
    "channels": [],
    "shopifyFit": "Yotpo confirms its Email & SMS product is decommissioned. SMSBump is retained as a legacy catalog identifier, not a separate current sender. Reviews and loyalty are separate products: verify any proposed integration independently. Source: https://email-and-sms.yotpo.com/"
  },
  {
    "slug": "privy",
    "name": "Privy",
    "category": "Popups, email & SMS",
    "bestFor": "Evaluation brief: Smaller stores needing list capture and basic campaigns fast",
    "pricing": "Current quote required",
    "priceDetail": "Compare total cost at your contact and message volumes",
    "rating": "Not independently rated",
    "shopifyDepth": "Unverified",
    "automationDepth": "Unverified",
    "tagline": "Assess Privy against the workflow requirements below; inclusion is not an endorsement.",
    "strengths": [
      "Acceptance check, not a verified capability: demonstrate exit-intent popups with your store data.",
      "Acceptance check, not a verified capability: demonstrate spin wheels with your store data.",
      "Acceptance check, not a verified capability: demonstrate cart saver bars with your store data.",
      "Acceptance check, not a verified capability: demonstrate basic automations with your store data."
    ],
    "limits": [
      "No independent workflow test or comparative score is established here.",
      "Confirm current availability, eligible markets, plan limits and integration ownership before selection.",
      "Test permission changes, delayed events and purchase exits before enabling promotional sends."
    ],
    "features": [
      "Verify availability and plan scope: Exit-intent popups",
      "Verify availability and plan scope: Spin wheels",
      "Verify availability and plan scope: Cart saver bars",
      "Verify availability and plan scope: Basic automations",
      "Verify availability and plan scope: SMS opt-in",
      "Verify availability and plan scope: Coupon delivery",
      "Verify availability and plan scope: A/B popup tests"
    ],
    "channels": [
      "email",
      "sms",
      "marketing"
    ],
    "shopifyFit": "For Privy, request a demonstration using a permitted test profile, a real product variant and a completed test order. Record event latency, field mapping, queue cancellation and total operating cost. Reject a proposed workflow if its required event or suppression cannot be demonstrated; a feature name alone does not establish Shopify support."
  },
  {
    "slug": "drip",
    "name": "Drip",
    "category": "Ecommerce automation",
    "bestFor": "Evaluation brief: Teams wanting visual workflows and behavior-based segmentation",
    "pricing": "Current quote required",
    "priceDetail": "Compare total cost at your contact and message volumes",
    "rating": "Not independently rated",
    "shopifyDepth": "Unverified",
    "automationDepth": "Unverified",
    "tagline": "Assess Drip against the workflow requirements below; inclusion is not an endorsement.",
    "strengths": [
      "Acceptance check, not a verified capability: demonstrate visual automation builder with your store data.",
      "Acceptance check, not a verified capability: demonstrate tag and event triggers with your store data.",
      "Acceptance check, not a verified capability: demonstrate revenue dashboards with your store data.",
      "Acceptance check, not a verified capability: demonstrate a/b workflow splits with your store data."
    ],
    "limits": [
      "No independent workflow test or comparative score is established here.",
      "Confirm current availability, eligible markets, plan limits and integration ownership before selection.",
      "Test permission changes, delayed events and purchase exits before enabling promotional sends."
    ],
    "features": [
      "Verify availability and plan scope: Visual automation builder",
      "Verify availability and plan scope: Tag and event triggers",
      "Verify availability and plan scope: Revenue dashboards",
      "Verify availability and plan scope: A/B workflow splits",
      "Verify availability and plan scope: Custom fields",
      "Verify availability and plan scope: Shopify product triggers",
      "Verify availability and plan scope: Lead scoring"
    ],
    "channels": [
      "email",
      "sms",
      "marketing"
    ],
    "shopifyFit": "For Drip, request a demonstration using a permitted test profile, a real product variant and a completed test order. Record event latency, field mapping, queue cancellation and total operating cost. Reject a proposed workflow if its required event or suppression cannot be demonstrated; a feature name alone does not establish Shopify support."
  },
  {
    "slug": "postscript",
    "name": "Postscript",
    "category": "SMS marketing",
    "bestFor": "Evaluation brief: Brands treating SMS as a revenue channel with compliance guardrails",
    "pricing": "Current quote required",
    "priceDetail": "Compare total cost at your contact and message volumes",
    "rating": "Not independently rated",
    "shopifyDepth": "Unverified",
    "automationDepth": "Unverified",
    "tagline": "Assess Postscript against the workflow requirements below; inclusion is not an endorsement.",
    "strengths": [
      "Acceptance check, not a verified capability: demonstrate tcpa compliance tools with your store data.",
      "Acceptance check, not a verified capability: demonstrate keyword opt-in with your store data.",
      "Acceptance check, not a verified capability: demonstrate cart abandonment sms with your store data.",
      "Acceptance check, not a verified capability: demonstrate segmented broadcasts with your store data."
    ],
    "limits": [
      "No independent workflow test or comparative score is established here.",
      "Confirm current availability, eligible markets, plan limits and integration ownership before selection.",
      "Test permission changes, delayed events and purchase exits before enabling promotional sends."
    ],
    "features": [
      "Verify availability and plan scope: TCPA compliance tools",
      "Verify availability and plan scope: Keyword opt-in",
      "Verify availability and plan scope: Cart abandonment SMS",
      "Verify availability and plan scope: Segmented broadcasts",
      "Verify availability and plan scope: Reply handling",
      "Verify availability and plan scope: Revenue tracking",
      "Verify availability and plan scope: Shopify event triggers"
    ],
    "channels": [
      "sms",
      "marketing"
    ],
    "shopifyFit": "For Postscript, request a demonstration using a permitted test profile, a real product variant and a completed test order. Record event latency, field mapping, queue cancellation and total operating cost. Reject a proposed workflow if its required event or suppression cannot be demonstrated; a feature name alone does not establish Shopify support."
  },
  {
    "slug": "attentive",
    "name": "Attentive",
    "category": "SMS & email marketing",
    "bestFor": "Evaluation brief: Larger DTC brands with high SMS volume",
    "pricing": "Current quote required",
    "priceDetail": "Compare total cost at your contact and message volumes",
    "rating": "Not independently rated",
    "shopifyDepth": "Unverified",
    "automationDepth": "Unverified",
    "tagline": "Assess Attentive against the workflow requirements below; inclusion is not an endorsement.",
    "strengths": [
      "Acceptance check, not a verified capability: demonstrate two-tap mobile opt-in with your store data.",
      "Acceptance check, not a verified capability: demonstrate journey orchestration with your store data.",
      "Acceptance check, not a verified capability: demonstrate ai send-time optimization with your store data.",
      "Acceptance check, not a verified capability: demonstrate concierge onboarding with your store data."
    ],
    "limits": [
      "No independent workflow test or comparative score is established here.",
      "Confirm current availability, eligible markets, plan limits and integration ownership before selection.",
      "Test permission changes, delayed events and purchase exits before enabling promotional sends."
    ],
    "features": [
      "Verify availability and plan scope: Two-tap mobile opt-in",
      "Verify availability and plan scope: Journey orchestration",
      "Verify availability and plan scope: AI send-time optimization",
      "Verify availability and plan scope: Concierge onboarding",
      "Verify availability and plan scope: Creative services",
      "Verify availability and plan scope: Cross-channel journeys"
    ],
    "channels": [
      "sms",
      "email",
      "marketing"
    ],
    "shopifyFit": "For Attentive, request a demonstration using a permitted test profile, a real product variant and a completed test order. Record event latency, field mapping, queue cancellation and total operating cost. Reject a proposed workflow if its required event or suppression cannot be demonstrated; a feature name alone does not establish Shopify support."
  },
  {
    "slug": "mailchimp",
    "name": "Mailchimp",
    "category": "General email marketing",
    "bestFor": "Evaluation brief: Teams already on Mailchimp needing Shopify-connected campaigns",
    "pricing": "Current quote required",
    "priceDetail": "Compare total cost at your contact and message volumes",
    "rating": "Not independently rated",
    "shopifyDepth": "Unverified",
    "automationDepth": "Unverified",
    "tagline": "Assess Mailchimp against the workflow requirements below; inclusion is not an endorsement.",
    "strengths": [
      "Acceptance check, not a verified capability: demonstrate drag-drop editor with your store data.",
      "Acceptance check, not a verified capability: demonstrate basic automations with your store data.",
      "Acceptance check, not a verified capability: demonstrate shopify product sync with your store data.",
      "Acceptance check, not a verified capability: demonstrate audience dashboard with your store data."
    ],
    "limits": [
      "No independent workflow test or comparative score is established here.",
      "Confirm current availability, eligible markets, plan limits and integration ownership before selection.",
      "Test permission changes, delayed events and purchase exits before enabling promotional sends."
    ],
    "features": [
      "Verify availability and plan scope: Drag-drop editor",
      "Verify availability and plan scope: Basic automations",
      "Verify availability and plan scope: Shopify product sync",
      "Verify availability and plan scope: Audience dashboard",
      "Verify availability and plan scope: Social posting",
      "Verify availability and plan scope: Landing pages",
      "Verify availability and plan scope: Surveys"
    ],
    "channels": [
      "email",
      "marketing"
    ],
    "shopifyFit": "For Mailchimp, request a demonstration using a permitted test profile, a real product variant and a completed test order. Record event latency, field mapping, queue cancellation and total operating cost. Reject a proposed workflow if its required event or suppression cannot be demonstrated; a feature name alone does not establish Shopify support."
  },
  {
    "slug": "activecampaign",
    "name": "ActiveCampaign",
    "category": "Marketing automation & CRM",
    "bestFor": "Evaluation brief: Stores combining ecommerce with sales follow-up or B2B workflows",
    "pricing": "Current quote required",
    "priceDetail": "Compare total cost at your contact and message volumes",
    "rating": "Not independently rated",
    "shopifyDepth": "Unverified",
    "automationDepth": "Unverified",
    "tagline": "Assess ActiveCampaign against the workflow requirements below; inclusion is not an endorsement.",
    "strengths": [
      "Acceptance check, not a verified capability: demonstrate crm pipelines with your store data.",
      "Acceptance check, not a verified capability: demonstrate conditional automations with your store data.",
      "Acceptance check, not a verified capability: demonstrate lead scoring with your store data.",
      "Acceptance check, not a verified capability: demonstrate site tracking with your store data."
    ],
    "limits": [
      "No independent workflow test or comparative score is established here.",
      "Confirm current availability, eligible markets, plan limits and integration ownership before selection.",
      "Test permission changes, delayed events and purchase exits before enabling promotional sends."
    ],
    "features": [
      "Verify availability and plan scope: CRM pipelines",
      "Verify availability and plan scope: Conditional automations",
      "Verify availability and plan scope: Lead scoring",
      "Verify availability and plan scope: Site tracking",
      "Verify availability and plan scope: Split testing",
      "Verify availability and plan scope: Shopify deep data sync",
      "Verify availability and plan scope: Sales automations"
    ],
    "channels": [
      "email",
      "marketing"
    ],
    "shopifyFit": "For ActiveCampaign, request a demonstration using a permitted test profile, a real product variant and a completed test order. Record event latency, field mapping, queue cancellation and total operating cost. Reject a proposed workflow if its required event or suppression cannot be demonstrated; a feature name alone does not establish Shopify support."
  },
  {
    "slug": "brevo",
    "name": "Brevo",
    "category": "Email, SMS & transactional",
    "bestFor": "Evaluation brief: Budget-conscious stores needing practical campaigns",
    "pricing": "Current quote required",
    "priceDetail": "Compare total cost at your contact and message volumes",
    "rating": "Not independently rated",
    "shopifyDepth": "Unverified",
    "automationDepth": "Unverified",
    "tagline": "Assess Brevo against the workflow requirements below; inclusion is not an endorsement.",
    "strengths": [
      "Acceptance check, not a verified capability: demonstrate marketing automation with your store data.",
      "Acceptance check, not a verified capability: demonstrate transactional email with your store data.",
      "Acceptance check, not a verified capability: demonstrate sms campaigns with your store data.",
      "Acceptance check, not a verified capability: demonstrate contact scoring with your store data."
    ],
    "limits": [
      "No independent workflow test or comparative score is established here.",
      "Confirm current availability, eligible markets, plan limits and integration ownership before selection.",
      "Test permission changes, delayed events and purchase exits before enabling promotional sends."
    ],
    "features": [
      "Verify availability and plan scope: Marketing automation",
      "Verify availability and plan scope: Transactional email",
      "Verify availability and plan scope: SMS campaigns",
      "Verify availability and plan scope: Contact scoring",
      "Verify availability and plan scope: Landing pages",
      "Verify availability and plan scope: Shopify integration",
      "Verify availability and plan scope: WhatsApp (select markets)"
    ],
    "channels": [
      "email",
      "sms",
      "marketing"
    ],
    "shopifyFit": "For Brevo, request a demonstration using a permitted test profile, a real product variant and a completed test order. Record event latency, field mapping, queue cancellation and total operating cost. Reject a proposed workflow if its required event or suppression cannot be demonstrated; a feature name alone does not establish Shopify support."
  },
  {
    "slug": "sendlane",
    "name": "Sendlane",
    "category": "Email & SMS for ecommerce",
    "bestFor": "Evaluation brief: DTC brands wanting guided retention automation",
    "pricing": "Current quote required",
    "priceDetail": "Compare total cost at your contact and message volumes",
    "rating": "Not independently rated",
    "shopifyDepth": "Unverified",
    "automationDepth": "Unverified",
    "tagline": "Assess Sendlane against the workflow requirements below; inclusion is not an endorsement.",
    "strengths": [
      "Acceptance check, not a verified capability: demonstrate multi-channel journeys with your store data.",
      "Acceptance check, not a verified capability: demonstrate custom audiences with your store data.",
      "Acceptance check, not a verified capability: demonstrate revenue attribution with your store data.",
      "Acceptance check, not a verified capability: demonstrate sms automations with your store data."
    ],
    "limits": [
      "No independent workflow test or comparative score is established here.",
      "Confirm current availability, eligible markets, plan limits and integration ownership before selection.",
      "Test permission changes, delayed events and purchase exits before enabling promotional sends."
    ],
    "features": [
      "Verify availability and plan scope: Multi-channel journeys",
      "Verify availability and plan scope: Custom audiences",
      "Verify availability and plan scope: Revenue attribution",
      "Verify availability and plan scope: SMS automations",
      "Verify availability and plan scope: Onboarding support",
      "Verify availability and plan scope: Deliverability tools",
      "Verify availability and plan scope: A/B testing"
    ],
    "channels": [
      "email",
      "sms",
      "marketing"
    ],
    "shopifyFit": "For Sendlane, request a demonstration using a permitted test profile, a real product variant and a completed test order. Record event latency, field mapping, queue cancellation and total operating cost. Reject a proposed workflow if its required event or suppression cannot be demonstrated; a feature name alone does not establish Shopify support."
  },
  {
    "slug": "aftership-email",
    "name": "AfterShip Email",
    "category": "Email & SMS marketing",
    "bestFor": "Evaluation brief: Merchants already using AfterShip for tracking workflows",
    "pricing": "Current quote required",
    "priceDetail": "Compare total cost at your contact and message volumes",
    "rating": "Not independently rated",
    "shopifyDepth": "Unverified",
    "automationDepth": "Unverified",
    "tagline": "Assess AfterShip Email against the workflow requirements below; inclusion is not an endorsement.",
    "strengths": [
      "Acceptance check, not a verified capability: demonstrate shipping-triggered emails with your store data.",
      "Acceptance check, not a verified capability: demonstrate delivery notifications with your store data.",
      "Acceptance check, not a verified capability: demonstrate review requests post-delivery with your store data.",
      "Acceptance check, not a verified capability: demonstrate sms updates with your store data."
    ],
    "limits": [
      "No independent workflow test or comparative score is established here.",
      "Confirm current availability, eligible markets, plan limits and integration ownership before selection.",
      "Test permission changes, delayed events and purchase exits before enabling promotional sends."
    ],
    "features": [
      "Verify the current AfterShip marketing product separately from shipment notifications.",
      "Demonstrate consented marketing events and distinguish them from service updates."
    ],
    "channels": [
      "email",
      "sms",
      "marketing"
    ],
    "shopifyFit": "For AfterShip Email, request a demonstration using a permitted test profile, a real product variant and a completed test order. Record event latency, field mapping, queue cancellation and total operating cost. Reject a proposed workflow if its required event or suppression cannot be demonstrated; a feature name alone does not establish Shopify support."
  },
  {
    "slug": "recart",
    "name": "Recart",
    "category": "SMS recovery evaluation",
    "bestFor": "Evaluation brief: Stores focused on cart recovery via mobile channels",
    "pricing": "Current quote required",
    "priceDetail": "Compare total cost at your contact and message volumes",
    "rating": "Not independently rated",
    "shopifyDepth": "Unverified",
    "automationDepth": "Unverified",
    "tagline": "Assess Recart against the workflow requirements below; inclusion is not an endorsement.",
    "strengths": [
      "Acceptance check, not a verified capability: demonstrate abandoned cart sms with your store data.",
      "Acceptance check, not a verified capability: demonstrate messenger recovery with your store data.",
      "Acceptance check, not a verified capability: demonstrate browse abandonment with your store data.",
      "Acceptance check, not a verified capability: demonstrate discount automation with your store data."
    ],
    "limits": [
      "No independent workflow test or comparative score is established here.",
      "Confirm current availability, eligible markets, plan limits and integration ownership before selection.",
      "Test permission changes, delayed events and purchase exits before enabling promotional sends."
    ],
    "features": [
      "Verify availability and plan scope: Abandoned cart SMS",
      "Verify availability and plan scope: Browse abandonment",
      "Verify availability and plan scope: Discount automation",
      "Verify availability and plan scope: Subscriber growth tools",
      "Verify availability and plan scope: Revenue reporting"
    ],
    "channels": [
      "sms",
      "marketing"
    ],
    "shopifyFit": "For Recart, request a demonstration using a permitted test profile, a real product variant and a completed test order. Record event latency, field mapping, queue cancellation and total operating cost. Reject a proposed workflow if its required event or suppression cannot be demonstrated; a feature name alone does not establish Shopify support."
  },
  {
    "slug": "justuno",
    "name": "Justuno",
    "category": "Conversion & list capture",
    "bestFor": "Evaluation brief: Stores needing advanced popups, quizzes, and onsite capture",
    "pricing": "Current quote required",
    "priceDetail": "Compare total cost at your contact and message volumes",
    "rating": "Not independently rated",
    "shopifyDepth": "Unverified",
    "automationDepth": "Unverified",
    "tagline": "Assess Justuno against the workflow requirements below; inclusion is not an endorsement.",
    "strengths": [
      "Acceptance check, not a verified capability: demonstrate smart popups with your store data.",
      "Acceptance check, not a verified capability: demonstrate product quizzes with your store data.",
      "Acceptance check, not a verified capability: demonstrate gamification with your store data.",
      "Acceptance check, not a verified capability: demonstrate ai recommendations with your store data."
    ],
    "limits": [
      "No independent workflow test or comparative score is established here.",
      "Confirm current availability, eligible markets, plan limits and integration ownership before selection.",
      "Test permission changes, delayed events and purchase exits before enabling promotional sends."
    ],
    "features": [
      "Verify availability and plan scope: Smart popups",
      "Verify availability and plan scope: Product quizzes",
      "Verify availability and plan scope: Gamification",
      "Verify availability and plan scope: AI recommendations",
      "Verify availability and plan scope: A/B testing",
      "Verify availability and plan scope: Segmentation by behavior",
      "Verify availability and plan scope: Shopify sync"
    ],
    "channels": [
      "marketing"
    ],
    "shopifyFit": "For Justuno, request a demonstration using a permitted test profile, a real product variant and a completed test order. Record event latency, field mapping, queue cancellation and total operating cost. Reject a proposed workflow if its required event or suppression cannot be demonstrated; a feature name alone does not establish Shopify support."
  },
  {
    "slug": "rejoiner",
    "name": "Rejoiner",
    "category": "Managed email & SMS lifecycle",
    "bestFor": "Evaluation brief: Brands wanting strategic help, not just software",
    "pricing": "Current quote required",
    "priceDetail": "Compare total cost at your contact and message volumes",
    "rating": "Not independently rated",
    "shopifyDepth": "Unverified",
    "automationDepth": "Unverified",
    "tagline": "Assess Rejoiner against the workflow requirements below; inclusion is not an endorsement.",
    "strengths": [
      "Acceptance check, not a verified capability: demonstrate managed automations with your store data.",
      "Acceptance check, not a verified capability: demonstrate creative services with your store data.",
      "Acceptance check, not a verified capability: demonstrate strategy consulting with your store data.",
      "Acceptance check, not a verified capability: demonstrate cart recovery specialization with your store data."
    ],
    "limits": [
      "No independent workflow test or comparative score is established here.",
      "Confirm current availability, eligible markets, plan limits and integration ownership before selection.",
      "Test permission changes, delayed events and purchase exits before enabling promotional sends."
    ],
    "features": [
      "Verify availability and plan scope: Managed automations",
      "Verify availability and plan scope: Creative services",
      "Verify availability and plan scope: Strategy consulting",
      "Verify availability and plan scope: Cart recovery specialization",
      "Verify availability and plan scope: Revenue reporting",
      "Verify availability and plan scope: A/B testing support"
    ],
    "channels": [
      "email",
      "sms",
      "marketing"
    ],
    "shopifyFit": "For Rejoiner, request a demonstration using a permitted test profile, a real product variant and a completed test order. Record event latency, field mapping, queue cancellation and total operating cost. Reject a proposed workflow if its required event or suppression cannot be demonstrated; a feature name alone does not establish Shopify support."
  },
  {
    "slug": "marsello",
    "name": "Marsello",
    "category": "Email, SMS & loyalty",
    "bestFor": "Evaluation brief: Retailers combining Shopify ecommerce with loyalty and POS",
    "pricing": "Current quote required",
    "priceDetail": "Compare total cost at your contact and message volumes",
    "rating": "Not independently rated",
    "shopifyDepth": "Unverified",
    "automationDepth": "Unverified",
    "tagline": "Assess Marsello against the workflow requirements below; inclusion is not an endorsement.",
    "strengths": [
      "Acceptance check, not a verified capability: demonstrate loyalty program with your store data.",
      "Acceptance check, not a verified capability: demonstrate email campaigns with your store data.",
      "Acceptance check, not a verified capability: demonstrate sms marketing with your store data.",
      "Acceptance check, not a verified capability: demonstrate pos sync with your store data."
    ],
    "limits": [
      "No independent workflow test or comparative score is established here.",
      "Confirm current availability, eligible markets, plan limits and integration ownership before selection.",
      "Test permission changes, delayed events and purchase exits before enabling promotional sends."
    ],
    "features": [
      "Verify availability and plan scope: Loyalty program",
      "Verify availability and plan scope: Email campaigns",
      "Verify availability and plan scope: SMS marketing",
      "Verify availability and plan scope: POS sync",
      "Verify availability and plan scope: Referral programs",
      "Verify availability and plan scope: Segment by loyalty tier",
      "Verify availability and plan scope: Review prompts"
    ],
    "channels": [
      "email",
      "sms",
      "marketing"
    ],
    "shopifyFit": "For Marsello, request a demonstration using a permitted test profile, a real product variant and a completed test order. Record event latency, field mapping, queue cancellation and total operating cost. Reject a proposed workflow if its required event or suppression cannot be demonstrated; a feature name alone does not establish Shopify support."
  },
  {
    "slug": "firepush",
    "name": "Firepush",
    "category": "Email, SMS & web push",
    "bestFor": "Evaluation brief: Stores wanting push notifications alongside email and SMS",
    "pricing": "Current quote required",
    "priceDetail": "Compare total cost at your contact and message volumes",
    "rating": "Not independently rated",
    "shopifyDepth": "Unverified",
    "automationDepth": "Unverified",
    "tagline": "Assess Firepush against the workflow requirements below; inclusion is not an endorsement.",
    "strengths": [
      "Acceptance check, not a verified capability: demonstrate web push notifications with your store data.",
      "Acceptance check, not a verified capability: demonstrate sms automations with your store data.",
      "Acceptance check, not a verified capability: demonstrate email campaigns with your store data.",
      "Acceptance check, not a verified capability: demonstrate abandoned cart flows with your store data."
    ],
    "limits": [
      "No independent workflow test or comparative score is established here.",
      "Confirm current availability, eligible markets, plan limits and integration ownership before selection.",
      "Test permission changes, delayed events and purchase exits before enabling promotional sends."
    ],
    "features": [
      "Verify availability and plan scope: Web push notifications",
      "Verify availability and plan scope: SMS automations",
      "Verify availability and plan scope: Email campaigns",
      "Verify availability and plan scope: Abandoned cart flows",
      "Verify availability and plan scope: Price drop alerts",
      "Verify availability and plan scope: Back-in-stock push"
    ],
    "channels": [
      "email",
      "sms",
      "marketing"
    ],
    "shopifyFit": "For Firepush, request a demonstration using a permitted test profile, a real product variant and a completed test order. Record event latency, field mapping, queue cancellation and total operating cost. Reject a proposed workflow if its required event or suppression cannot be demonstrated; a feature name alone does not establish Shopify support."
  },
  {
    "slug": "smsbump",
    "name": "SMSBump",
    "category": "Legacy product — decommissioned",
    "bestFor": "Existing users researching migration history; not a new sender shortlist",
    "pricing": "Current quote required",
    "priceDetail": "Compare total cost at your contact and message volumes",
    "rating": "Not independently rated",
    "shopifyDepth": "Unverified",
    "automationDepth": "Unverified",
    "tagline": "Yotpo Email & SMS has been decommissioned; this legacy URL is retained for migration context.",
    "strengths": [
      "Inventory historical automations and export permission and suppression records before migration."
    ],
    "limits": [
      "No independent workflow test or comparative score is established here.",
      "Confirm current availability, eligible markets, plan limits and integration ownership before selection.",
      "Test permission changes, delayed events and purchase exits before enabling promotional sends."
    ],
    "features": [
      "Migration requirement: reconcile active queues, stored templates and customer event history."
    ],
    "channels": [],
    "shopifyFit": "Yotpo confirms its Email & SMS product is decommissioned. SMSBump is retained as a legacy catalog identifier, not a separate current sender. Reviews and loyalty are separate products: verify any proposed integration independently. Source: https://email-and-sms.yotpo.com/"
  },
  {
    "slug": "tinyemail",
    "name": "tinyEmail",
    "category": "AI-assisted email marketing",
    "bestFor": "Evaluation brief: Budget-sensitive shops wanting quick campaign drafting",
    "pricing": "Current quote required",
    "priceDetail": "Compare total cost at your contact and message volumes",
    "rating": "Not independently rated",
    "shopifyDepth": "Unverified",
    "automationDepth": "Unverified",
    "tagline": "Assess tinyEmail against the workflow requirements below; inclusion is not an endorsement.",
    "strengths": [
      "Acceptance check, not a verified capability: demonstrate ai copy generation with your store data.",
      "Acceptance check, not a verified capability: demonstrate product email blocks with your store data.",
      "Acceptance check, not a verified capability: demonstrate basic automations with your store data.",
      "Acceptance check, not a verified capability: demonstrate template library with your store data."
    ],
    "limits": [
      "No independent workflow test or comparative score is established here.",
      "Confirm current availability, eligible markets, plan limits and integration ownership before selection.",
      "Test permission changes, delayed events and purchase exits before enabling promotional sends."
    ],
    "features": [
      "Verify availability and plan scope: AI copy generation",
      "Verify availability and plan scope: Product email blocks",
      "Verify availability and plan scope: Basic automations",
      "Verify availability and plan scope: Template library",
      "Verify availability and plan scope: Shopify sync",
      "Verify availability and plan scope: Campaign scheduling"
    ],
    "channels": [
      "email",
      "marketing"
    ],
    "shopifyFit": "For tinyEmail, request a demonstration using a permitted test profile, a real product variant and a completed test order. Record event latency, field mapping, queue cancellation and total operating cost. Reject a proposed workflow if its required event or suppression cannot be demonstrated; a feature name alone does not establish Shopify support."
  }
];

export function appBySlug(slug: string) {
  return APPS.find((a) => a.slug === slug);
}

export function channelApps(channel: string) {
  return APPS.filter((app) => app.channels.includes(channel));
}

export function comparisonPairs() {
  const pairs: [ShopifyApp, ShopifyApp][] = [];
  const emailApps = APPS; // Preserve historical comparison pairs independently of channel eligibility.
  for (let i = 0; i < emailApps.length; i++) {
    for (let j = i + 1; j < Math.min(emailApps.length, i + 7); j++) {
      pairs.push([emailApps[i], emailApps[j]]);
    }
  }
  return pairs.slice(0, 70);
}
