export type UseCase = {
  slug: string;
  name: string;
  job: string;
  trigger: string;
  timing: string;
  exclusions: string[];
  metrics: string[];
  topApps: string[];
  mistakes: string[];
};

// App slugs are evaluation candidates, not verified capabilities or supplier endorsements.
export const USE_CASES: UseCase[] = [
  {
    "slug": "welcome-series",
    "name": "welcome series",
    "job": "turn new subscribers into first-time buyers",
    "trigger": "Recorded signup promise with source, identity and channel permission available to the receiving owner",
    "timing": "Fulfill the promise after validation; space education around unresolved questions and cancel queued acquisition offers on purchase",
    "exclusions": [
      "First-order offers to existing buyers; preserve requested content",
      "Unresolved permission or identity handoffs pending repair",
      "Competing cart or support actions awaiting an ownership decision"
    ],
    "metrics": [
      "Eligible first purchase by source and defined buying window",
      "Net cohort contribution after refunds and incentives",
      "Missing or duplicate handoffs",
      "Complaints and unsubscribe by permission source"
    ],
    "topApps": [
      "sequenzy",
      "klaviyo",
      "omnisend",
      "privy"
    ],
    "mistakes": [
      "Same welcome for giveaway vs product-page subscribers",
      "Leading with 20% off before brand proof",
      "No branch for existing customers"
    ]
  },
  {
    "slug": "abandoned-cart",
    "name": "abandoned cart recovery",
    "job": "bring shoppers back before intent disappears",
    "trigger": "Identifiable cart remains incomplete after a store-defined intent window with permission to contact",
    "timing": "Choose spacing from checkout latency; refresh order, inventory and competing offer state at every dispatch; cancel on purchase",
    "exclusions": [
      "Recent purchasers",
      "Out-of-stock items in cart",
      "Customers in active support case",
      "VIP segments with better offers pending"
    ],
    "metrics": [
      "Recovery rate by cart value",
      "Margin after discount",
      "Revenue per abandoned cart",
      "SMS vs email recovery split"
    ],
    "topApps": [
      "klaviyo",
      "omnisend",
      "sequenzy",
      "postscript"
    ],
    "mistakes": [
      "Same discount for $30 and $300 carts",
      "No inventory check before send",
      "Overlapping with welcome series"
    ]
  },
  {
    "slug": "browse-abandonment",
    "name": "browse abandonment",
    "job": "follow product interest without discounting too early",
    "trigger": "Permitted identifiable product interest meets a locally evaluated intent definition; no cart or completed order owns the next action",
    "timing": "Choose education or relevant proof from the unresolved product question; defer while cart recovery owns the sales action",
    "exclusions": [
      "Recent purchasers of same product",
      "Cart abandoners already in cart flow",
      "Out-of-stock products"
    ],
    "metrics": [
      "Browse-to-cart rate",
      "Full-price conversion rate",
      "Revenue without discount",
      "Product view depth before purchase"
    ],
    "topApps": [
      "klaviyo",
      "sequenzy",
      "drip",
      "omnisend"
    ],
    "mistakes": [
      "Immediate discount on first browse email",
      "Recommending out-of-stock variants",
      "Treating browse same as cart intent"
    ]
  },
  {
    "slug": "post-purchase",
    "name": "post-purchase education",
    "job": "reduce buyer anxiety and set up the next purchase",
    "trigger": "Order placed and payment confirmed",
    "timing": "Service updates follow order and fulfillment events; education follows confirmed delivery and product need; cross-sell waits for readiness",
    "exclusions": [
      "Gift purchasers (different messaging)",
      "Subscription first orders",
      "High-return SKUs needing fit guide first"
    ],
    "metrics": [
      "Product-specific education completion",
      "Second order in a defined buying window",
      "Support contacts per delivered order",
      "Net cross-sell contribution after returns"
    ],
    "topApps": [
      "klaviyo",
      "aftership-email",
      "sequenzy",
      "yotpo-email-sms"
    ],
    "mistakes": [
      "Pushing another sale before delivery",
      "Same post-purchase for gifts and self-purchases",
      "No product-specific education"
    ]
  },
  {
    "slug": "winback",
    "name": "winback campaigns",
    "job": "reactivate customers before they lapse permanently",
    "trigger": "Category and customer history support a lapse hypothesis after checking replenishment, subscription and service ownership",
    "timing": "Choose a relevant return invitation; refresh state at dispatch and stop on purchase; offer tests require audience and cost rationale",
    "exclusions": [
      "Active replenishment or subscription owner without handoff",
      "Unresolved support hold with a named recovery owner",
      "Opted-out channels or unresolved identity; gift-only history requires a relevant preference path"
    ],
    "metrics": [
      "Reactivation rate by cohort",
      "Margin on winback orders",
      "LTV recovery post-winback",
      "Unsubscribe on winback series"
    ],
    "topApps": [
      "klaviyo",
      "sequenzy",
      "drip",
      "omnisend"
    ],
    "mistakes": [
      "Blasting entire inactive list with 25% off",
      "No branch for former VIPs",
      "Winback overlapping replenishment"
    ]
  },
  {
    "slug": "replenishment",
    "name": "replenishment reminders",
    "job": "time repeat purchases around actual product usage",
    "trigger": "Days since last purchase of consumable SKU exceeds usage window",
    "timing": "Estimate depletion from SKU, quantity and delivery; validate against reorder history and refresh subscription/order state before each reminder",
    "exclusions": [
      "Customers who already reordered",
      "Subscription active on same SKU",
      "Products with irregular usage patterns"
    ],
    "metrics": [
      "Replenishment conversion rate",
      "Days early/late vs optimal",
      "Subscription conversion from reminder",
      "Full-price replenishment rate"
    ],
    "topApps": [
      "klaviyo",
      "sequenzy",
      "omnisend",
      "drip"
    ],
    "mistakes": [
      "Universal 30-day reminder for all SKUs",
      "Discounting replenishment by default",
      "Ignoring subscription status"
    ]
  },
  {
    "slug": "product-launch",
    "name": "product launch campaigns",
    "job": "coordinate drops, waitlists, and VIP early access",
    "trigger": "New product live, waitlist signup, or VIP segment qualification",
    "timing": "Release after product and variant availability are confirmed; honor actual access promises and waitlist allocation policy",
    "exclusions": [
      "Customers who already purchased",
      "Sold-out variants",
      "Markets where product unavailable"
    ],
    "metrics": [
      "Sell-through over a defined launch window",
      "Waitlist conversion with eligible denominator",
      "Net contribution by access cohort",
      "Inventory accuracy at dispatch"
    ],
    "topApps": [
      "klaviyo",
      "privy",
      "sequenzy",
      "omnisend"
    ],
    "mistakes": [
      "Sending launch to entire list including recent buyers",
      "No inventory sync on variants",
      "VIP and general list same timing"
    ]
  },
  {
    "slug": "vip-segments",
    "name": "VIP customer campaigns",
    "job": "fulfill differentiated benefits for eligible customers",
    "trigger": "Documented qualification with current tier version and benefit capacity",
    "timing": "Communicate when an earned benefit or relevant access becomes usable; recheck eligibility before dispatch",
    "exclusions": [
      "Discretionary offers on unresolved service holds; preserve earned rights",
      "Correctable identity or fraud flags pending review",
      "Benefits unavailable in the customer market"
    ],
    "metrics": [
      "VIP retention rate",
      "Revenue per VIP",
      "Full-price purchase ratio",
      "Referral rate from VIP"
    ],
    "topApps": [
      "klaviyo",
      "sequenzy",
      "drip",
      "marsello"
    ],
    "mistakes": [
      "Promising access without capacity or redemption checks",
      "Using historical tier tags as current authority",
      "Leaving corrected flags permanently excluded"
    ]
  },
  {
    "slug": "discount-strategy",
    "name": "discount strategy",
    "job": "use incentives without training every shopper to wait",
    "trigger": "Segment by discount sensitivity, order history, and engagement",
    "timing": "Choose offers from a documented audience and margin hypothesis; reconcile stacking terms across active promotions",
    "exclusions": [
      "Recent discount redeemers",
      "Full-price loyalists",
      "Customers in other offer flows"
    ],
    "metrics": [
      "Full-price order percentage",
      "Discount redemption rate",
      "Margin after all incentives",
      "Repeat purchase without discount"
    ],
    "topApps": [
      "klaviyo",
      "sequenzy",
      "drip",
      "omnisend"
    ],
    "mistakes": [
      "Default 10% on every automation",
      "Stacking popup + cart + winback discounts",
      "No full-price segment treatment"
    ]
  },
  {
    "slug": "segmentation",
    "name": "Shopify segmentation",
    "job": "target by behavior, products, order count, and lifecycle stage",
    "trigger": "Continuous based on Shopify events and profile properties",
    "timing": "Update when required state changes; set freshness targets from the action risk and audit after event or identity mapping changes",
    "exclusions": [
      "Overlapping segments without priority rules",
      "Stale segments not reviewed",
      "Segments without defined actions"
    ],
    "metrics": [
      "Net contribution per eligible segment",
      "Overlap needing an ownership decision",
      "Action completion by cohort",
      "Age of required state at dispatch"
    ],
    "topApps": [
      "klaviyo",
      "sequenzy",
      "drip",
      "activecampaign"
    ],
    "mistakes": [
      "Tag-based segments without behavior",
      "Never pruning stale segments",
      "Same campaign to all segments"
    ]
  },
  {
    "slug": "email-design",
    "name": "email design",
    "job": "make product-led campaigns readable and mobile-friendly",
    "trigger": "All campaign and flow sends",
    "timing": "Validate representative target clients, image-off content and accessible links before release",
    "exclusions": [
      "Desktop-only templates",
      "Image-heavy emails without alt text",
      "Tiny tap targets on mobile"
    ],
    "metrics": [
      "Useful mobile clicks per delivered message",
      "Image-off rendering quality",
      "Task completion after click",
      "Accessibility issues reported"
    ],
    "topApps": [
      "klaviyo",
      "omnisend",
      "sequenzy",
      "shopify-email"
    ],
    "mistakes": [
      "Desktop-only preview",
      "Product grids with 6+ items on mobile",
      "No plain-text fallback"
    ]
  },
  {
    "slug": "deliverability",
    "name": "deliverability",
    "job": "protect inbox placement while sending more lifecycle email",
    "trigger": "Ongoing monitoring of bounce, complaint, and engagement rates",
    "timing": "Monitor delivery and permission signals as volume changes; review inactivity by source and buying cycle with a recoverable hold policy",
    "exclusions": [
      "Purchased lists",
      "Re-engaging spam complainers",
      "Sudden volume spikes without warm-up"
    ],
    "metrics": [
      "Inbox placement rate",
      "Bounce rate",
      "Spam complaint rate",
      "Sunset list size and recovery"
    ],
    "topApps": [
      "klaviyo",
      "sequenzy",
      "sendlane",
      "brevo"
    ],
    "mistakes": [
      "Treating every inactive contact alike",
      "Using purchased lists without a valid permission source",
      "Ignoring mailbox-provider delivery feedback"
    ]
  },
  {
    "slug": "reviews-and-ugc",
    "name": "reviews and UGC",
    "job": "pull social proof into retention campaigns",
    "trigger": "Confirmed delivery and enough product experience for a relevant review request",
    "timing": "Request feedback when use is plausible; route service problems to support and use approved relevant evidence in other journeys",
    "exclusions": [
      "High-return SKUs before return window closes",
      "Gift recipients",
      "Products without enough reviews yet"
    ],
    "metrics": [
      "Review submission rate",
      "UGC click-through in campaigns",
      "Conversion lift with social proof",
      "Negative review response time"
    ],
    "topApps": [
      "yotpo-email-sms",
      "klaviyo",
      "omnisend",
      "sequenzy"
    ],
    "mistakes": [
      "Review request before product arrival",
      "No negative review handling",
      "Generic review ask without product context"
    ]
  },
  {
    "slug": "loyalty",
    "name": "loyalty campaigns",
    "job": "convert repeat buyers into habitual customers",
    "trigger": "Points earned, tier achieved, or milestone order count",
    "timing": "Explain enrollment when requested or relevant; communicate earned benefits and actual expiry terms from current ledger state",
    "exclusions": [
      "Accounts outside actual program eligibility",
      "Unresolved identity or benefit ledger errors pending repair",
      "Discretionary offers conflicting with active service holds"
    ],
    "metrics": [
      "Loyalty enrollment rate",
      "Repeat purchase frequency",
      "Points redemption rate",
      "Tier progression speed"
    ],
    "topApps": [
      "marsello",
      "yotpo-email-sms",
      "klaviyo",
      "sequenzy"
    ],
    "mistakes": [
      "Inventing eligibility from order count alone",
      "Points expiring without the promised notice",
      "Duplicating promotional sends instead of explaining usable benefits"
    ]
  },
  {
    "slug": "analytics",
    "name": "revenue analytics",
    "job": "measure incremental revenue, not only attributed clicks",
    "trigger": "A defined decision needs cohort or experiment evidence and reconciled order data",
    "timing": "Choose observation windows from the buying cycle and refund lag; plan suitable comparisons before treatment starts",
    "exclusions": [
      "Last-click only attribution",
      "Ignoring margin",
      "Counting would-have-purchased-anyway revenue"
    ],
    "metrics": [
      "Incremental revenue per flow",
      "Revenue per recipient",
      "Contribution margin after discounts",
      "Cohort LTV by email engagement"
    ],
    "topApps": [
      "klaviyo",
      "sequenzy",
      "drip",
      "sendlane"
    ],
    "mistakes": [
      "Calling attribution causal lift",
      "Ignoring returns and variable costs",
      "Withholding essential messages in an unsuitable experiment"
    ]
  },
  {
    "slug": "black-friday",
    "name": "Black Friday campaigns",
    "job": "prepare high-volume campaigns without burning the list",
    "trigger": "Seasonal calendar; VIP early access; teaser sequence",
    "timing": "Schedule against confirmed offer terms, inventory and access promises; assign one next-offer owner across seasonal and lifecycle sends",
    "exclusions": [
      "Incompatible active offer journeys pending reconciliation",
      "Unresolved permission or delivery holds",
      "Recent buyers needing a service or price-policy explanation"
    ],
    "metrics": [
      "Revenue per send during BFCM",
      "Unsubscribe spike",
      "Deliverability post-BFCM",
      "January reactivation rate"
    ],
    "topApps": [
      "klaviyo",
      "omnisend",
      "sequenzy",
      "privy"
    ],
    "mistakes": [
      "Daily blasts for 2 weeks straight",
      "No VIP early access",
      "Ignoring post-BFCM deliverability damage"
    ]
  },
  {
    "slug": "holiday-gifting",
    "name": "holiday gifting",
    "job": "match gift timing, deadlines, and bundles",
    "trigger": "Holiday calendar; gift guide engagement; shipping deadline proximity",
    "timing": "Use verified market shipping cutoffs and available bundles; offer digital alternatives only where actually supported",
    "exclusions": [
      "Self-purchase segments from gift messaging",
      "Markets past shipping cutoff",
      "Out-of-stock gift bundles"
    ],
    "metrics": [
      "Gift purchase revenue",
      "Shipping deadline conversion",
      "Gift card sales from email",
      "Return rate on gift purchases"
    ],
    "topApps": [
      "klaviyo",
      "omnisend",
      "sequenzy",
      "privy"
    ],
    "mistakes": [
      "Gift messaging to self-purchasers",
      "Missing shipping deadline urgency",
      "No gift card last-minute option"
    ]
  },
  {
    "slug": "back-in-stock",
    "name": "back-in-stock alerts",
    "job": "capture demand for unavailable products",
    "trigger": "Inventory restocked for waitlisted SKU or variant",
    "timing": "Release after variant stock is sellable; honor allocation promises, refresh availability at dispatch and retire stale alerts",
    "exclusions": [
      "Customers who bought substitute",
      "Waitlist for discontinued products",
      "Variants still partially OOS"
    ],
    "metrics": [
      "Waitlist conversion rate",
      "Time to sell-through after alert",
      "Revenue per alert sent",
      "False alert rate (OOS again)"
    ],
    "topApps": [
      "klaviyo",
      "privy",
      "omnisend",
      "firepush"
    ],
    "mistakes": [
      "Alerting before inventory confirmed",
      "No variant-level accuracy",
      "Sending to entire list not just waitlist"
    ]
  }
];

export function useCaseBySlug(slug: string) {
  return USE_CASES.find((u) => u.slug === slug);
}
