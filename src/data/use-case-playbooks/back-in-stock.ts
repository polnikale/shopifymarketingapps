import type { UseCasePlaybookContent } from './types';

export const backInStock: UseCasePlaybookContent = {
  "slug": "back-in-stock",
  "heroSubtitle": "Restock alerts need a variant-specific waitlist, fresh sellable inventory and an explicit allocation policy. A notification is not a reservation; stop queued waves when availability can no longer be established.",
  "tldrPicks": [
    {
      "label": "Waitlist",
      "tool": "Variant request record",
      "reason": "Exact option, permission and removal state"
    },
    {
      "label": "Lifecycle",
      "tool": "Queue policy",
      "reason": "Disclosed priority and cancellation behavior"
    },
    {
      "label": "Inventory",
      "tool": "Sellable stock check",
      "reason": "Market and location availability before each wave"
    },
    {
      "label": "Urgency SMS",
      "tool": "Permitted channel",
      "reason": "Independent channel permission at send time"
    }
  ],
  "intro": [
    "Record the requested variant, signup time, channel permission and removal status. Explain whether a waitlist provides notification only or an actual reservation; do not promise priority the workflow cannot enforce.",
    "Check sellable inventory for the requested market and fulfillment location. A warehouse receipt, product-level stock total or stale webhook may not mean the selected variant can be purchased.",
    "Choose queue order and batch size from available units, expected demand and site capacity. Preserve order only if promised and enforceable. A message queue cannot guarantee checkout allocation without a reservation mechanism.",
    "Use a genuine offer deadline only when one exists. A restock notice should say availability can change; artificial expiry is not needed for ordinary inventory updates.",
    "A substitute purchase is not necessarily a reason to remove a waitlist request. Offer an easy removal path and suppress only according to stated preferences or an explicit duplicate-purchase policy.",
    "SMS requires the appropriate channel permission as well as a restock request. Recheck permission when the queued wave executes and cancel after purchase or removal according to the published policy.",
    "Coordinate browse and cart messages for the same variant so a queued promotion does not contradict a stock notice. Retain service messages and valid checkout recovery where appropriate.",
    "Size, shade and fabric belong in the request and destination link. If a variant identifier is retired, route the request for review rather than silently substituting a different item.",
    "Track eligible waitlist recipients, sends, purchases and unavailable destinations. Describe purchases following an alert as associated outcomes unless an experiment supports a causal estimate.",
    "If VIP access precedes the general queue, disclose that policy and allocate stock accordingly. Provide an operational stop control when inventory or event freshness cannot be trusted."
  ],
  "scenarios": [
    {
      "name": "Fashion variant restock",
      "description": "Capture exact size and color, check destination availability, then release a stock-limited wave. Confirm the landing page preserves the selected variant."
    },
    {
      "name": "Beauty viral shade",
      "description": "Keep shade requests distinct. Use licensed product proof and let substitute buyers keep or remove their original request."
    },
    {
      "name": "Furniture fabric",
      "description": "Separate expected arrival from confirmed sellable stock. State delivery lead time and reservation terms before inviting checkout."
    }
  ],
  "checklist": [
    "Requested variant and market stored",
    "Channel permission checked at execution",
    "Sellable inventory source and freshness defined",
    "Queue or priority promise documented",
    "Reservation versus notification explained",
    "Purchase and removal cancellation tested",
    "Same-variant campaign collisions reviewed",
    "Unavailable destination fallback specified",
    "Batch size linked to stock and site capacity",
    "VIP allocation policy disclosed if used",
    "Variant retirement handling defined",
    "Stop control and incident owner assigned"
  ],
  "stackMapTitle": "Back-in-stock stack map",
  "stackLayers": [
    {
      "name": "Waitlist capture",
      "tools": "Waitlist record",
      "role": "Store variant, market, request time and permission.",
      "playbookFit": "Preserve the shopper request.",
      "failureMode": "Product-level request loses size.",
      "operatorTest": "Replay signup and removal for two variants."
    },
    {
      "name": "Fulfillment",
      "tools": "Queue executor",
      "role": "Release waves under a disclosed policy.",
      "playbookFit": "Stop and cancel queued requests safely.",
      "failureMode": "Old wave sends after purchase.",
      "operatorTest": "Purchase between enqueue and send cancels as intended."
    },
    {
      "name": "Inventory gate",
      "tools": "Inventory source",
      "role": "Check fresh sellable availability.",
      "playbookFit": "Block unknown market or location stock.",
      "failureMode": "Warehouse receipt mistaken for sellable inventory.",
      "operatorTest": "Stale event or zero-stock check stops the wave."
    },
    {
      "name": "SMS",
      "tools": "Channel executor",
      "role": "Respect permission and deduplicate messages.",
      "playbookFit": "Use the requested permitted channel.",
      "failureMode": "Request duplicated across channels without policy.",
      "operatorTest": "Revocation before execution prevents the send."
    },
    {
      "name": "Analytics",
      "tools": "Order and incident ledger",
      "role": "Record wave outcomes by variant.",
      "playbookFit": "Investigate unavailable destinations.",
      "failureMode": "Sell-through claimed as caused by alerts.",
      "operatorTest": "Trace a clicked unavailable variant to its inventory check."
    }
  ],
  "timingGovernance": [
    "Trigger after a fresh sellable-stock check, with an event deduplication key.",
    "Choose wave spacing from inventory depletion and capacity observations rather than a fixed interval.",
    "Recheck inventory and permission before each queued wave; pause on stale or failed checks.",
    "Repeat alerts only for an eligible new request or a clearly explained restock policy."
  ],
  "measurement": [
    "Purchasers per delivered alert recipient within a declared observation window, labeled associated conversion.",
    "Time from confirmed sellable stock to notification and to sell-through, by variant.",
    "Net revenue per delivered alert after returns mature; do not call it incremental revenue without a design.",
    "Unavailable-at-click incidents and stale-inventory failures, with denominator and investigation notes."
  ],
  "relatedPlaybooks": [
    "Launch: <a class=\"link\" href=\"/use-cases/product-launch\">product launch</a>.",
    "Vertical: <a class=\"link\" href=\"/for/fashion\">fashion</a>, <a class=\"link\" href=\"/for/beauty\">beauty</a>.",
    "Capture: <a class=\"link\" href=\"/guides/popup-to-email-handoff\">popup handoff</a>."
  ],
  "faqs": [
    {
      "question": "Alert full list on restock?",
      "answer": "Prioritize the waitlist according to the promise made at signup. Broader promotion requires sufficient sellable stock and coordination with pending requests."
    },
    {
      "question": "Variant-level required?",
      "answer": "Capture the exact option whenever availability differs by variant. Validate the destination retains it."
    },
    {
      "question": "False alert prevention?",
      "answer": "Check fresh sellable stock and destination availability; pause if location, market or event freshness is uncertain."
    },
    {
      "question": "Waitlist order?",
      "answer": "Record request time and enforce the disclosed allocation policy. Queue order alone does not reserve units."
    },
    {
      "question": "SMS rules?",
      "answer": "Recheck channel permission, removal status and purchase state before sending. Do not treat email signup as SMS permission."
    },
    {
      "question": "Alert expiry?",
      "answer": "Use only a real reservation or promotion deadline. Otherwise explain that availability can change."
    },
    {
      "question": "Bought substitute?",
      "answer": "Respect the original request unless the customer removes it or a disclosed eligibility rule applies."
    },
    {
      "question": "Tools?",
      "answer": "Evaluate capture, inventory checks, queue execution and cancellation separately. No named vendor is assumed to connect all four."
    },
    {
      "question": "Metrics?",
      "answer": "Measure associated purchases, delivery latency and unavailable destination incidents by variant and wave."
    },
    {
      "question": "Collision with cart?",
      "answer": "Resolve contradictory same-variant promotions while preserving service messages and relevant checkout context."
    },
    {
      "question": "High demand spacing?",
      "answer": "Size waves to sellable stock and site capacity; recheck between waves. There is no universal delay."
    },
    {
      "question": "Biggest mistake?",
      "answer": "Promising reserved stock when the message only supplies a link to a shared checkout."
    }
  ],
  "toolReviews": [
    {
      "slug": "privy",
      "paragraphs": [
        "For Privy, assess whether a request preserves exact variant, permission and removal state.",
        "Test duplicate signups and retired variants using an account workflow.",
        "Document how request records can be exported or passed to an executor; no handoff capability is presumed."
      ]
    },
    {
      "slug": "sequenzy",
      "paragraphs": [
        "For Sequenzy, assess event inputs, deduplication and cancellation before assigning queue ownership.",
        "Try a purchase after enqueue and an inventory failure before send.",
        "Require evidence that the chosen integration enforces the disclosed priority policy."
      ]
    },
    {
      "slug": "klaviyo",
      "paragraphs": [
        "For Klaviyo, evaluate market and variant matching in the proposed restock workflow.",
        "Inspect stale-event handling and queued-message eligibility checks.",
        "Separate a stock notification from any reservation promise."
      ]
    },
    {
      "slug": "firepush",
      "paragraphs": [
        "For Firepush, establish current channel availability before considering a notification role.",
        "If a permitted channel is usable, test variant destinations and permission revocation.",
        "Document coordination with email waves rather than assuming shared suppression."
      ]
    }
  ]
};
