import type { UseCasePlaybookContent } from './types';

export const browseAbandonment: UseCasePlaybookContent = {
  "slug": "browse-abandonment",
  "heroSubtitle": "Browse follow-up needs a permitted identifiable shopper, reliable product context and a clean handoff to cart recovery. Start with useful consideration content and test eligibility before adding incentives or channels.",
  "tldrPicks": [
    {
      "label": "Lifecycle",
      "tool": "Event qualification",
      "reason": "Permitted identity and fresh product context"
    },
    {
      "label": "Segmentation",
      "tool": "State handoff",
      "reason": "Cart and purchase cancellation before execution"
    },
    {
      "label": "Proof",
      "tool": "Product education",
      "reason": "Accurate fit, dimensions and relevant licensed proof"
    },
    {
      "label": "Capture",
      "tool": "Offer policy",
      "reason": "Consistent popup, browse and checkout eligibility"
    }
  ],
  "intro": [
    "A product view is a weak intent signal and may be accidental, shared-device or automated activity. Define a permitted identifiable audience and an eligible event before deciding whether any follow-up is useful.",
    "Choose event qualification from the store buying cycle and data quality. Repeated views and dwell time can be investigated, but neither a fixed view count nor a timer proves interest or permission to contact.",
    "Build a short consideration path around an actual unanswered question: fit, dimensions, materials, compatibility or delivery. Select timing and number of steps from customer context and test results, not a universal three-message schedule.",
    "Recheck selected-variant availability and destination context before sending. If the viewed option cannot be established, use relevant category education or stop; do not silently recommend another size or color.",
    "Retain the offer already shown to the shopper where policy requires it. A popup code and browse offer need common eligibility and checkout rules to prevent contradictory promises.",
    "Depth scoring is a hypothesis, not measured intent. Validate event freshness and identity before using a score; avoid assuming more page views justify faster messages or deeper discounts.",
    "Do not branch to SMS because an email was unopened. Opens are unreliable and silence does not establish channel permission; any added channel needs its own permitted use and frequency policy.",
    "Use licensed, relevant reviews and product proof with accurate attribution. Do not claim proof content outperforms discounts without a suitable comparison; stale or mismatched reviews can confuse shoppers.",
    "A loyalty module can explain an applicable benefit when balance and eligibility are fresh. Omit it when state is unknown; enrollment status alone does not establish what the shopper can redeem.",
    "For subscribers, distinguish the viewed product from the scheduled item and current delivery state. A subscriber may be browsing a gift or another variant; avoid a blanket subscription exclusion.",
    "Measure associated browse-to-cart and purchase outcomes separately from cart recovery. A randomized suppression design can estimate incremental effects if sample size, exposure and uncertainty support interpretation.",
    "When a shopper starts checkout or purchases, reevaluate queued browse steps before the next send. Keep educational content only when it remains useful and does not conflict with active recovery or service messages."
  ],
  "scenarios": [
    {
      "name": "Fashion PDP browse",
      "description": "Use fit guidance and licensed reviews for the exact product; recheck size availability and hand off on cart entry rather than prescribing a discount step."
    },
    {
      "name": "Home sectional browse",
      "description": "Explain dimensions, delivery constraints and room context. Use the actual available financing terms only if approved for that product and audience."
    },
    {
      "name": "Supplement education browse",
      "description": "Use reviewed ingredient information and permitted claims. Do not infer a health need or push a subscription from a product view alone."
    },
    {
      "name": "Jewelry gift browse",
      "description": "Explain certification, packaging and delivery deadlines for the viewed item. Choose any incentive using margin policy and gift context rather than a price threshold."
    }
  ],
  "checklist": [
    "Permitted identity and event source documented",
    "Qualification and event freshness tested",
    "Cart and purchase handoff rules defined",
    "Variant and destination availability checked",
    "Review rights and product match checked",
    "Consideration question answered before incentive",
    "Existing popup offer eligibility reconciled",
    "Browse-to-cart denominator and window recorded",
    "Experiment design and uncertainty planned if used",
    "Creative distinct from checkout recovery",
    "Additional channel permission checked independently",
    "Duplicate attribution reconciled with order IDs"
  ],
  "stackMapTitle": "Five-layer browse abandonment stack map",
  "stackLayers": [
    {
      "name": "Intent scoring",
      "tools": "Event and identity records",
      "role": "Qualify permitted product-view context.",
      "playbookFit": "Exclude stale, duplicate or unidentified events.",
      "failureMode": "Dwell time treated as permission or certainty.",
      "operatorTest": "Replay an anonymous event and a delayed duplicate."
    },
    {
      "name": "Lifecycle execution",
      "tools": "Lifecycle executor",
      "role": "Recheck cart, purchase and permission state.",
      "playbookFit": "Cancel conflicting browse steps at handoff.",
      "failureMode": "Browse offer arrives after purchase.",
      "operatorTest": "Purchase after enqueue and inspect the next step."
    },
    {
      "name": "Proof layer",
      "tools": "Approved content source",
      "role": "Match licensed proof to viewed product.",
      "playbookFit": "Answer a concrete consideration question.",
      "failureMode": "Unrelated or stale review shown as product proof.",
      "operatorTest": "Remove the product review and inspect fallback content."
    },
    {
      "name": "Capture coordination",
      "tools": "Offer eligibility record",
      "role": "Coordinate popup and browse promises.",
      "playbookFit": "Use consistent terms through checkout.",
      "failureMode": "Two incompatible codes promised to one shopper.",
      "operatorTest": "Replay a popup acceptance followed by browse enrollment."
    },
    {
      "name": "Analytics",
      "tools": "Order and event reports",
      "role": "Separate associated browse and cart outcomes.",
      "playbookFit": "Match shared orders and label windows.",
      "failureMode": "Two flows each claim sole credit.",
      "operatorTest": "Trace an order touched by both browse and cart."
    }
  ],
  "timingGovernance": [
    "Choose first follow-up timing from buying-cycle relevance and event freshness.",
    "Send another step only when it answers a different useful consideration question.",
    "Add an incentive only under an explicit margin and eligibility policy; purchase silence alone is insufficient.",
    "At execution, recheck cart entry, purchase, permission and active offers; cancel conflicting queued steps.",
    "During sale periods, keep content and checkout terms consistent with the actual campaign."
  ],
  "measurement": [
    "Associated browse-to-cart rate among eligible recipients over a declared window.",
    "Full-price purchase share and contribution after returns, with product-mix context.",
    "Proof content clicks as engagement, not proof of incremental sales.",
    "Randomized difference in contribution per eligible shopper with exposure checks and uncertainty, when feasible."
  ],
  "relatedPlaybooks": [
    "Downstream: <a class=\"link\" href=\"/use-cases/abandoned-cart\">abandoned cart</a> when intent escalates.",
    "Proof: <a class=\"link\" href=\"/use-cases/reviews-and-ugc\">reviews and UGC</a>.",
    "Governance: <a class=\"link\" href=\"/use-cases/discount-strategy\">discount strategy</a>."
  ],
  "faqs": [
    {
      "question": "Browse vs cart recovery difference?",
      "answer": "Browse starts with a permitted product-view context; cart recovery has a cart or checkout context. Recheck state and cancel conflicting queued browse offers on handoff."
    },
    {
      "question": "Discount on browse email one?",
      "answer": "Start with useful product information. Any incentive needs explicit margin and eligibility rules; a fixed message position is not evidence it is appropriate."
    },
    {
      "question": "Best tools for browse abandonment?",
      "answer": "Evaluate event identity, product context, permission, handoff and cancellation. Named tools below are evaluation candidates, not verified workflow components."
    },
    {
      "question": "OOS product browsed?",
      "answer": "Stop the product promotion or offer an accurate waitlist route if available. Do not substitute another variant without making the change clear."
    },
    {
      "question": "SMS for browse?",
      "answer": "Only with an appropriate permitted use and contact policy. Email silence or an unopened message does not justify SMS."
    },
    {
      "question": "Measure browse success?",
      "answer": "Report associated cart and purchase rates, contribution and attribution overlap. Incrementality needs a suitable experimental design."
    },
    {
      "question": "Overlap with welcome?",
      "answer": "Choose one promotional owner when welcome and browse share an offer. Retain useful education only if it does not duplicate or contradict the active path."
    },
    {
      "question": "Fashion browse specifics?",
      "answer": "Use accurate fit information, licensed product-matched proof and a fresh size-specific destination check."
    },
    {
      "question": "B2B browse?",
      "answer": "Follow the business account contact policy. A product view alone does not authorize a rep message or a consumer discount."
    },
    {
      "question": "Audit frequency?",
      "answer": "Review after catalog, identity, permission, offer or integration changes; use a routine cadence appropriate to event volume."
    },
    {
      "question": "Shopify Email browse?",
      "answer": "Evaluate the current Shopify Messaging account workflow against identity, product content, eligibility and cancellation requirements. No capability exclusion is assumed here."
    },
    {
      "question": "Biggest browse mistake?",
      "answer": "Treating every view as strong intent or sending stale browse offers after the shopper has already entered checkout or purchased."
    }
  ],
  "toolReviews": [
    {
      "slug": "sequenzy",
      "paragraphs": [
        "For Sequenzy, assess how permitted browse events and product identifiers enter the proposed workflow.",
        "Test cart entry and purchase after enqueue, including a delayed state update.",
        "Review generated education copy against actual product facts before activation."
      ]
    },
    {
      "slug": "klaviyo",
      "paragraphs": [
        "For Klaviyo, assess event freshness, identity and selected-variant context in the account.",
        "Test missing product data and an unavailable option before enabling dynamic content.",
        "Check how browse and cart reports label shared order claims."
      ]
    },
    {
      "slug": "yotpo-email-sms",
      "paragraphs": [
        "This historical Yotpo Email & SMS identifier is retained for compatibility; it is not an active-channel recommendation.",
        "A separate review-content source needs evidence of current availability, rights and product matching.",
        "Test missing-review fallback and attribution rather than assuming a legacy email integration."
      ]
    },
    {
      "slug": "drip",
      "paragraphs": [
        "For Drip, evaluate the required branch inputs and cancellation behavior in a proposed workflow.",
        "Replay a duplicate view, cart entry and purchase to inspect state transitions.",
        "Document the operator responsible for event failures and conflicting offers."
      ]
    }
  ]
};
