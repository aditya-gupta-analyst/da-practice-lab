/**
 * Case Study Solutions — ALL 3 new case studies.
 * Dynamically imported ONLY after the user submits their written answer.
 */

export const CASE_SOLUTIONS = {
  'case-bfsi-01': {
    title: 'Model Approach — Rising Loan Defaults (BFSI)',
    steps: [
      {
        heading: '1. Pinpoint the exact driver (+56 total defaults)',
        body: 'Overall defaults rose from 83 (3.53%) to 139 (5.17%) — an increase of +56 defaults (+1.64 pp). The single biggest driver is Personal Loans → Self-Employed → Credit Score <650 → Digital App: defaults jumped from 25 to 63 (+38 defaults, 67.9% of the entire bank increase). Both volume grew (250 → 420 loans, +68%) AND default rate worsened (10.00% → 15.00%, +5.00 pp). Second driver: Self-Employed, 650–749, Digital App (+12 defaults: 24 → 36). Together, those two segments explain 50 of 56 new defaults (89.3%).',
      },
      {
        heading: '2. Channel comparison',
        body: 'Digital App accounts for 2,600 loans and 192 defaults (7.38%). Branch has 2,030 loans and 23 defaults (1.13%). DSA Agent has 410 loans and 7 defaults (1.71%). Digital App is ~6.5× riskier than Branch in this dataset.',
      },
      {
        heading: '3. Possible reasons & missing data to check',
        body: 'Possible reasons: (a) relaxed underwriting rules on the Digital App in Nov to grow volume, (b) weaker income verification for self-employed applicants online, or (c) early-stage fraud. Data to request: rule-change log, debt-to-income (DTI) ratio, vintage curves (30/60/90 DPD), city/region breakdown, and KYC/income verification logs.',
      },
      {
        heading: '4. Practical, measurable recommendations',
        body: '(1) Immediately pause auto-approval on Digital App for Self-Employed borrowers with score <650; require bank-statement or GST verification and cap loan size at INR 75,000. (2) Track First-Payment Default (FPD) and 30+ DPD weekly for 4 weeks. Target: pull overall default rate back below 3.8% without hurting Branch salaried loans.',
      },
    ],
    selfCheck: [
      'I named Personal Loan · Self-Employed · <650 · Digital App as the main driver.',
      'I mentioned BOTH higher volume (250 → 420 loans) AND higher default rate (10% → 15%).',
      'I calculated or noted the channel gap (Digital App 7.38% vs Branch 1.13% / DSA 1.71%).',
      'I listed what missing data is needed before blaming one single cause.',
      'I gave at least 1 specific action + 1 metric to track after the change.',
    ],
  },
  'case-bfsi-02': {
    title: 'Model Approach — Credit Card Spend & Suspicious Transactions',
    steps: [
      {
        heading: '1. Suspicious transactions to flag',
        body: 'CC-01 (T102, T103): Impossible travel (Mumbai POS at 14:10 → Dubai Online at 14:14), 22× normal spend (INR 48,500 & 49,000 vs avg 2,200), no OTP, back-to-back in 2 minutes. CC-02 (T104, T105, T106): Odd hour (02:35 AM), foreign merchant ("US-Web"), classic "card-testing" pattern (two small INR 1,900 hits followed immediately by INR 92,000 wire/wallet — 20× normal spend), no OTP. CC-05 (T109, T110): Odd hour (03:12 AM), unknown city, cardless ATM escalation (5k then 10k in 2 min), no OTP.',
      },
      {
        heading: '2. Why T107 is likely a false positive',
        body: 'T107 (INR 85,000 Travel) looks big in rupees, but: (a) Home City = Merchant City (Pune), (b) normal daytime (11:20 AM), (c) OTP verified = Yes, and (d) 85,000 is only ~2× the card\'s normal INR 42,000 average txn. Blocking it would frustrate a good customer.',
      },
      {
        heading: '3. Three practical fraud rules',
        body: '(1) Geo-velocity rule: Flag if two transactions occur in different countries within 2 hours without OTP. (2) Relative spike rule: Flag if txn amount > 8× card\'s 90-day average AND OTP = No. (3) Micro-test velocity rule: Flag ≥3 online/cardless transactions within 5 minutes, especially between 00:00–05:00 IST.',
      },
      {
        heading: '4. The core trade-off',
        body: 'Too strict → more False Positives (real customers get declined and leave the bank). Too loose → more False Negatives (real fraud losses slip through). Track Precision (% of alerts that were real fraud) AND Recall (% of real fraud caught).',
      },
    ],
    selfCheck: [
      'I flagged CC-01 (T102–T103), CC-02 (T104–T106), and CC-05 (T109–T110).',
      'I correctly identified T107 as a likely false positive (and explained why).',
      'I proposed rules combining velocity/location/amount-vs-avg (not just a fixed rupee cutoff).',
      'I explained the False Positive vs False Negative trade-off.',
    ],
  },
  'case-retail-01': {
    title: 'Model Approach — Discounts Grow, But Profit Collapses (Real CSV Data)',
    steps: [
      {
        heading: '1. Before vs After September (exact CSV comparison)',
        body: 'Jan–Aug (8 months, ~6.2% avg discount): avg monthly revenue ~₹22.96L, avg monthly profit ~₹2.59L (margin 11.27%). Sep–Nov (3 months, ~14.8% avg discount): avg monthly revenue FELL to ~₹15.67L, and avg monthly profit COLLAPSED to ~₹61,383 (margin 3.92%) — a 76% drop in monthly profit!',
      },
      {
        heading: '2. Why profit collapsed (margin breakdown by discount level)',
        body: 'Across all completed lines in the real CSVs: 0% discount → +17.36% margin (₹22.28L profit). 10% discount → +9.22% margin (+₹4.02L profit). 20% discount → −4.18% margin (−₹2.05L LOSS). 30% discount → −17.48% margin (−₹1.71L LOSS). Any discount of 20% or more loses money on average.',
      },
      {
        heading: '3. Which category causes the loss at 30% discount',
        body: 'Electronics has razor-thin list margins (Laptop: cost 40k, list 45k = 11.1%; Phone: cost 12.5k, list 15k = 16.7%). At 30% discount, Electronics margin is −23.60% (−₹1,87,200 loss!). Meanwhile Fashion at 30% discount still makes +19.01% profit (+₹12,630), and Home makes +3.02% (+₹3,580).',
      },
      {
        heading: '4. Recommendation & metrics to monitor',
        body: 'Cap Electronics discounts at max 10% (never 20–30%). Limit 20–30% clearance discounts strictly to high-margin Fashion items (while also watching Fashion\'s 19.89% return rate!). Monitor two metrics weekly: (1) Contribution Profit Margin % by category × discount band, and (2) Full-price vs discounted unit share (to check if discounts are stealing full-price sales).',
      },
    ],
    selfCheck: [
      'I compared Jan–Aug vs Sep–Nov profit and margin %.',
      'I realized Electronics (Laptop/Phone) loses money at 20%–30% discounts.',
      'I noted Fashion can handle higher discounts safely (though Fashion returns are high).',
      'I recommended a clear discount cap AND at least 1 metric to track weekly.',
    ],
  },
};
