import type { UseCasePlaybookContent } from './types';

export const analytics: UseCasePlaybookContent = {
  "slug": "analytics",
  "heroSubtitle": "Reconcile order-level reporting before judging marketing return: align time zones, attribution windows, refunds and costs, then separate attributed sales from a designed estimate of incremental contribution.",
  "tldrPicks": [
    {
      "label": "Source of truth",
      "tool": "Order ledger",
      "reason": "Order IDs, returns and reporting periods"
    },
    {
      "label": "Flow reporting",
      "tool": "Messaging exports",
      "reason": "Explicit attribution models and overlap"
    },
    {
      "label": "Lifecycle ROI",
      "tool": "Cost worksheet",
      "reason": "Matched variable costs and stack expenses"
    },
    {
      "label": "Attribution",
      "tool": "Experiment design",
      "reason": "Estimate incremental contribution with uncertainty"
    }
  ],
  "intro": [
    "Start with an order ledger and a documented reporting period. Store sales records reconcile order totals; product, fulfillment, payment and messaging costs may require other sources. A platform dashboard is not a contribution-margin ledger.",
    "Record the attribution model and window for each export. Do not assume every platform uses last click. The same order may qualify in several dashboards, so preserve order IDs and label overlapping claims instead of summing them.",
    "A discount is already reflected in net merchandise revenue. Deduct matched variable costs and shipping subsidy once; account for refunds and returns consistently before comparing flows. High attributed revenue alone does not establish profitability.",
    "Compare acquisition cohorts at equal observed ages. A mature checkout cohort and a new popup cohort cannot support an LTV ranking without adjustment for observation time, customer mix and repeat-order maturity.",
    "Include subscription fees, usage charges and operator time in stack cost. Allocate shared costs explicitly; a cheap messaging plan can still require expensive data cleanup. Compare cost with incremental contribution only when that estimate is defensible.",
    "A weekly review can investigate unmatched order IDs, cost gaps, changed attribution settings and one operational incident. Assign an owner and a correction date rather than ranking flows on incompatible exports.",
    "UTMs and campaign codes help trace journeys but miss untagged sessions, shared codes and cross-device purchases. They support reconciliation; they do not establish that a message caused a purchase.",
    "For seasonal reporting, use a return-matured order cohort and review complaints and unsubscribes alongside margin. A peak-week result can change when refunds arrive; label preliminary and finalized periods.",
    "Subscription analysis separates new subscriptions, renewals, skips and cancellations. A renewal following an email is associated revenue unless a suitable design supports an incremental estimate.",
    "Randomized flow suppression can estimate a treatment effect when assignment, exposure, sample size and follow-up are adequate. Plan detectable effect and uncertainty before choosing allocation; do not prescribe a universal holdout percentage."
  ],
  "scenarios": [
    {
      "name": "Lean DTC",
      "description": "Use one order export, one messaging export and a cost worksheet. Investigate duplicate and missing IDs before adding a second reporting tool."
    },
    {
      "name": "Growth stack",
      "description": "Maintain common attribution definitions across channels and compare equal-age acquisition cohorts. Choose the next experiment based on decision value and feasible precision."
    },
    {
      "name": "Subscription",
      "description": "Separate scheduled renewals from new orders and saves. Check subscription IDs and refund timing before interpreting a churn association."
    }
  ],
  "checklist": [
    "Order ID and reporting timezone documented",
    "Attribution model and window recorded per source",
    "Discounts and returns counted once",
    "Variable cost source and missing values labeled",
    "Duplicate cross-platform claims identified",
    "Acquisition cohorts compared at equal ages",
    "Subscription renewals separated",
    "Stack fees and operator time included",
    "Random assignment and exposure checks planned",
    "Sample size and uncertainty planned before allocation",
    "Preliminary versus return-matured reports labeled",
    "Finance owner signs off metric definitions"
  ],
  "stackMapTitle": "Analytics across stack layers",
  "stackLayers": [
    {
      "name": "Commerce truth",
      "tools": "Commerce and cost exports",
      "role": "Match orders, refunds and variable costs.",
      "playbookFit": "A reproducible ledger before flow rankings.",
      "failureMode": "Missing costs treated as zero.",
      "operatorTest": "Trace one refunded order through each report."
    },
    {
      "name": "Lifecycle reporting",
      "tools": "Messaging exports",
      "role": "Record model, window and claimed order IDs.",
      "playbookFit": "Inputs to reconciliation.",
      "failureMode": "Overlapping claims summed.",
      "operatorTest": "Match a shared order across channels."
    },
    {
      "name": "Capture attribution",
      "tools": "Acquisition cohort table",
      "role": "Compare sources at equal observed ages.",
      "playbookFit": "Separate source mix from elapsed follow-up.",
      "failureMode": "New cohorts compared with mature cohorts.",
      "operatorTest": "Recompute a cohort using the same age cutoff."
    },
    {
      "name": "Incrementality",
      "tools": "Randomized suppression design",
      "role": "Estimate a treatment effect with uncertainty.",
      "playbookFit": "Allocation based on feasible precision.",
      "failureMode": "Small noisy result presented as proof.",
      "operatorTest": "Audit assignment, exposure and equal follow-up."
    },
    {
      "name": "Finance alignment",
      "tools": "Finance worksheet",
      "role": "Agree revenue, cost and return definitions.",
      "playbookFit": "Repeatable contribution calculation.",
      "failureMode": "Discount or reward cost deducted twice.",
      "operatorTest": "Recalculate one order from source documents."
    }
  ],
  "timingGovernance": [
    "Set reconciliation cadence to order volume and financial close requirements.",
    "Reprocess refunds and late-arriving events before finalizing a cohort.",
    "Schedule experiments around feasible sample accumulation and stable eligibility.",
    "After seasonal peaks, revisit the same order cohort once returns have matured."
  ],
  "measurement": [
    "Contribution per eligible customer: net order revenue less matched variable costs over a common follow-up window.",
    "Attribution overlap: orders claimed by more than one source, with model and window labels.",
    "Experimental effect: difference in mean contribution per randomly assigned eligible customer, with uncertainty.",
    "Stack cost ratio only when incremental contribution is positive and sufficiently supported; otherwise report currency amounts separately.",
    "Equal-age cohort repeat purchase and full-price order share as descriptive measures."
  ],
  "relatedPlaybooks": [
    "Guide: <a class=\"link\" href=\"/guides/attribution\">marketing attribution</a>.",
    "Choose randomized suppression for a flow when decision value, eligible volume, stable exposure rules and feasible follow-up justify it. Otherwise reconcile descriptive reporting and label causal impact as unmeasured.",
    "Governance: <a class=\"link\" href=\"/guides/tool-sprawl\">tool sprawl</a> cost line."
  ],
  "faqs": [
    {
      "question": "Why not trust Klaviyo attribution alone?",
      "answer": "Record its model and window, then match order IDs to the commerce ledger. Overlap is possible under several attribution models, not only last click."
    },
    {
      "question": "What is incremental margin?",
      "answer": "Estimate the difference in contribution per eligible customer between randomized groups over equal follow-up, then scale with uncertainty. Do not subtract raw order counts from unequal cohorts."
    },
    {
      "question": "How often reconcile Shopify?",
      "answer": "Use a cadence that catches material errors before decisions and financial close. Peak periods may justify more frequent checks."
    },
    {
      "question": "Holdout size?",
      "answer": "Choose allocation using baseline variability, detectable effect, eligible volume and duration. Check assignment and exposure; no fixed percentage guarantees a useful result."
    },
    {
      "question": "Stack cost in ROI?",
      "answer": "Include software, usage fees and operator time with an explicit allocation policy for shared costs."
    },
    {
      "question": "SMS attribution separate?",
      "answer": "Label channel claims separately and identify shared orders. A branch experiment needs coordinated exposure rules across channels."
    },
    {
      "question": "Loyalty margin impact?",
      "answer": "Separate redeemed reward costs from accounting liability treatment so the same cost is not deducted twice; agree definitions with finance."
    },
    {
      "question": "Subscription analytics?",
      "answer": "Separate new recurring revenue, scheduled renewals, skips and churn. A message preceding a save does not prove it caused that save."
    },
    {
      "question": "Best tool for reporting?",
      "answer": "Choose exports that preserve order IDs, windows and cost inputs. Reporting depth and data access need evaluation in the actual account."
    },
    {
      "question": "Agency reporting?",
      "answer": "Require definitions, order matching, overlap and missing-data notes alongside exports."
    },
    {
      "question": "Full-price ratio why?",
      "answer": "It describes discount mix, but a change may reflect product mix or seasonality. Review contribution before inferring harm."
    },
    {
      "question": "Biggest analytics mistake?",
      "answer": "Summing overlapping revenue claims or presenting attributed sales as incremental profit."
    }
  ],
  "toolReviews": [
    {
      "slug": "klaviyo",
      "paragraphs": [
        "For a Klaviyo evaluation, request order-level export examples and the account attribution settings.",
        "Check how cohort ages, refunds and late events appear in exported reports.",
        "Use predictive values only with their definition and limitations; they are not observed incremental contribution."
      ]
    },
    {
      "slug": "sequenzy",
      "paragraphs": [
        "For a Sequenzy evaluation, obtain the actual billing basis and export format before estimating messaging cost.",
        "Test whether flow identifiers can be joined to the order ledger without duplicate claims.",
        "Assess operator time and missing-data handling alongside software fees."
      ]
    },
    {
      "slug": "sendlane",
      "paragraphs": [
        "For a Sendlane evaluation, request a sample report with model, window and order identifiers.",
        "Reconcile a refunded order and a purchase also claimed by another channel.",
        "Keep account reporting and any randomized incrementality analysis separately labeled."
      ]
    }
  ]
};
