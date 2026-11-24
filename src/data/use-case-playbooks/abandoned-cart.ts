import type { UseCasePlaybookContent } from './types';

export const abandonedCart: UseCasePlaybookContent = {
  "slug": "abandoned-cart",
  "heroSubtitle": "Design cart recovery around demonstrated checkout events, current permission and purchase exits. Assign one promotional queue owner and test handoffs before combining email, SMS, reviews or loyalty.",
  "tldrPicks": [
    {
      "label": "Starting point",
      "tool": "Existing Shopify setup",
      "reason": "Demonstrate checkout entry and purchase exit before adding a sender"
    },
    {
      "label": "Integration gate",
      "tool": "Candidate lifecycle sender",
      "reason": "Prove event delivery, recoverable links and queue cancellation"
    },
    {
      "label": "SMS gate",
      "tool": "Eligible SMS provider",
      "reason": "Use permission and purchase state, not unopened email, to assess eligibility"
    },
    {
      "label": "Creative test",
      "tool": "Approved product content",
      "reason": "Verify review rights and SKU relevance before including proof"
    }
  ],
  "intro": [
    "First distinguish a cart event from an abandoned checkout. Record what the installed integration actually emits, how a permitted customer is identified and whether a valid recovery link survives price or variant changes. An anonymous cart is not automatically a contactable customer.",
    "Choose delays using observed checkout-to-purchase intervals, product consideration and the recipient time zone. Start with a documented hypothesis and compare alternatives. No universal one-hour, four-hour or next-day schedule is established by this playbook.",
    "Before each queued promotion, recheck purchase completion and recipient eligibility. Exercise delayed and duplicated order events in a test account. Record cancellation latency and the fallback when the receiving sender cannot cancel a queued message.",
    "Check variant availability and price as close to sending as the integration permits. If live data is unavailable, avoid availability promises and use a link that lets the shopper inspect current options. Do not silently swap a personalized or selected variant.",
    "Base any incentive on expected contribution after product, fulfillment, returns and messaging cost. Cart value alone does not determine margin. Compare a no-incentive reminder with a policy-approved offer; do not infer deliberate abandonment from recovery rate alone.",
    "Create purpose-specific exclusion rules. A completed purchase exits its obsolete recovery queue; a recent unrelated purchase, trade account or subscription does not automatically invalidate a new cart. Validate each exclusion against the actual order and account context.",
    "Reconcile existing welcome and popup offers by code, expiry and redemption state. If the integrations cannot share that state reliably, assign the offer to one flow or use a reminder without a second incentive. Two identical codes do not necessarily stack; test the actual checkout behavior.",
    "Consider SMS only where current channel permission, sending-time rules and frequency policy permit it. An unopened email does not prove the shopper ignored it and is not permission for a text. Test incremental value against email-only where the sample can support a comparison.",
    "Use approved product information or relevant reviews only when usage rights, moderation and variant relevance are established. Demonstrate the data feed and template fallback; no automatic review-to-sender integration is assumed.",
    "If loyalty information is available, verify enrollment and balance freshness. Omit the module when state is unknown. A points balance must not be presented as a guaranteed redeemable discount without checking program terms.",
    "For subscriptions, distinguish a duplicate recurring item from an intentional one-time addition. Use current subscription and order state where available; otherwise offer a management or support path rather than inferring duplication from SKU alone.",
    "During sales, test current price, offer expiry, stock fallback and queued-message cancellation again. Keep a named operator responsible for pausing the flow when these checks fail. Reconcile attributed orders with Shopify and finance before reporting results."
  ],
  "scenarios": [
    {
      "name": "Fashion variant cart",
      "description": "Confirm selected size and current options; use approved fit guidance. If unavailable, link to current options without promising a substitute or holding inventory."
    },
    {
      "name": "Beauty replenishment cart",
      "description": "Distinguish one-time purchase from an active recurring order. Use declared preferences and approved usage guidance; do not infer depletion."
    },
    {
      "name": "High-AOV sectional",
      "description": "Offer dimensions, delivery terms and a consultation path. Use measured consideration intervals and actual financing policies before testing an incentive."
    },
    {
      "name": "POD personalized cart",
      "description": "Verify preview accuracy and whether the design can still be resumed. Model contribution after production and discount before presenting an offer."
    },
    {
      "name": "B2B trade account",
      "description": "Check account approval, MOQ and rep ownership. Choose a service follow-up or permitted promotion based on the account process rather than blanket suppression."
    },
    {
      "name": "Subscription box add-on",
      "description": "Check whether the cart is an intentional add-on, replacement or duplicate recurring item. Provide a management route when subscription state is unclear."
    }
  ],
  "checklist": [
    "Document cart versus checkout entry event and contact identity",
    "Test recoverable links on mobile and after price changes",
    "Recheck permission and purchase status before each send",
    "Measure queue cancellation latency under delayed order events",
    "Reconcile popup and welcome offer validity and redemption",
    "Define inventory freshness and unavailable-item fallback",
    "Check review rights and template fallback before adding proof",
    "Select SMS recipients by eligibility, never email opens alone",
    "Apply recipient sending-time and frequency rules",
    "Document offer contribution and maximum exposure",
    "Size any randomized comparison for a defined outcome and uncertainty",
    "Reconcile distinct recovered orders and costs with finance"
  ],
  "stackMapTitle": "Six-layer abandoned cart stack map",
  "stackLayers": [
    {
      "name": "Offer state",
      "tools": "Existing capture and checkout systems",
      "role": "Reconcile code validity and redemption.",
      "playbookFit": "Use one offer owner if state cannot be shared.",
      "failureMode": "Conflicting or expired offers.",
      "operatorTest": "Exercise existing-code and expired-code checkouts."
    },
    {
      "name": "Lifecycle execution",
      "tools": "Sender that passes integration tests",
      "role": "Own one recovery queue and purchase exits.",
      "playbookFit": "Demonstrate idempotent entry and cancellation.",
      "failureMode": "Duplicate events or stale queued promotions.",
      "operatorTest": "Replay an entry event and complete an order while queued."
    },
    {
      "name": "Catalog context",
      "tools": "Shopify and verified integration",
      "role": "Provide current variant and price context.",
      "playbookFit": "Avoid availability promises when freshness is unknown.",
      "failureMode": "Stale price or unavailable selected variant.",
      "operatorTest": "Change price and stock between entry and send."
    },
    {
      "name": "SMS eligibility",
      "tools": "Verified SMS provider",
      "role": "Apply current permission and sending policy.",
      "playbookFit": "Compare with email-only when measurement is feasible.",
      "failureMode": "Treating an unopened email as permission.",
      "operatorTest": "Opt out during a queued delay and confirm cancellation."
    },
    {
      "name": "Product proof",
      "tools": "Approved content and verified review feed",
      "role": "Provide relevant, authorized product information.",
      "playbookFit": "Test proof against an appropriate comparison.",
      "failureMode": "Wrong SKU, missing rights or broken dynamic module.",
      "operatorTest": "Render missing-review and changed-variant cases."
    },
    {
      "name": "Measurement",
      "tools": "Shopify order ledger and finance",
      "role": "Deduplicate orders and reconcile contribution.",
      "playbookFit": "Report attribution separately from randomized estimates.",
      "failureMode": "Counting the same order in multiple channels.",
      "operatorTest": "Reconcile order IDs, refunds and message costs."
    }
  ],
  "timingGovernance": [
    "Define the abandonment event and observation window before choosing delays.",
    "Use checkout-to-order distributions and recipient time zones to propose a schedule.",
    "Recheck purchase, permission, offer and catalog state after every delay.",
    "Do not branch SMS on unopened email; use eligible intent and a tested contact policy.",
    "Retest sale changes and pause recovery when expiry or cancellation checks fail."
  ],
  "measurement": [
    "Primary: recovered sales before discounts and returns, less discounts, returns and matched product, fulfillment and messaging costs gives contribution in currency. Recovery rate multiplied by a margin percentage is not a currency contribution.",
    "Report distinct recovered orders per eligible abandoned checkout with a stated observation window; deduplicate channels.",
    "Compare randomized groups only when sample size, baseline rate and minimum useful effect justify the design; report uncertainty and contamination. No fixed holdout percentage guarantees a reliable estimate.",
    "Monitor unsubscribe, complaints, offer cost and cancellations. A recovery-rate increase with lower contribution warrants investigation, not a causal claim about shopper intent."
  ],
  "relatedPlaybooks": [
    "Upstream: <a class=\"link\" href=\"/use-cases/browse-abandonment\">browse abandonment</a> — coordinate intent and offer priority with cart recovery.",
    "Governance: <a class=\"link\" href=\"/use-cases/discount-strategy\">discount strategy</a>, <a class=\"link\" href=\"/guides/cross-channel-coordination\">cross-channel coordination</a>.",
    "Vertical: <a class=\"link\" href=\"/for/fashion\">fashion</a>, <a class=\"link\" href=\"/for/high-aov\">high-AOV</a> cart variants."
  ],
  "faqs": [
    {
      "question": "Best stack for Shopify cart recovery?",
      "answer": "Use the existing Shopify setup as a starting point. Add a sender only after demonstrating required events, purchase exits, permissions and recovery links; no universal best stack is established."
    },
    {
      "question": "When should cart recovery email fire?",
      "answer": "Choose delays from observed purchase intervals and recipient time zones, then test a documented schedule. Recheck eligibility and purchase state after each delay."
    },
    {
      "question": "Should cart recovery always discount?",
      "answer": "No. Compare a useful reminder with a policy-approved offer and measure contribution after variable costs."
    },
    {
      "question": "How prevent popup + cart double discount?",
      "answer": "Check code validity, expiry and redemption. If state sharing is unreliable, keep one offer owner or omit a second incentive."
    },
    {
      "question": "SMS cart recovery rules?",
      "answer": "Require current SMS eligibility, sending-time and frequency checks. Unopened email is not evidence of inattention or SMS permission."
    },
    {
      "question": "Out-of-stock cart items?",
      "answer": "Check current options and avoid stock promises when data is stale. Link to current choices; do not silently substitute selected variants."
    },
    {
      "question": "Cart vs welcome overlap?",
      "answer": "Assign priority by purpose and current state. Avoid duplicate incentives without blocking necessary service messages."
    },
    {
      "question": "Measure cart recovery how?",
      "answer": "Reconcile distinct orders and contribution with finance. Separate attribution from any adequately powered randomized estimate."
    },
    {
      "question": "Shopify Email enough?",
      "answer": "Assess the exact entry event, purchase exit, permission and offer rules available in your Shopify setup. Shopify Email should not be rejected on an unsupported blanket capability claim; add another tool only for a demonstrated gap."
    },
    {
      "question": "B2B cart recovery?",
      "answer": "Follow account approval, MOQ and rep policy; trade status alone is not a blanket exclusion."
    },
    {
      "question": "Subscription cart abandon?",
      "answer": "Check whether the item is a duplicate recurring order or an intentional add-on. Use a management path if state is unknown."
    },
    {
      "question": "Audit frequency?",
      "answer": "Review after catalog, offer, integration or subscription changes and on a cadence matched to flow risk."
    }
  ],
  "toolReviews": [
    {
      "slug": "sequenzy",
      "paragraphs": [
        "Treat sequenzy as an evaluation candidate, not an established owner of this workflow.",
        "Demonstrate checkout events, consent updates and purchase exits using the proposed integration. Record unsupported requirements and choose a fallback.",
        "Confirm current plan, market eligibility and total cost before enabling sends. No completed comparative test is reported here."
      ]
    },
    {
      "slug": "klaviyo",
      "paragraphs": [
        "Treat klaviyo as an evaluation candidate, not an established owner of this workflow.",
        "Demonstrate checkout events, consent updates and purchase exits using the proposed integration. Record unsupported requirements and choose a fallback.",
        "Confirm current plan, market eligibility and total cost before enabling sends. No completed comparative test is reported here."
      ]
    },
    {
      "slug": "postscript",
      "paragraphs": [
        "Treat postscript as an evaluation candidate, not an established owner of this workflow.",
        "Demonstrate checkout events, consent updates and purchase exits using the proposed integration. Record unsupported requirements and choose a fallback.",
        "Confirm current plan, market eligibility and total cost before enabling sends. No completed comparative test is reported here."
      ]
    },
    {
      "slug": "privy",
      "paragraphs": [
        "Treat privy as an evaluation candidate, not an established owner of this workflow.",
        "Demonstrate checkout events, consent updates and purchase exits using the proposed integration. Record unsupported requirements and choose a fallback.",
        "Confirm current plan, market eligibility and total cost before enabling sends. No completed comparative test is reported here."
      ]
    },
    {
      "slug": "yotpo-email-sms",
      "paragraphs": [
        "Yotpo Email & SMS is decommissioned; it is not a current sending recommendation. Reviews require a separate verified product and integration.",
        "Demonstrate checkout events, consent updates and purchase exits using the proposed integration. Record unsupported requirements and choose a fallback.",
        "Confirm current plan, market eligibility and total cost before enabling sends. No completed comparative test is reported here."
      ]
    }
  ]
};
