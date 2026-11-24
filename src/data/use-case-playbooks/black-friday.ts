import type { UseCasePlaybookContent } from './types';

export const blackFriday: UseCasePlaybookContent = {
  "slug": "black-friday",
  "heroSubtitle": "Peak campaigns need a shared offer calendar, tested eligibility and a rollback owner. Set capacity, permission and margin limits from the store plan rather than universal send counts or discount tiers.",
  "tldrPicks": [
    {
      "label": "Governance",
      "tool": "Shared calendar",
      "reason": "Offer owner, eligibility and conflicting flows"
    },
    {
      "label": "Lifecycle",
      "tool": "Campaign executor",
      "reason": "Tested waves, cancellation and rollback"
    },
    {
      "label": "Scale",
      "tool": "Audience review",
      "reason": "Permission and reliable activity signals"
    },
    {
      "label": "Capture",
      "tool": "Offer consistency check",
      "reason": "Forms and checkout show the same terms"
    }
  ],
  "intro": [
    "Create one calendar for teaser, access, public launch and actual deadline. Every row names an owner, audience, inventory dependency, offer terms and conflicting automations; schedule only the waves the store can support.",
    "Define engaged eligibility using reliable activity and permission history, not an arbitrary inactivity cutoff. Email opens alone are an unreliable basis for removing or targeting people; review purchases, clicks and complaint signals.",
    "VIP access is optional. If promised, document eligibility, access enforcement and stock allocation. Earlier access does not require a deeper discount and does not guarantee higher margin.",
    "Recent purchasers may need price-adjustment information rather than another promotion. Choose exclusions using purchase context and service policy, with separate handling for returns, gifts and repeat consumables.",
    "Review winback and experimental flows against the actual campaign. Pause conflicting promotions, preserve service notices and record how paused customers will resume or exit after the event.",
    "Before increasing volume, review authentication, suppression freshness, queue capacity and monitoring ownership. Do not assume a plain-text format or a calendar date guarantees inbox placement.",
    "Capture forms should show accurate current terms. Pause an intrusive or contradictory popup only when needed; a useful consent form can remain available throughout the event.",
    "Coordinate SMS and email by permission, promised frequency and relevant regional requirements. Choose contact limits from the audience plan, and test execution across time zones and queue delays.",
    "Reward offers and discounts need a combined margin and eligibility review. Display exclusions consistently at the form, email, product page and checkout rather than relying on message wording alone.",
    "Review contribution after discounts and returns, delivery failures, complaints and unsubscribes. Compare matched cohorts and product mix; a year-over-year January change does not isolate the campaign effect."
  ],
  "scenarios": [
    {
      "name": "Fashion DTC",
      "description": "Plan VIP allocation, public access and cart offer precedence for the same shopper. Test sale start and expiry across the checkout boundary."
    },
    {
      "name": "Consumable replenishment",
      "description": "Keep essential replenishment reminders separate from optional promotional offers. Resume paused steps only after checking current purchase and campaign state."
    },
    {
      "name": "High-AOV restraint",
      "description": "Review financing disclosures and margin by item. Select an affordable offer rather than a universal percentage cap; do not invent a deadline."
    }
  ],
  "checklist": [
    "Campaign owner and rollback owner named",
    "Audience permission and eligibility documented",
    "VIP access and stock allocation tested if used",
    "Recent-purchase service policy reflected",
    "Conflicting flow pause and resumption recorded",
    "Segment version and emergency change path recorded",
    "Channel contact limits and timezone handling tested",
    "Capture terms match checkout terms",
    "Authentication and suppression checks completed",
    "Complaint and delivery monitoring owners assigned",
    "Actual expiry and queued-send cancellation tested",
    "Contribution and return-maturity definitions recorded"
  ],
  "stackMapTitle": "BFCM stack governance map",
  "stackLayers": [
    {
      "name": "Calendar",
      "tools": "Shared calendar",
      "role": "Record all planned offers and dependencies.",
      "playbookFit": "One accountable owner per wave.",
      "failureMode": "Independent tools send contradictory offers.",
      "operatorTest": "Trace one shopper through all scheduled channels."
    },
    {
      "name": "Lifecycle",
      "tools": "Campaign executor",
      "role": "Schedule and cancel eligible waves.",
      "playbookFit": "Recheck eligibility before queued sends.",
      "failureMode": "Expired offer remains queued.",
      "operatorTest": "End an offer and confirm queued messages stop."
    },
    {
      "name": "List hygiene",
      "tools": "Audience records",
      "role": "Review permission and reliable activity.",
      "playbookFit": "Avoid an unreviewed volume expansion.",
      "failureMode": "Open-only segment mistaken for purchase intent.",
      "operatorTest": "Inspect eligible and excluded sample records."
    },
    {
      "name": "SMS",
      "tools": "SMS executor",
      "role": "Enforce permission and contact policy.",
      "playbookFit": "Timezone-aware delivery and cancellation.",
      "failureMode": "Queue delay bypasses local contact policy.",
      "operatorTest": "Replay a delayed message across the allowed window."
    },
    {
      "name": "Analytics",
      "tools": "Commerce and delivery reports",
      "role": "Reconcile margin and audience health.",
      "playbookFit": "Return-matured retrospective.",
      "failureMode": "Gross sales presented as incremental profit.",
      "operatorTest": "Trace a returned discounted order and its messaging costs."
    }
  ],
  "timingGovernance": [
    "Set teaser and access dates from the actual campaign and inventory plan.",
    "Run a rehearsal before scheduling; include an ineligible shopper and an expired offer.",
    "Publish only genuine launch and deadline times with timezone information.",
    "Cancel queued last-chance messages if an offer ends or inventory becomes unavailable.",
    "Resume paused flows after eligibility review, not on an automatic universal offset."
  ],
  "measurement": [
    "Net contribution per eligible recipient over a declared return window.",
    "Unsubscribes and complaints with consistent delivered-message denominators.",
    "Delivery failures and queue latency by wave and channel.",
    "Post-peak repeat purchase by equal-age cohort, labeled descriptive.",
    "Discount and reward costs deducted once in contribution reporting."
  ],
  "relatedPlaybooks": [
    "Guide: <a class=\"link\" href=\"/guides/seasonal-campaigns\">seasonal governance</a>.",
    "Hygiene: <a class=\"link\" href=\"/guides/list-hygiene\">list hygiene</a>.",
    "Discount: <a class=\"link\" href=\"/use-cases/discount-strategy\">discount strategy</a>."
  ],
  "faqs": [
    {
      "question": "How many BFCM emails?",
      "answer": "Choose waves for distinct useful purposes and audience eligibility. Stop or revise the plan when delivery, complaints or operational limits breach the agreed thresholds."
    },
    {
      "question": "VIP early access required?",
      "answer": "No. Use it when the access promise, stock allocation and customer value are clear; do not claim it guarantees margin."
    },
    {
      "question": "Sunset before BFCM?",
      "answer": "Review permission, reliable activity and suppression freshness before the event. A fixed inactivity window is not appropriate for every buying cycle."
    },
    {
      "question": "Pause winback?",
      "answer": "Pause conflicting promotional steps, preserve service messages and define how eligible customers resume afterward."
    },
    {
      "question": "SMS BFCM rules?",
      "answer": "Use independent SMS permission, audience contact policy and timezone handling. Coordinate duplicate offers across channels."
    },
    {
      "question": "Recent purchaser exclusion?",
      "answer": "Use purchase context and price-adjustment policy. Do not exclude all buyers for a fixed number of days."
    },
    {
      "question": "Deliverability prep?",
      "answer": "Check authentication, suppression freshness, expected volume and monitoring ownership; rehearse a rollback."
    },
    {
      "question": "Privy during BFCM?",
      "answer": "Check that form offers agree with sale terms. Pause only intrusive or contradictory capture and test its return afterward."
    },
    {
      "question": "Metrics?",
      "answer": "Review contribution, returns, delivery failures, complaints and unsubscribes with stable definitions."
    },
    {
      "question": "Replenishment during BFCM?",
      "answer": "Keep necessary reminders useful and resolve promotional collisions. Do not pause all replenishment service by default."
    },
    {
      "question": "When freeze changes?",
      "answer": "Choose a rehearsal and change-control window based on operational risk; allow an owned emergency correction path."
    },
    {
      "question": "Biggest BFCM mistake?",
      "answer": "Scheduling each tool independently without testing shared eligibility, offer precedence and cancellation at expiry."
    }
  ],
  "toolReviews": [
    {
      "slug": "klaviyo",
      "paragraphs": [
        "For Klaviyo, evaluate segment snapshots, suppression updates and peak reporting in the proposed account.",
        "Test an eligibility change after scheduling and inspect delivery monitoring.",
        "Keep any volume or deliverability assumption conditional on rehearsal results."
      ]
    },
    {
      "slug": "sequenzy",
      "paragraphs": [
        "For Sequenzy, evaluate wave scheduling and cancellation against the campaign calendar.",
        "Test whether an expired offer can be removed from queued sends.",
        "Document recovery and operator ownership for a failed wave."
      ]
    },
    {
      "slug": "privy",
      "paragraphs": [
        "For Privy, evaluate how campaign terms appear in capture and checkout.",
        "Test a VIP visitor and a public visitor against the same offer policy.",
        "Record pause and resumption steps for any conflicting form."
      ]
    },
    {
      "slug": "omnisend",
      "paragraphs": [
        "For Omnisend, assess current channel availability and the account cost model before peak planning.",
        "Test consent changes and contact-policy enforcement across the intended channels.",
        "Assign an owner for stopping queued offers and reconciling campaign reports."
      ]
    }
  ]
};
