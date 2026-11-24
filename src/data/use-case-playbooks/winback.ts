import type { UseCasePlaybookContent } from './types';

export const winback: UseCasePlaybookContent = {
  "slug": "winback",
  "heroSubtitle": "Winback owns a renewed invitation after an expected customer relationship has stalled. Diagnose lapse, coordinate with replenishment and support, and release only messages whose audience, permission and next action remain valid.",
  "tldrPicks": [
    {
      "label": "Lifecycle",
      "tool": "Sequenzy",
      "reason": "Candidate for queued cancellation rehearsal"
    },
    {
      "label": "Segmentation",
      "tool": "Klaviyo",
      "reason": "Candidate for category cohort evaluation"
    },
    {
      "label": "Workflows",
      "tool": "Drip",
      "reason": "Candidate for ownership and retry exercises"
    },
    {
      "label": "Channel rehearsal",
      "tool": "Omnisend",
      "reason": "Candidate for permission and contact coordination"
    }
  ],
  "intro": [
    "An inactive order history does not explain why a customer stopped buying. A completed gift purchase, a durable product, an unresolved delivery problem and a missed consumable reorder need different actions. The retention owner defines which relationship is plausibly stalled before enrolling a customer.",
    "Derive candidate lapse windows from category and customer reorder distributions, allowing for quantity, season and delivery date. Mark uncertain cases for review. A lapse classification is a working hypothesis, not a universal number of days since an order.",
    "Choose the first useful invitation from the reason for return: relevant new availability, updated product information, an answer to a prior objection or an eligible benefit. Offer depth follows a finance-approved hypothesis; past coupon redemption describes behavior but does not prove price caused the lapse.",
    "Preserve the customer relationship at the time of lapse without treating an old VIP flag as current entitlement. Check present eligibility, benefit capacity and earned rights before promising access or points. An account owner can handle a personal consultation when that is the useful next step.",
    "Replenishment owns an expected next consumable order; subscription service owns an active subscription. Winback waits for their recorded outcome instead of running a competing timer. Support owns unresolved complaints and decides when service resolution makes a renewed invitation appropriate.",
    "SMS requires separately recorded permission, a relevant invitation and coordinated contact pressure. High historical spend does not supply permission. Email non-opens are not a reliable sign of silence and must not start a text branch.",
    "During a seasonal campaign, assign one owner to the next offer and reconcile existing terms. An organic seasonal return can resemble winback success; define a comparison before attributing the return to automation.",
    "When mentioning earned benefits, obtain a current balance and usable redemption path. If the balance feed is stale, route the account to repair or omit the numeric promise. Explain existing rights even when a discretionary new offer is paused.",
    "Before each dispatch, refresh purchases, subscription changes, support status, permission and competing journey ownership. A new order cancels queued winback promotions and transfers responsibility to post-purchase. A retry or identity merge must not restart the series.",
    "Measure reactivation with a defined qualifying order and return window, then reconcile refunds and variable costs. If withholding an optional invitation is appropriate, design a randomized comparison with a stated allocation unit and sample rationale. No fixed share of revenue is assumed incremental.",
    "Use category context without inventing a need: a new shade may matter to a previous beauty buyer, while a discontinued consumable may require an alternative discussion. A gift buyer can choose future gift updates rather than be permanently excluded or forced into self-use messaging.",
    "Suppression needs a reason, owner and recovery condition. A resolved support case or corrected identity can return for eligibility review; a marketing opt-out cannot be bypassed by a lapse timer. Review incidents and category assumptions when product or customer behavior changes."
  ],
  "scenarios": [
    {
      "name": "Fashion seasonal",
      "description": "Seasonal buyer → check relevant new collection and availability → assign the seasonal campaign or winback owner, with one eligible offer."
    },
    {
      "name": "Beauty routine lapse",
      "description": "Routine buyer → distinguish expected depletion from a genuine lapse → let replenishment finish or record its outcome before a renewed invitation."
    },
    {
      "name": "Supplement compliance",
      "description": "Supplement buyer → approved product education addressing the recorded question → suppress conflicting subscription prompts and avoid inferred health needs."
    },
    {
      "name": "Former VIP jewelry",
      "description": "Former jewelry VIP → verify current access and consultation capacity → offer an appropriate appointment without inventing continued tier rights."
    },
    {
      "name": "Pet food lapsed",
      "description": "Pet food buyer → use confirmed profile and purchase quantity to review a missed reorder → ask for updated preferences if usage is uncertain."
    },
    {
      "name": "POD design lapsed",
      "description": "Design buyer → notify relevant new artwork only if permission and interest remain valid → use contribution margin to decide whether any incentive is viable."
    }
  ],
  "checklist": [
    "Define category and customer-specific lapse evidence",
    "Record which replenishment or subscription owner must finish first",
    "Offer gift buyers a relevant preference path rather than assume self-use",
    "Verify current VIP benefits and earned rights",
    "Give each invitation a useful action and stop event",
    "Approve product-relevant proof assets before queuing",
    "Support holds have owners and resolution conditions",
    "Separate opt-out suppression from recoverable data or service holds",
    "Seasonal campaigns and winback share one offer owner",
    "SMS requires separate permission and purpose, not email silence",
    "Predefine comparison eligibility and sample rationale where testing is appropriate",
    "Reconcile reactivation orders, refunds, incentive and service costs"
  ],
  "stackMapTitle": "Winback across the marketing stack",
  "stackLayers": [
    {
      "name": "Segmentation",
      "tools": "Cohort analysis system",
      "role": "Retention analyst classifies a plausible lapse using reorder, category and customer context.",
      "playbookFit": "Store the classification basis and uncertainty; route gifts and durable goods to relevant choices.",
      "failureMode": "A fixed inactivity timer enrolls an active consumable or subscription buyer.",
      "operatorTest": "Proposed exercise: compare a bulk purchase, active subscription and seasonal gift history; inspect distinct decisions."
    },
    {
      "name": "Lifecycle execution",
      "tools": "Lifecycle system under evaluation",
      "role": "Lifecycle owner maintains one next invitation and checks current state at dispatch.",
      "playbookFit": "Cancel queued promotions after purchase and hand off to post-purchase ownership.",
      "failureMode": "A delayed purchase event permits another winback coupon.",
      "operatorTest": "Proposed exercise: purchase between queue entry and send, then replay the event; verify cancellation without reenrollment."
    },
    {
      "name": "Proof layer",
      "tools": "Approved content library",
      "role": "Content owner supplies approved, available product evidence addressing the return question.",
      "playbookFit": "Fallback to accurate education when matching evidence or inventory is unavailable.",
      "failureMode": "An unrelated review is used as proof that a customer should return.",
      "operatorTest": "Proposed exercise: remove a product before dispatch and inspect content fallback and link destination."
    },
    {
      "name": "Benefit acknowledgment",
      "tools": "Benefits ledger",
      "role": "Benefits owner validates earned rights, current balance and redemption availability.",
      "playbookFit": "Repair stale balance data before promising a quantity; keep service explanations separate from new offers.",
      "failureMode": "An old tier flag promises access the customer cannot redeem.",
      "operatorTest": "Proposed exercise: change tier or balance while queued; inspect the message and actual redemption path."
    },
    {
      "name": "Channel coordination",
      "tools": "Channel dispatch system",
      "role": "Channel owner checks permission provenance, preferences and shared contact pressure.",
      "playbookFit": "Select a relevant permitted channel and cancel after revocation or purchase.",
      "failureMode": "A valuable customer receives SMS because an email was not opened.",
      "operatorTest": "Proposed exercise: revoke SMS permission after queue entry; verify no dispatch and retain the audit reason."
    },
    {
      "name": "Analytics",
      "tools": "Order ledger and experiment analysis",
      "role": "Analyst defines eligible lapse cohorts and reconciles qualifying orders to net contribution.",
      "playbookFit": "Use a planned comparison for causal questions; report uncertainty and competing campaign exposure.",
      "failureMode": "Attributed revenue or a never-lapsed cohort is called causal lift.",
      "operatorTest": "Proposed exercise: reconcile returns and cancellations in a cohort export before interpreting reactivation."
    }
  ],
  "timingGovernance": [
    "Enrollment follows a documented category/customer lapse hypothesis after replenishment and subscription ownership checks.",
    "Space invitations around unresolved questions and buying latency; refresh state before each dispatch and stop on completed action.",
    "Seasonal offer ownership decides whether to pause, replace or coordinate a queued invitation.",
    "Review inactivity with permission and delivery evidence; recoverable service/data holds need a repair path, while opted-out contacts remain suppressed."
  ],
  "measurement": [
    "Reactivation rate uses a qualifying order, eligible cohort and preselected return window; show category and prior relationship separately.",
    "Net contribution subtracts incentives, refunds and variable fulfillment or service costs; reconcile against the order ledger.",
    "Track subsequent repeat orders over a defined follow-up window; comparisons to never-lapsed buyers are descriptive and subject to selection differences.",
    "Where appropriate, design randomized withholding of optional invitations with stated unit, allocation and sample rationale; report uncertainty rather than a universal lift threshold."
  ],
  "relatedPlaybooks": [
    "Before winback: <a class=\"link\" href=\"/use-cases/replenishment\">replenishment</a> and <a class=\"link\" href=\"/use-cases/vip-segments\">VIP segments</a>.",
    "Governance: <a class=\"link\" href=\"/use-cases/discount-strategy\">discount strategy</a>.",
    "Peak: <a class=\"link\" href=\"/guides/seasonal-campaigns\">seasonal campaigns</a>."
  ],
  "faqs": [
    {
      "question": "Best stack for Shopify winback?",
      "answer": "Evaluate category classification, competing journey ownership, queued cancellation and permission recovery in the actual setup. Named tools are candidates for exercises, not a verified stack."
    },
    {
      "question": "Should winback lead with discount?",
      "answer": "Choose a useful reason to return first. Test an eligible incentive only when its cost and audience hypothesis are documented; no fixed third-email rule applies."
    },
    {
      "question": "Winback vs replenishment conflict?",
      "answer": "Let replenishment or subscription service own an expected reorder. Winback begins only after a recorded handoff or evidence that a different invitation is appropriate."
    },
    {
      "question": "Lapse window by category?",
      "answer": "Use actual reorder distributions, quantity, delivery and seasonality. Review uncertain durable-product or gift cases rather than assign universal category days."
    },
    {
      "question": "Winback during BFCM?",
      "answer": "Reconcile terms and contact pressure under one seasonal offer owner; pause or replace conflicting messages before dispatch."
    },
    {
      "question": "Former VIP winback?",
      "answer": "Verify current benefits and earned rights. A relevant consultation or access invitation may be useful; a historical VIP label alone cannot promise entitlement."
    },
    {
      "question": "SMS winback?",
      "answer": "Require separate permission and a relevant action. Non-opens and historical spend do not establish SMS eligibility."
    },
    {
      "question": "Holdout testing winback?",
      "answer": "Define an appropriate optional-message comparison, allocation unit, sample needs and observation window before enrollment. Interpret uncertainty and margin rather than impose fixed percentages."
    },
    {
      "question": "Gift buyer winback?",
      "answer": "Ask whether future gift updates are useful and honor preferences. A completed gift purchase does not establish an ongoing self-use reorder cycle."
    },
    {
      "question": "Unengaged lapsed?",
      "answer": "Investigate delivery, permission and relevance. Repair eligible data/service holds with an owner; do not bypass opt-outs or use an inactivity cutoff as permission."
    },
    {
      "question": "Metrics for winback?",
      "answer": "Use cohort reactivation, net contribution, later repeat orders and channel complaints with explicit windows and denominators. Distinguish attribution from causal estimates."
    },
    {
      "question": "Biggest winback mistake?",
      "answer": "Treating every inactive buyer as the same problem: active subscriptions, unresolved support cases, gifts and durable purchases require different ownership and next actions."
    }
  ],
  "toolReviews": [
    {
      "slug": "sequenzy",
      "paragraphs": [
        "Evaluate Sequenzy with a category-lapse fixture and a concurrent replenishment journey.",
        "Proposed exercise: queue an invitation, then change purchase, support or permission state. Inspect dispatch cancellation, the next owner and the stored reason.",
        "Record the actual setup, manual interventions and unresolved failures. No exercise was run here; these are selection criteria rather than claims of supplier features or superiority."
      ]
    },
    {
      "slug": "klaviyo",
      "paragraphs": [
        "Evaluate Klaviyo with bulk orders, gifts and seasonal histories before accepting an exported lapse segment.",
        "Proposed exercise: queue an invitation, then change purchase, support or permission state. Inspect dispatch cancellation, the next owner and the stored reason.",
        "Record the actual setup, manual interventions and unresolved failures. No exercise was run here; these are selection criteria rather than claims of supplier features or superiority."
      ]
    },
    {
      "slug": "drip",
      "paragraphs": [
        "Evaluate Drip with a held support case, a replayed event and a named recovery condition.",
        "Proposed exercise: queue an invitation, then change purchase, support or permission state. Inspect dispatch cancellation, the next owner and the stored reason.",
        "Record the actual setup, manual interventions and unresolved failures. No exercise was run here; these are selection criteria rather than claims of supplier features or superiority."
      ]
    },
    {
      "slug": "omnisend",
      "paragraphs": [
        "Evaluate Omnisend with separate email and SMS permission plus a seasonal offer collision.",
        "Proposed exercise: queue an invitation, then change purchase, support or permission state. Inspect dispatch cancellation, the next owner and the stored reason.",
        "Record the actual setup, manual interventions and unresolved failures. No exercise was run here; these are selection criteria rather than claims of supplier features or superiority."
      ]
    }
  ]
};
