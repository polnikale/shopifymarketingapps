import type { UseCasePlaybookContent } from './types';

export const welcomeSeries: UseCasePlaybookContent = {
  "slug": "welcome-series",
  "heroSubtitle": "Welcome owns the handoff from a recorded subscription promise to a relevant next action. Establish source, channel permission and customer state before selecting education, offer delivery or a service handoff.",
  "tldrPicks": [
    {
      "label": "Lifecycle",
      "tool": "Sequenzy",
      "reason": "Candidate for a source and cancellation exercise"
    },
    {
      "label": "Capture",
      "tool": "Privy",
      "reason": "Candidate for permission and promise handoff checks"
    },
    {
      "label": "Identity rehearsal",
      "tool": "Klaviyo",
      "reason": "Candidate for identity and catalog branch evaluation"
    },
    {
      "label": "Launch rehearsal",
      "tool": "Omnisend",
      "reason": "Candidate for a constrained launch rehearsal"
    }
  ],
  "intro": [
    "A welcome starts with a promise: a waitlist update, a guide, an account introduction or an offer. Capture operations records that promise, source identifier, collection interest, channel permission status and timestamp, and transfers them with a stable subscriber identifier. Lifecycle operations acknowledges receipt; a missing field enters a repair queue rather than an invented source branch.",
    "First purchase is one possible objective. An existing customer requesting a guide still needs the guide, while a wholesale applicant needs an application update. Resolve identity and order history before choosing promotional eligibility; do not discard promised material merely because a purchase happened.",
    "The lifecycle owner maintains a branch table keyed by promise and customer state. Each row names the next useful action, the offer already delivered onsite, the system allowed to dispatch it and the event that ends the branch. A launch change requires reviewing affected rows and queued messages, not rebuilding unrelated journeys.",
    "Capture and lifecycle teams reconcile submitted, accepted, rejected and duplicated events. Replay a delayed handoff using the original event identifier so a retry cannot create another coupon or sequence. Record the permission source separately from acquisition attribution; a campaign tag alone is not permission for another channel.",
    "For a product-page signup, answer the unresolved purchase question with relevant sizing, compatibility or usage material. Use approved review assets only when product match, reuse permission and availability are known. A proof block is a content hypothesis to evaluate, not evidence that it beats an offer.",
    "SMS needs its own valid recorded permission and a useful channel-specific purpose. Email opens are unreliable evidence of attention and do not create SMS eligibility. Coordinate channel schedules against preferences, recent sends and completed actions; a non-open must not trigger escalation.",
    "Loyalty information belongs here when it fulfills the signup promise or explains an existing entitlement. Otherwise route the subscriber toward the requested product or content first. A first-time buyer and an enrolled returning member need different explanations, not a universal ban on loyalty.",
    "At dispatch, refresh purchase, cart recovery, subscription, support and suppression state. A purchase cancels queued acquisition promotions and hands off to post-purchase ownership. An active cart can own the sales prompt while welcome still delivers requested non-promotional content through an agreed priority rule.",
    "Define a source cohort, qualifying order, observation window and margin calculation before evaluating purchase outcomes. Select the window from the buying cycle and delayed-order coverage. Where random withholding is appropriate, plan allocation and sample needs; preserve essential promised communications in both arms.",
    "Offer governance tracks the promise already displayed, redemption and eligibility across capture, welcome and cart. If the same person has multiple identities, resolve the collision before issuing a new code. Finance owns the allowable incentive cost; lifecycle owns checking that rule before every queued offer.",
    "Dispatch when identity, permission and promised content are ready. Choose subsequent spacing around the next unresolved question, campaign pressure and purchase latency. Set a monitored service target for the handoff and investigate missed promises rather than declaring a universal minute-based conversion rule.",
    "Review when capture forms, identity mapping, catalog, subscription rules or offer terms change. Keep a named incident owner for missing handoffs, duplicate entries and stale queued offers. Resume a held journey only after the relevant state is repaired and the original promise remains useful."
  ],
  "scenarios": [
    {
      "name": "Fashion drop waitlist",
      "description": "Waitlist source → acknowledge the requested notification → retain launch ownership separately. Check membership before a queued sales prompt; do not promise a waitlist position without a reservation system."
    },
    {
      "name": "Beauty routine quiz",
      "description": "Quiz source → carry the submitted concern and content permission → deliver the requested routine guide. Missing answers enter a repair path; no sensitive conclusion is inferred from clicks."
    },
    {
      "name": "Supplement product page",
      "description": "Product interest → explain approved usage and compatibility → check order and subscription state before another sales prompt. A new subscription transfers the next action to service or replenishment."
    },
    {
      "name": "High-AOV consultation",
      "description": "Consultation request → deliver booking instructions and assign a service owner. Pause automated purchase prompts while a consultation is active; resume only with its recorded outcome."
    },
    {
      "name": "POD viral traffic",
      "description": "Design waitlist → confirm the chosen design → send availability updates from the launch owner. If the variant is cancelled, explain alternatives rather than continuing a stale incentive."
    },
    {
      "name": "B2B hybrid store",
      "description": "Wholesale application → application acknowledgement and approval owner. Keep consumer offers separate; an approved business account receives account-specific onboarding."
    }
  ],
  "checklist": [
    "Every capture promise has a source identifier and receiving owner",
    "Reconcile capture submissions against accepted lifecycle events",
    "Channel permission and its source remain separate from attribution tags",
    "Re-subscriptions preserve promised content while rechecking offer eligibility",
    "Purchase events cancel queued first-order promotions before dispatch",
    "Track onsite offer delivery and redemption before issuing another incentive",
    "Proof assets have product relevance and approved reuse",
    "SMS eligibility never depends on an email non-open",
    "Active cart and support owners resolve competing next actions",
    "Identity merges and event retries cannot duplicate enrollment",
    "Preferences and unsubscribe actions update dispatch suppression",
    "Report missing handoffs and cohort outcomes with a defined order window"
  ],
  "stackMapTitle": "Five-layer welcome stack map",
  "stackLayers": [
    {
      "name": "Capture handoff",
      "tools": "Capture system under evaluation",
      "role": "Capture owner transfers promise, source and permission provenance with an idempotent event key.",
      "playbookFit": "Receiver acknowledges the source branch and routes missing fields to repair.",
      "failureMode": "Retry creates a duplicate enrollment or a source tag substitutes for permission.",
      "operatorTest": "Proposed exercise: replay a signup and a delayed retry; inspect one enrollment and a visible repair outcome."
    },
    {
      "name": "Lifecycle execution",
      "tools": "Lifecycle system under evaluation",
      "role": "Lifecycle owner chooses the next action using identity, order and offer state.",
      "playbookFit": "Refresh state when scheduling and again at dispatch; cancel queued promotions on purchase.",
      "failureMode": "A purchase between queue entry and send leaves a first-order coupon scheduled.",
      "operatorTest": "Proposed exercise: place an order after queuing; verify cancellation and post-purchase handoff."
    },
    {
      "name": "Proof selection",
      "tools": "Approved content library",
      "role": "Content owner supplies approved evidence relevant to the requested product question.",
      "playbookFit": "If matching material is unavailable, use accurate education rather than unrelated endorsements.",
      "failureMode": "An unavailable SKU or unapproved review appears in a queued message.",
      "operatorTest": "Proposed exercise: withdraw a proof asset before dispatch and inspect the fallback."
    },
    {
      "name": "Channel coordination",
      "tools": "Channel dispatch system under evaluation",
      "role": "Channel owner validates separate permission, preferences and shared contact pressure.",
      "playbookFit": "Choose SMS for an appropriate promised action; coordinate with email and cart ownership.",
      "failureMode": "An email non-open becomes a reason to send an unrequested text.",
      "operatorTest": "Proposed exercise: an unopened email alone must leave SMS ineligible; test revocation before send."
    },
    {
      "name": "Measurement",
      "tools": "Order ledger and cohort analysis",
      "role": "Analyst joins source cohorts to deduplicated orders, refunds and incentive costs.",
      "playbookFit": "Define the buying window and eligible comparison before enrollment begins.",
      "failureMode": "Last-click attributed revenue is presented as incremental margin.",
      "operatorTest": "Proposed exercise: reconcile cohort orders to the ledger and distinguish descriptive from randomized results."
    }
  ],
  "timingGovernance": [
    "Fulfill the recorded promise after permission and identity validation; monitor an explicitly owned handoff target.",
    "Schedule education when it answers an unresolved question; stop redundant touches after completion.",
    "Before any queued promotion, refresh purchase, support, cart and offer state; cancellation must reach the dispatch queue.",
    "SMS follows its own permission and relevance checks, never a timer based on unopened email.",
    "During a sale, reconcile offer terms and contact pressure before releasing held messages."
  ],
  "measurement": [
    "Define first-purchase rate among eligible new buyers by source and a preselected buying window; returning buyers remain a separate cohort.",
    "Report unsubscribe, complaint and missing-handoff rates with denominators by permission source; investigate changes rather than impose invented thresholds.",
    "Calculate margin after discounts, refunds and variable service costs; show full-price and incentivized orders separately.",
    "If testing incremental value, specify randomization unit, allocation, essential-message treatment and uncertainty; attributed revenue alone does not answer that question."
  ],
  "relatedPlaybooks": [
    "Next: <a class=\"link\" href=\"/use-cases/post-purchase\">post-purchase education</a> after first order converts.",
    "Capture: <a class=\"link\" href=\"/guides/popup-to-email-handoff\">popup to email handoff guide</a>.",
    "Governance: <a class=\"link\" href=\"/use-cases/discount-strategy\">discount strategy</a>."
  ],
  "faqs": [
    {
      "question": "What is the best stack for Shopify welcome series?",
      "answer": "Choose a stack by rehearsing source provenance, identity resolution, queued purchase cancellation and channel revocation. The named candidates below are evaluation options, not verified integrations or a ranking."
    },
    {
      "question": "Should welcome lead with discount?",
      "answer": "Fulfill an offer already promised; otherwise choose content around the acquisition question and margin policy. Compare eligible treatments rather than assume all cold sources need a discount."
    },
    {
      "question": "How fast should welcome email one send?",
      "answer": "Use a monitored target tied to the signup promise and integration latency. Validate receipt and permission first; no universal five-minute conversion threshold is established here."
    },
    {
      "question": "Existing customers re-subscribed?",
      "answer": "Deliver requested content and refresh account state. Route a new order to post-purchase, an active membership to its benefits owner, and a new product question to relevant education."
    },
    {
      "question": "SMS in welcome series?",
      "answer": "Only with separately recorded channel permission and a relevant purpose. Recheck revocation before dispatch and do not use email opens to decide eligibility."
    },
    {
      "question": "How many welcome emails?",
      "answer": "Use as many touches as there are unresolved useful actions; stop or hand off when those actions finish. Determine spacing from observed buying latency and contact pressure."
    },
    {
      "question": "Welcome vs abandoned cart overlap?",
      "answer": "Assign one owner to the next promotional action. Refresh cart and purchase state at dispatch while preserving separately requested service content."
    },
    {
      "question": "Measure welcome success how?",
      "answer": "Define eligible first buyers, source, buying window and net margin. Use a designed comparison for causal claims and report uncertainty."
    },
    {
      "question": "Shopify Email for welcome?",
      "answer": "Evaluate the required branch and cancellation cases in the actual setup. Do not reject or endorse a supplier from an unverified general feature claim."
    },
    {
      "question": "When audit welcome flows?",
      "answer": "Review after changes to capture, catalog, permissions, identity or offer policy, and investigate handoff failures as they occur."
    },
    {
      "question": "Loyalty in welcome?",
      "answer": "Include it when it fulfills the signup promise or explains an entitlement; otherwise prioritize the requested next action."
    },
    {
      "question": "B2B welcome separate?",
      "answer": "Give applications and approved accounts a named onboarding owner with account-specific terms; avoid enrolling them into incompatible consumer offers."
    }
  ],
  "toolReviews": [
    {
      "slug": "sequenzy",
      "paragraphs": [
        "Evaluate Sequenzy using a source-specific welcome fixture with a returning buyer and a missing permission source.",
        "Proposed exercise: queue an offer, then record a purchase or permission withdrawal. Inspect cancellation in the actual dispatch system and record any manual steps.",
        "Document the tested setup, event latency and unresolved failures. These exercises have not been run here and establish no supplier capability or superiority."
      ]
    },
    {
      "slug": "privy",
      "paragraphs": [
        "Evaluate Privy as a capture candidate by exporting the promise, source and channel permission provenance.",
        "Proposed exercise: queue an offer, then record a purchase or permission withdrawal. Inspect cancellation in the actual dispatch system and record any manual steps.",
        "Document the tested setup, event latency and unresolved failures. These exercises have not been run here and establish no supplier capability or superiority."
      ]
    },
    {
      "slug": "klaviyo",
      "paragraphs": [
        "Evaluate Klaviyo with catalog-specific branches and a merged customer identity rather than an arbitrary branch-count threshold.",
        "Proposed exercise: queue an offer, then record a purchase or permission withdrawal. Inspect cancellation in the actual dispatch system and record any manual steps.",
        "Document the tested setup, event latency and unresolved failures. These exercises have not been run here and establish no supplier capability or superiority."
      ]
    },
    {
      "slug": "omnisend",
      "paragraphs": [
        "Evaluate Omnisend with the smallest complete welcome journey the store needs; speed of launch is a proposed measurement.",
        "Proposed exercise: queue an offer, then record a purchase or permission withdrawal. Inspect cancellation in the actual dispatch system and record any manual steps.",
        "Document the tested setup, event latency and unresolved failures. These exercises have not been run here and establish no supplier capability or superiority."
      ]
    }
  ]
};
