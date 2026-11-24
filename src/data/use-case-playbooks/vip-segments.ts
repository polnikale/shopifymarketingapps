import type { UseCasePlaybookContent } from './types';

export const vipSegments: UseCasePlaybookContent = {
  "slug": "vip-segments",
  "heroSubtitle": "Design a VIP benefit around a documented customer relationship: reconcile qualifying orders, reserve the promised access or service, and recheck eligibility before each invitation. Keep earned loyalty entitlements separate from campaign membership.",
  "tldrPicks": [
    {
      "label": "Qualification",
      "tool": "Order and customer records",
      "reason": "Reconcile refunds, identity, currency and account type before scoring"
    },
    {
      "label": "Lifecycle candidate",
      "tool": "Sequenzy",
      "reason": "Evaluate invitation, cancellation and suppression handling in the connected account"
    },
    {
      "label": "Loyalty candidate",
      "tool": "Marsello",
      "reason": "Verify tier entitlements and redemption rules before promising a perk"
    },
    {
      "label": "Governance",
      "tool": "Benefit ledger",
      "reason": "Record access, capacity and overlapping offers for each campaign"
    }
  ],
  "intro": [
    "VIP is a campaign policy, not a universal label for customers above a spend percentile. Define the benefit first: reserved stock, a collection preview, a service appointment or an earned entitlement each needs a different admission rule.",
    "Calculate qualifying value from settled orders after returns and cancellations. Specify currency conversion and the observation period; distinguish gross sales from contribution after service and incentive costs. Keep the calculation version with the audience snapshot.",
    "Discount use can explain buying patterns but does not establish customer worth or eligibility by itself. A customer using a promised loyalty reward should not be excluded as a bargain hunter. Test whether the proposed benefit can be funded for the intended cohort.",
    "An early-access invitation is only useful if the destination enforces access. Reserve capacity, test the link while signed out, and decide what happens if a forwarded invitation reaches an ineligible account. A marketing tag alone is not an access control.",
    "Coordinate the preview and general launch with a campaign ledger. A buyer who converts during the preview may need a service update rather than the general sales message. Recheck purchases and permission at dispatch, including messages already queued.",
    "Set contact limits across all promotional campaigns using the recipient preference and campaign purpose. Education can also be promotional; do not exempt it from fatigue controls merely because the subject does not mention a sale.",
    "Route unresolved complaints to service before a celebratory invitation. Treat fraud flags as reviewable operational signals with an owner and correction path; do not permanently exclude someone solely because a stale flag remains on a profile.",
    "Separate wholesale purchasing accounts from individual contacts. A trade buyer may need an approved catalog preview or appointment for the account, while a consumer receives a personal invitation. Confirm who may redeem an account benefit.",
    "Keep campaign qualification separate from earned loyalty status. When activity declines, document any campaign membership review and applicable tier rules; do not silently revoke earned benefits or require demotion before offering useful re-engagement.",
    "Measure benefit use and service cost alongside repeat purchasing. Existing high-value customers are selected for past behavior, so higher spending than a general audience is not evidence that the invitation caused an uplift."
  ],
  "scenarios": [
    {
      "name": "Fashion collection preview",
      "description": "Reconcile qualifying orders → reserve the relevant stock → test gated access → suppress the general promotion after a preview purchase. Record stockouts separately from lack of interest."
    },
    {
      "name": "Beauty consultation benefit",
      "description": "Confirm the customer wants a consultation → reserve an available appointment → route product questions to qualified support. Avoid inferring a health concern from a purchase history."
    },
    {
      "name": "Home account service",
      "description": "Confirm account and recipient ownership → offer a collection planning appointment → record completion and cost. A household purchase should not automatically grant access to every contact sharing its address."
    }
  ],
  "checklist": [
    "Define the benefit and its capacity before qualification",
    "Record qualifying order states, refunds and currency rules",
    "Version the membership calculation and audience snapshot",
    "Test access with eligible and ineligible accounts",
    "Recheck permission and purchases at dispatch",
    "Review promotional contact load across campaigns",
    "Confirm complaint escalation and flag correction ownership",
    "Use referral invitations only when appropriate to the relationship",
    "Separate trade account benefits and consumer invitations",
    "Explain campaign expiry separately from earned tier rights",
    "Record redemption, stockouts and failed access",
    "Reconcile contribution and service cost for the eligible cohort"
  ],
  "stackMapTitle": "VIP layer stack map",
  "stackLayers": [
    {
      "name": "Qualification",
      "tools": "Klaviyo candidate; reconciled order export",
      "role": "Evaluate available order fields and scoring against the written benefit policy.",
      "playbookFit": "Keep refund handling and account identity with the membership snapshot.",
      "failureMode": "Gross spend or duplicate profiles admit the wrong account.",
      "operatorTest": "Recalculate a returned-order and merged-profile example; compare membership before dispatch."
    },
    {
      "name": "VIP lifecycle",
      "tools": "Sequenzy candidate",
      "role": "Evaluate invitation scheduling, purchase suppression and queued-message cancellation.",
      "playbookFit": "A campaign invitation points to a benefit that is actually available.",
      "failureMode": "A queued general offer follows an already redeemed preview.",
      "operatorTest": "Rehearse purchase and opt-out events between audience selection and dispatch."
    },
    {
      "name": "Loyalty tier",
      "tools": "Marsello candidate",
      "role": "Confirm the account exposes the entitlement, expiry and redemption state the benefit requires.",
      "playbookFit": "Campaign access complements earned rights without silently changing them.",
      "failureMode": "A tier change revokes an earned perk without explanation.",
      "operatorTest": "Trace a tier-change example from ledger to invitation and redemption."
    },
    {
      "name": "Access and collision control",
      "tools": "Storefront and campaign ledger",
      "role": "Enforce access and coordinate preview, public launch and stock allocation.",
      "playbookFit": "Specify expiry and recovery when a link or inventory check fails.",
      "failureMode": "Forwarded links bypass eligibility or invitations outnumber capacity.",
      "operatorTest": "Try eligible, signed-out and ineligible sessions against the proposed destination."
    },
    {
      "name": "Measurement",
      "tools": "Order and benefit ledger",
      "role": "Join invitations, benefit use, refunds and service costs with explicit denominators.",
      "playbookFit": "Compare like-for-like eligible cohorts within a stated observation period.",
      "failureMode": "Selected high spend is reported as incremental campaign revenue.",
      "operatorTest": "Reconcile one redemption and refund; label descriptive comparisons separately from a designed causal study."
    }
  ],
  "timingGovernance": [
    "Choose the preview interval from stock readiness and the public launch plan; publish the access expiry in the invitation.",
    "Schedule a thank-you for a specific relationship milestone; cancel stale queued messages when circumstances change.",
    "Set a promotional contact policy across campaigns and honor preference changes before each send.",
    "Review campaign membership using the category purchase cycle; explain changes without overriding earned tier rules."
  ],
  "measurement": [
    "Repeat-purchase rate with cohort definition, denominator and observation window.",
    "Net revenue and contribution per eligible customer after refunds and benefit cost.",
    "Full-price and rewarded purchases reported separately without treating reward use as failure.",
    "Referral invitations, accepted referrals and completed orders distinguished from one another.",
    "Preview redemption, access failures and stockouts; compare with a general audience descriptively unless a suitable causal design supports more."
  ],
  "relatedPlaybooks": [
    "Launch: <a class=\"link\" href=\"/use-cases/product-launch\">product launch</a> VIP early access.",
    "Discount: <a class=\"link\" href=\"/use-cases/discount-strategy\">discount strategy</a>.",
    "Segment: <a class=\"link\" href=\"/use-cases/segmentation\">segmentation</a>."
  ],
  "faqs": [
    {
      "question": "Who qualifies as VIP?",
      "answer": "Use a written policy matched to the benefit, with settled-order, account and refund rules. Record the calculation version so membership can be explained and corrected."
    },
    {
      "question": "VIP = bigger discounts?",
      "answer": "Choose a benefit the store can fulfill profitably: access, service or a relevant reward. Check capacity and customer preference before promising it."
    },
    {
      "question": "Discount-dependent VIP?",
      "answer": "Discount history is context, not an automatic exclusion. Distinguish earned rewards from acquisition coupons and assess the cost of the proposed benefit."
    },
    {
      "question": "VIP early access timing?",
      "answer": "Set the interval from stock readiness and the public launch schedule. State the expiry and test access before invitations are queued."
    },
    {
      "question": "How often email VIP?",
      "answer": "Coordinate all promotional contacts and honor recipient preferences. Education is not automatically exempt from contact limits."
    },
    {
      "question": "VIP and BFCM?",
      "answer": "Put preview and general campaigns in the same ledger. Recheck purchases and access status so a customer is not asked to buy an item already purchased or unavailable."
    },
    {
      "question": "Loyalty vs VIP?",
      "answer": "Campaign membership and earned tier entitlements may overlap but have separate rules. Document expiry and redemption without silently revoking earned rights."
    },
    {
      "question": "VIP winback?",
      "answer": "Offer a relevant re-engagement path when appropriate; membership review does not require tier demotion. Check permission, support history and current purchases first."
    },
    {
      "question": "Tools?",
      "answer": "Evaluate qualification, dispatch, access control and benefit redemption separately. Verify fields and cancellation behavior in the chosen product, plan and connected account before assigning ownership."
    },
    {
      "question": "Metrics?",
      "answer": "Report repeat purchasing, net contribution, redemption and access failures using defined cohorts. Selection of past high spenders prevents simple VIP-versus-general comparisons from proving uplift."
    },
    {
      "question": "B2B VIP?",
      "answer": "Qualify the purchasing account and identify the contact authorized to redeem its benefit. A trade catalog preview differs from a consumer invitation."
    },
    {
      "question": "Biggest mistake?",
      "answer": "Promising access or service that cannot be fulfilled. Test capacity, account access and cancellation behavior before the audience is invited."
    }
  ],
  "toolReviews": [
    {
      "slug": "klaviyo",
      "paragraphs": [
        "Evaluate Klaviyo against the actual order fields and membership calculation needed for this benefit.",
        "Check refunds, merged identities and scoring refresh behavior in the connected account rather than assuming a tier model is available.",
        "Export a small proposed audience and reconcile eligibility manually before making it a dispatch dependency."
      ]
    },
    {
      "slug": "sequenzy",
      "paragraphs": [
        "Evaluate Sequenzy for invitation scheduling and the purchase or opt-out events needed to cancel a queued message.",
        "Rehearse a preview purchase followed by a general campaign; record which system owns the suppression.",
        "Keep gated access and inventory enforcement in the storefront unless the tested integration demonstrates that responsibility."
      ]
    },
    {
      "slug": "marsello",
      "paragraphs": [
        "Evaluate Marsello against the entitlement ledger and benefit redemption rules in the selected plan.",
        "Trace expiry, reward use and a tier change before presenting them as an available customer perk.",
        "Keep earned tier rights distinct from discretionary campaign access and document support ownership."
      ]
    },
    {
      "slug": "drip",
      "paragraphs": [
        "Evaluate Drip for the membership inputs and dispatch checks required by the invitation.",
        "Rehearse a corrected account flag and a late purchase event before relying on a workflow branch.",
        "Assign one system ownership of each promotional touch so parallel lifecycle tools do not both send the invitation."
      ]
    }
  ]
};
