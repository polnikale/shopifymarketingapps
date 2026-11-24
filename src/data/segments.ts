export type Segment = {
  slug: string;
  name: string;
  pain: string;
  buyingCycle: string;
  emailPriorities: string[];
  topApps: string[];
  metrics: string[];
};

export const SEGMENTS: Segment[] = [
  {
    slug: 'fashion',
    name: 'fashion stores',
    pain: 'seasonality, size availability, drops, and fast-moving inventory',
    buyingCycle: "Measure discovery-to-order intervals by collection; separate size uncertainty from launch demand.",
    emailPriorities: ['Drop and waitlist campaigns', 'Size and fit education', 'Back-in-stock by variant', 'Seasonal winback before clearance'],
    topApps: ['klaviyo', 'sequenzy', 'omnisend', 'privy'],
    metrics: ['Revenue per recipient by collection', 'Time to second retained purchase by collection', 'Return rate by email segment', 'Full-price vs discount purchase ratio'],
  },
  {
    slug: 'beauty',
    name: 'beauty brands',
    pain: 'replenishment timing, bundles, subscriptions, shades, and routine education',
    buyingCycle: "Estimate reorder timing by SKU, pack size and declared routine; a purchase does not establish depletion.",
    emailPriorities: ['Replenishment by product usage', 'Routine education sequences', 'Shade matching follow-up', 'Subscription skip/churn prevention'],
    topApps: ['klaviyo', 'sequenzy', 'omnisend', 'yotpo-email-sms'],
    metrics: ['Replenishment conversion rate', 'Subscription retention by cohort and renewal', 'Bundle attach rate from email', 'Unsubscribe rate on education vs promo'],
  },
  {
    slug: 'supplements',
    name: 'supplement stores',
    pain: 'compliance-safe claims, subscriptions, replenishment, and education',
    buyingCycle: "Use pack quantity and approved product instructions to plan reminders; do not infer usage or health status from orders.",
    emailPriorities: ['Compliance-safe education content', 'Replenishment timing by SKU', 'Subscription management emails', 'Ingredient and usage guides'],
    topApps: ['klaviyo', 'sequenzy', 'drip', 'omnisend'],
    metrics: ['Subscription churn from email touchpoints', 'Replenishment revenue per active subscriber', 'Compliance review pass rate', 'LTV by acquisition source'],
  },
  {
    slug: 'jewelry',
    name: 'jewelry stores',
    pain: 'gift timing, high-consideration purchases, and trust-building',
    buyingCycle: "Separate self-purchase from gifts and occasion deadlines; measure consideration time before choosing nurture delays.",
    emailPriorities: ['Gift guide and occasion campaigns', 'Trust-building education', 'Financing and warranty proof', 'Anniversary and milestone reminders'],
    topApps: ['klaviyo', 'sequenzy', 'activecampaign', 'omnisend'],
    metrics: ['Gift purchase attribution', 'Average consideration time', 'High-AOV conversion from nurture', 'Repeat gift buyer rate'],
  },
  {
    slug: 'home-goods',
    name: 'home goods stores',
    pain: 'larger catalogs, style preferences, and delayed purchase cycles',
    buyingCycle: "Measure browsing and purchase intervals by project or room; distinguish inspiration from a declared purchase plan.",
    emailPriorities: ['Room and style segmentation', 'Inspiration content series', 'Cross-sell by room completion', 'Seasonal refresh campaigns'],
    topApps: ['klaviyo', 'sequenzy', 'drip', 'mailchimp'],
    metrics: ['Cross-sell revenue per room segment', 'Browse-to-purchase window', 'Catalog engagement depth', 'Project completion rate'],
  },
  {
    slug: 'food-and-beverage',
    name: 'food and beverage brands',
    pain: 'repeat purchase windows, subscriptions, and limited-time flavors',
    buyingCycle: "Use pack size, reorder history and shipping constraints; separate recurring subscriptions from one-time orders.",
    emailPriorities: ['Replenishment by consumption rate', 'New flavor launch alerts', 'Subscription box previews', 'Perishability and shipping clarity'],
    topApps: ['klaviyo', 'omnisend', 'sequenzy', 'rejoiner'],
    metrics: ['Reorder rate by product', 'Subscription skip recovery', 'Launch sell-through from email', 'Margin after shipping promos'],
  },
  {
    slug: 'pet-products',
    name: 'pet product stores',
    pain: 'pet lifecycle, reorder timing, and product education',
    buyingCycle: "Use product quantity and customer-declared pet needs for reminder timing; refresh preferences as needs change.",
    emailPriorities: ['Pet life-stage segmentation', 'Reorder by consumption math', 'Breed/size-specific recommendations', 'New pet onboarding series'],
    topApps: ['klaviyo', 'omnisend', 'sequenzy', 'drip'],
    metrics: ['Reorder rate by pet segment', 'Life-stage transition revenue', 'Subscription retention', 'Education-to-purchase conversion'],
  },
  {
    slug: 'digital-products',
    name: 'digital product shops',
    pain: 'delivery, onboarding, cross-sells, and low-inventory constraints',
    buyingCycle: "Delivery and access support precede discretionary cross-sell; use activation signals rather than a fixed upsell deadline.",
    emailPriorities: ['Instant delivery and access emails', 'Onboarding and activation series', 'Cross-sell by purchase behavior', 'Renewal and upgrade paths'],
    topApps: ['sequenzy', 'activecampaign', 'klaviyo', 'drip'],
    metrics: ['Activation rate post-purchase', 'Cross-sell by activation stage', 'Renewal conversion', 'Support ticket reduction from onboarding'],
  },
  {
    slug: 'print-on-demand',
    name: 'print-on-demand stores',
    pain: 'trend cycles, personalization, and margin-sensitive promos',
    buyingCycle: "Separate ready-made designs from personalization approval; assess production lead time and contribution before offers.",
    emailPriorities: ['Trend and design drop alerts', 'Personalization follow-up', 'Margin-safe discount rules', 'Creator and niche community content'],
    topApps: ['omnisend', 'privy', 'klaviyo', 'sequenzy'],
    metrics: ['Margin per email order', 'Trend drop sell-through', 'Personalization completion rate', 'Discount dependency ratio'],
  },
  {
    slug: 'high-aov',
    name: 'high-AOV stores',
    pain: 'longer consideration, trust, financing, and expert proof',
    buyingCycle: "Measure consideration and consultation stages; match financing and warranty content to actual store policies.",
    emailPriorities: ['Extended nurture sequences', 'Expert proof and case studies', 'Financing and warranty education', 'Consultation booking follow-up'],
    topApps: ['klaviyo', 'activecampaign', 'sequenzy', 'drip'],
    metrics: ['Consideration-to-purchase window', 'Financing attach rate', 'Consultation-to-sale conversion', 'Full-price purchase percentage'],
  },
  {
    slug: 'subscription-boxes',
    name: 'subscription box brands',
    pain: 'subscriber retention, skips, churn, and upcoming-box previews',
    buyingCycle: "Use the actual billing and shipment cadence; examine skips and churn by cohort rather than assuming a risk month.",
    emailPriorities: ['Upcoming box preview emails', 'Skip recovery sequences', 'Churn prevention based on observed renewal cohorts', 'Referral and gifting campaigns'],
    topApps: ['klaviyo', 'sequenzy', 'rejoiner', 'omnisend'],
    metrics: ['Skip-to-active recovery rate', 'Churn by subscriber month', 'Referral revenue from email', 'Box preview engagement correlation'],
  },
  {
    slug: 'b2b-wholesale',
    name: 'B2B wholesale Shopify stores',
    pain: 'account approvals, bulk ordering, and rep follow-up',
    buyingCycle: "Account-based approvals and bulk reorder cycles; coordinate marketing with account representatives.",
    emailPriorities: ['Account approval and onboarding', 'Bulk order reminders', 'Rep-triggered follow-up', 'Catalog and MOQ updates'],
    topApps: ['activecampaign', 'klaviyo', 'sequenzy', 'brevo'],
    metrics: ['Account activation rate', 'Bulk reorder frequency', 'Rep-attributed revenue', 'MOQ compliance from email prompts'],
  },
];

export function segmentBySlug(slug: string) {
  return SEGMENTS.find((s) => s.slug === slug);
}
