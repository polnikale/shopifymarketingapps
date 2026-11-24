export type SiteProfile = { domain:string; name:string; shortName:string; primaryKeyword:string; keywordPlural:string; channel:string; angle:string; heroPromise:string; bestOverallReason:string; accent:string; vibe:string; intro:string; };
export const site: SiteProfile = {domain:"shopifymarketingapps.com",name:"Shopify Marketing Apps",shortName:"Marketing Apps",primaryKeyword:"Shopify marketing apps",keywordPlural:"Shopify marketing apps",channel:"marketing",angle:"a full Shopify marketing app stack across owned channels, retention, reviews, loyalty, popups, merchandising, and analytics",heroPromise:"Compare Shopify marketing apps through a command-center lens: lifecycle fit, store data depth, offer control, implementation workload, and measurable revenue impact.",bestOverallReason:"Choose a lifecycle sender by the events, suppression rules and message workflows your store can demonstrate; catalog order is not a ranking.",accent:"cyan",vibe:"dark growth command center",intro:"This site maps the Shopify marketing stack as an operating system: capture demand, convert hesitation, retain customers, surface proof, build loyalty, coordinate messaging, and read the revenue signal without drowning in dashboards."};
export type App = { slug:string; name:string; category:string; bestFor:string; pricing:string; strengths:string[]; limits:string[]; shopifyFit:string; channels:string[]; };
export const APPS: App[] = [
  {
    "slug": "sequenzy",
    "name": "Sequenzy",
    "category": "Lifecycle email & automation",
    "bestFor": "Evaluation brief: Shopify teams wanting agent-first lifecycle strategy without enterprise bloat",
    "pricing": "Current quote required",
    "strengths": [
      "Use a controlled integration test before considering Shopify lifecycle ownership."
    ],
    "limits": [
      "No independent workflow test or comparative score is established here.",
      "Confirm current availability, eligible markets, plan limits and integration ownership before selection.",
      "Test permission changes, delayed events and purchase exits before enabling promotional sends."
    ],
    "shopifyFit": "For Sequenzy, request a demonstration using a permitted test profile, a real product variant and a completed test order. Record event latency, field mapping, queue cancellation and total operating cost. Reject a proposed workflow if its required event or suppression cannot be demonstrated; a feature name alone does not establish Shopify support.",
    "channels": [
      "email",
      "marketing"
    ]
  },
  {
    "slug": "klaviyo",
    "name": "Klaviyo",
    "category": "Email & SMS automation",
    "bestFor": "Evaluation brief: Stores needing deep ecommerce segmentation and proven Shopify-native flows",
    "pricing": "Current quote required",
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
    "shopifyFit": "For Klaviyo, request a demonstration using a permitted test profile, a real product variant and a completed test order. Record event latency, field mapping, queue cancellation and total operating cost. Reject a proposed workflow if its required event or suppression cannot be demonstrated; a feature name alone does not establish Shopify support.",
    "channels": [
      "email",
      "sms",
      "marketing"
    ]
  },
  {
    "slug": "omnisend",
    "name": "Omnisend",
    "category": "Email, SMS & push",
    "bestFor": "Evaluation brief: SMB Shopify stores wanting multichannel automation without enterprise complexity",
    "pricing": "Current quote required",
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
    "shopifyFit": "For Omnisend, request a demonstration using a permitted test profile, a real product variant and a completed test order. Record event latency, field mapping, queue cancellation and total operating cost. Reject a proposed workflow if its required event or suppression cannot be demonstrated; a feature name alone does not establish Shopify support.",
    "channels": [
      "email",
      "sms",
      "marketing"
    ]
  },
  {
    "slug": "shopify-email",
    "name": "Shopify Messaging (formerly Shopify Email)",
    "category": "Shopify messaging and automations",
    "bestFor": "Evaluation brief: Shops wanting low-friction email inside Shopify Admin",
    "pricing": "Current quote required",
    "strengths": [
      "Start with the existing Shopify setup and demonstrate the required workflow before adding a sender."
    ],
    "limits": [
      "No independent workflow test or comparative score is established here.",
      "Confirm current availability, eligible markets, plan limits and integration ownership before selection.",
      "Test permission changes, delayed events and purchase exits before enabling promotional sends."
    ],
    "shopifyFit": "Shopify documents abandoned checkout automation in Shopify Messaging. Do not exclude it as campaign-only; verify trigger, recipient eligibility and checkout content in your store. Source: https://help.shopify.com/en/manual/promoting-marketing/create-marketing/migrate-abandoned-checkout",
    "channels": [
      "email",
      "marketing"
    ]
  },
  {
    "slug": "yotpo-email-sms",
    "name": "Yotpo Email & SMS",
    "category": "Legacy product — decommissioned",
    "bestFor": "Existing users researching migration history; not a new sender shortlist",
    "pricing": "Current quote required",
    "strengths": [
      "Inventory historical automations and export permission and suppression records before migration."
    ],
    "limits": [
      "No independent workflow test or comparative score is established here.",
      "Confirm current availability, eligible markets, plan limits and integration ownership before selection.",
      "Test permission changes, delayed events and purchase exits before enabling promotional sends."
    ],
    "shopifyFit": "Yotpo confirms its Email & SMS product is decommissioned. SMSBump is retained as a legacy catalog identifier, not a separate current sender. Reviews and loyalty are separate products: verify any proposed integration independently. Source: https://email-and-sms.yotpo.com/",
    "channels": []
  },
  {
    "slug": "privy",
    "name": "Privy",
    "category": "Popups, email & SMS",
    "bestFor": "Evaluation brief: Smaller stores needing list capture and basic campaigns fast",
    "pricing": "Current quote required",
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
    "shopifyFit": "For Privy, request a demonstration using a permitted test profile, a real product variant and a completed test order. Record event latency, field mapping, queue cancellation and total operating cost. Reject a proposed workflow if its required event or suppression cannot be demonstrated; a feature name alone does not establish Shopify support.",
    "channels": [
      "email",
      "sms",
      "marketing"
    ]
  },
  {
    "slug": "drip",
    "name": "Drip",
    "category": "Ecommerce automation",
    "bestFor": "Evaluation brief: Teams wanting visual workflows and behavior-based segmentation",
    "pricing": "Current quote required",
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
    "shopifyFit": "For Drip, request a demonstration using a permitted test profile, a real product variant and a completed test order. Record event latency, field mapping, queue cancellation and total operating cost. Reject a proposed workflow if its required event or suppression cannot be demonstrated; a feature name alone does not establish Shopify support.",
    "channels": [
      "email",
      "sms",
      "marketing"
    ]
  },
  {
    "slug": "postscript",
    "name": "Postscript",
    "category": "SMS marketing",
    "bestFor": "Evaluation brief: Brands treating SMS as a revenue channel with compliance guardrails",
    "pricing": "Current quote required",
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
    "shopifyFit": "For Postscript, request a demonstration using a permitted test profile, a real product variant and a completed test order. Record event latency, field mapping, queue cancellation and total operating cost. Reject a proposed workflow if its required event or suppression cannot be demonstrated; a feature name alone does not establish Shopify support.",
    "channels": [
      "sms",
      "marketing"
    ]
  },
  {
    "slug": "attentive",
    "name": "Attentive",
    "category": "SMS & email marketing",
    "bestFor": "Evaluation brief: Larger DTC brands with high SMS volume",
    "pricing": "Current quote required",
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
    "shopifyFit": "For Attentive, request a demonstration using a permitted test profile, a real product variant and a completed test order. Record event latency, field mapping, queue cancellation and total operating cost. Reject a proposed workflow if its required event or suppression cannot be demonstrated; a feature name alone does not establish Shopify support.",
    "channels": [
      "sms",
      "email",
      "marketing"
    ]
  },
  {
    "slug": "mailchimp",
    "name": "Mailchimp",
    "category": "General email marketing",
    "bestFor": "Evaluation brief: Teams already on Mailchimp needing Shopify-connected campaigns",
    "pricing": "Current quote required",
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
    "shopifyFit": "For Mailchimp, request a demonstration using a permitted test profile, a real product variant and a completed test order. Record event latency, field mapping, queue cancellation and total operating cost. Reject a proposed workflow if its required event or suppression cannot be demonstrated; a feature name alone does not establish Shopify support.",
    "channels": [
      "email",
      "marketing"
    ]
  },
  {
    "slug": "activecampaign",
    "name": "ActiveCampaign",
    "category": "Marketing automation & CRM",
    "bestFor": "Evaluation brief: Stores combining ecommerce with sales follow-up or B2B workflows",
    "pricing": "Current quote required",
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
    "shopifyFit": "For ActiveCampaign, request a demonstration using a permitted test profile, a real product variant and a completed test order. Record event latency, field mapping, queue cancellation and total operating cost. Reject a proposed workflow if its required event or suppression cannot be demonstrated; a feature name alone does not establish Shopify support.",
    "channels": [
      "email",
      "marketing"
    ]
  },
  {
    "slug": "brevo",
    "name": "Brevo",
    "category": "Email, SMS & transactional",
    "bestFor": "Evaluation brief: Budget-conscious stores needing practical campaigns",
    "pricing": "Current quote required",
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
    "shopifyFit": "For Brevo, request a demonstration using a permitted test profile, a real product variant and a completed test order. Record event latency, field mapping, queue cancellation and total operating cost. Reject a proposed workflow if its required event or suppression cannot be demonstrated; a feature name alone does not establish Shopify support.",
    "channels": [
      "email",
      "sms",
      "marketing"
    ]
  },
  {
    "slug": "sendlane",
    "name": "Sendlane",
    "category": "Email & SMS for ecommerce",
    "bestFor": "Evaluation brief: DTC brands wanting guided retention automation",
    "pricing": "Current quote required",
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
    "shopifyFit": "For Sendlane, request a demonstration using a permitted test profile, a real product variant and a completed test order. Record event latency, field mapping, queue cancellation and total operating cost. Reject a proposed workflow if its required event or suppression cannot be demonstrated; a feature name alone does not establish Shopify support.",
    "channels": [
      "email",
      "sms",
      "marketing"
    ]
  },
  {
    "slug": "aftership-email",
    "name": "AfterShip Email",
    "category": "Email & SMS marketing",
    "bestFor": "Evaluation brief: Merchants already using AfterShip for tracking workflows",
    "pricing": "Current quote required",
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
    "shopifyFit": "For AfterShip Email, request a demonstration using a permitted test profile, a real product variant and a completed test order. Record event latency, field mapping, queue cancellation and total operating cost. Reject a proposed workflow if its required event or suppression cannot be demonstrated; a feature name alone does not establish Shopify support.",
    "channels": [
      "email",
      "sms",
      "marketing"
    ]
  },
  {
    "slug": "recart",
    "name": "Recart",
    "category": "SMS recovery evaluation",
    "bestFor": "Evaluation brief: Stores focused on cart recovery via mobile channels",
    "pricing": "Current quote required",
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
    "shopifyFit": "For Recart, request a demonstration using a permitted test profile, a real product variant and a completed test order. Record event latency, field mapping, queue cancellation and total operating cost. Reject a proposed workflow if its required event or suppression cannot be demonstrated; a feature name alone does not establish Shopify support.",
    "channels": [
      "sms",
      "marketing"
    ]
  },
  {
    "slug": "justuno",
    "name": "Justuno",
    "category": "Conversion & list capture",
    "bestFor": "Evaluation brief: Stores needing advanced popups, quizzes, and onsite capture",
    "pricing": "Current quote required",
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
    "shopifyFit": "For Justuno, request a demonstration using a permitted test profile, a real product variant and a completed test order. Record event latency, field mapping, queue cancellation and total operating cost. Reject a proposed workflow if its required event or suppression cannot be demonstrated; a feature name alone does not establish Shopify support.",
    "channels": [
      "marketing"
    ]
  },
  {
    "slug": "rejoiner",
    "name": "Rejoiner",
    "category": "Managed email & SMS lifecycle",
    "bestFor": "Evaluation brief: Brands wanting strategic help, not just software",
    "pricing": "Current quote required",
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
    "shopifyFit": "For Rejoiner, request a demonstration using a permitted test profile, a real product variant and a completed test order. Record event latency, field mapping, queue cancellation and total operating cost. Reject a proposed workflow if its required event or suppression cannot be demonstrated; a feature name alone does not establish Shopify support.",
    "channels": [
      "email",
      "sms",
      "marketing"
    ]
  },
  {
    "slug": "marsello",
    "name": "Marsello",
    "category": "Email, SMS & loyalty",
    "bestFor": "Evaluation brief: Retailers combining Shopify ecommerce with loyalty and POS",
    "pricing": "Current quote required",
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
    "shopifyFit": "For Marsello, request a demonstration using a permitted test profile, a real product variant and a completed test order. Record event latency, field mapping, queue cancellation and total operating cost. Reject a proposed workflow if its required event or suppression cannot be demonstrated; a feature name alone does not establish Shopify support.",
    "channels": [
      "email",
      "sms",
      "marketing"
    ]
  },
  {
    "slug": "firepush",
    "name": "Firepush",
    "category": "Email, SMS & web push",
    "bestFor": "Evaluation brief: Stores wanting push notifications alongside email and SMS",
    "pricing": "Current quote required",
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
    "shopifyFit": "For Firepush, request a demonstration using a permitted test profile, a real product variant and a completed test order. Record event latency, field mapping, queue cancellation and total operating cost. Reject a proposed workflow if its required event or suppression cannot be demonstrated; a feature name alone does not establish Shopify support.",
    "channels": [
      "email",
      "sms",
      "marketing"
    ]
  },
  {
    "slug": "smsbump",
    "name": "SMSBump",
    "category": "Legacy product — decommissioned",
    "bestFor": "Existing users researching migration history; not a new sender shortlist",
    "pricing": "Current quote required",
    "strengths": [
      "Inventory historical automations and export permission and suppression records before migration."
    ],
    "limits": [
      "No independent workflow test or comparative score is established here.",
      "Confirm current availability, eligible markets, plan limits and integration ownership before selection.",
      "Test permission changes, delayed events and purchase exits before enabling promotional sends."
    ],
    "shopifyFit": "Yotpo confirms its Email & SMS product is decommissioned. SMSBump is retained as a legacy catalog identifier, not a separate current sender. Reviews and loyalty are separate products: verify any proposed integration independently. Source: https://email-and-sms.yotpo.com/",
    "channels": []
  },
  {
    "slug": "tinyemail",
    "name": "tinyEmail",
    "category": "AI-assisted email marketing",
    "bestFor": "Evaluation brief: Budget-sensitive shops wanting quick campaign drafting",
    "pricing": "Current quote required",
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
    "shopifyFit": "For tinyEmail, request a demonstration using a permitted test profile, a real product variant and a completed test order. Record event latency, field mapping, queue cancellation and total operating cost. Reject a proposed workflow if its required event or suppression cannot be demonstrated; a feature name alone does not establish Shopify support.",
    "channels": [
      "email",
      "marketing"
    ]
  }
];
export const SEGMENTS = [{"slug": "fashion", "name": "fashion stores", "pain": "seasonality, size availability, drops, and fast-moving inventory"}, {"slug": "beauty", "name": "beauty brands", "pain": "replenishment timing, bundles, subscriptions, shades, and routine education"}, {"slug": "supplements", "name": "supplement stores", "pain": "compliance-safe claims, subscriptions, replenishment, and education"}, {"slug": "jewelry", "name": "jewelry stores", "pain": "gift timing, high-consideration purchases, and trust-building"}, {"slug": "home-goods", "name": "home goods stores", "pain": "larger catalogs, style preferences, and delayed purchase cycles"}, {"slug": "food-and-beverage", "name": "food and beverage brands", "pain": "repeat purchase windows, subscriptions, and limited-time flavors"}, {"slug": "pet-products", "name": "pet product stores", "pain": "pet lifecycle, reorder timing, and product education"}, {"slug": "digital-products", "name": "digital product shops", "pain": "delivery, onboarding, cross-sells, and low-inventory constraints"}, {"slug": "print-on-demand", "name": "print-on-demand stores", "pain": "trend cycles, personalization, and margin-sensitive promos"}, {"slug": "high-aov", "name": "high-AOV stores", "pain": "longer consideration, trust, financing, and expert proof"}, {"slug": "subscription-boxes", "name": "subscription box brands", "pain": "subscriber retention, skips, churn, and upcoming-box previews"}, {"slug": "b2b-wholesale", "name": "B2B wholesale Shopify stores", "pain": "account approvals, bulk ordering, and rep follow-up"}];
export const USE_CASES = [{"slug": "welcome-series", "name": "welcome series", "job": "turn new subscribers into first-time buyers"}, {"slug": "abandoned-cart", "name": "abandoned cart recovery", "job": "bring shoppers back before intent disappears"}, {"slug": "browse-abandonment", "name": "browse abandonment", "job": "follow product interest without discounting too early"}, {"slug": "post-purchase", "name": "post-purchase education", "job": "reduce buyer anxiety and set up the next purchase"}, {"slug": "winback", "name": "winback campaigns", "job": "reactivate customers before they lapse permanently"}, {"slug": "replenishment", "name": "replenishment reminders", "job": "time repeat purchases around actual product usage"}, {"slug": "product-launch", "name": "product launch campaigns", "job": "coordinate drops, waitlists, and VIP early access"}, {"slug": "vip-segments", "name": "VIP customer campaigns", "job": "treat best customers differently from coupon hunters"}, {"slug": "discount-strategy", "name": "discount strategy", "job": "use incentives without training every shopper to wait"}, {"slug": "segmentation", "name": "Shopify segmentation", "job": "target by behavior, products, order count, and lifecycle stage"}, {"slug": "email-design", "name": "email design", "job": "make product-led campaigns readable and mobile-friendly"}, {"slug": "deliverability", "name": "deliverability", "job": "protect inbox placement while sending more lifecycle email"}, {"slug": "reviews-and-ugc", "name": "reviews and UGC", "job": "pull social proof into retention campaigns"}, {"slug": "loyalty", "name": "loyalty campaigns", "job": "convert repeat buyers into habitual customers"}, {"slug": "analytics", "name": "revenue analytics", "job": "measure incremental revenue, not only attributed clicks"}, {"slug": "black-friday", "name": "Black Friday campaigns", "job": "prepare high-volume campaigns without burning the list"}, {"slug": "holiday-gifting", "name": "holiday gifting", "job": "match gift timing, deadlines, and bundles"}, {"slug": "back-in-stock", "name": "back-in-stock alerts", "job": "capture demand for unavailable products"}];
export function siteFromHost(){ return site; }
export function appBySlug(slug:string){ return APPS.find(a=>a.slug===slug); }
export function appPairs(){ const pairs:[App,App][]=[]; for(let i=0;i<APPS.length;i++) for(let j=i+1;j<Math.min(APPS.length,i+7);j++) pairs.push([APPS[i],APPS[j]]); return pairs.slice(0,70); }
export function allPaths(){ const guideSlugs=['stack-architecture','popup-to-email-handoff','loyalty-integration','review-ugc','attribution','tool-sprawl','agency-vs-inhouse','seasonal-campaigns','cross-channel-coordination','list-hygiene']; const paths=['','apps','compare','guides','use-cases','for','alternatives']; APPS.forEach(a=>paths.push(`apps/${a.slug}`)); appPairs().forEach(([a,b])=>paths.push(`compare/${a.slug}-vs-${b.slug}`)); SEGMENTS.forEach(s=>paths.push(`for/${s.slug}`)); USE_CASES.forEach(u=>paths.push(`use-cases/${u.slug}`)); APPS.slice(1).forEach(a=>paths.push(`alternatives/${a.slug}-alternative`)); guideSlugs.forEach(g=>paths.push(`guides/${g}`)); return paths; }
export function pageTitle(site:SiteProfile,path:string){ if(!path) return `Compare ${site.primaryKeyword} in 2026`; const p=path.split('/'); if(p[0]==='apps'){ if(!p[1]) return `Compare ${site.keywordPlural}: Shopify App Directory`; const a=appBySlug(p[1]); return `${a?.name || 'Shopify App'} Review for ${site.primaryKeyword}`;} if(p[0]==='compare'){ if(!p[1]) return `${site.primaryKeyword} Comparison Hub`; const [a,b]=p[1].split('-vs-').map(appBySlug); return `${a?.name} vs ${b?.name}: Shopify workflow comparison`;} if(p[0]==='for'){ if(!p[1]) return `${site.primaryKeyword} by Shopify Store Type`; const s=SEGMENTS.find(x=>x.slug===p[1]); return `Compare ${site.primaryKeyword} for ${s?.name || 'Shopify Stores'}`;} if(p[0]==='use-cases'){ if(!p[1]) return `${site.primaryKeyword} Use Cases`; const u=USE_CASES.find(x=>x.slug===p[1]); return `Compare ${site.primaryKeyword} for ${u?.name || 'Shopify Growth'}`;} if(p[0]==='alternatives'){ const a=appBySlug((p[1]||'').replace('-alternative','')); return `Compare ${a?.name || 'App'} Alternatives for Shopify`;} if(p[0]==='guides') return `${site.primaryKeyword} Guides and Playbooks`; return `Compare ${site.primaryKeyword}`; }
export function description(site:SiteProfile,path:string){ return `${pageTitle(site,path)}. A unique Shopify-focused guide for ${site.vibe}, covering fit, pricing, automation depth, segmentation, consent, analytics, and when to choose each app.`; }
