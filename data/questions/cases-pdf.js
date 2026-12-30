/**
 * Case Studies & Guesstimates — ALL 36 questions (Q01–Q36)
 * from case-studies-and-guesstimates-36-questions-and-approaches.pdf.
 * Part 1 — Business Case Studies: Q01–Q24 (6 topics × 4 questions)
 * Part 2 — Guesstimates:          Q25–Q36 (4 topics × 3 questions)
 * IMPORTANT: ZERO solutions in this file. Solutions live in ../solutions/cases-pdf-solutions.js.
 */

export const CASE_PDF_TOPICS = [
  { id: 'case-pdf-metrics', title: 'Cases: Metric Changes', description: 'Q01–Q04: Investigate declining sales, flat traffic, rising CAC, regional divergence.', order: 3, comingSoon: false },
  { id: 'case-pdf-conv',    title: 'Cases: Conversion & Retention', description: 'Q05–Q08: Checkout drop, repeat orders, activation gap, retention vs MAU.', order: 4, comingSoon: false },
  { id: 'case-pdf-product', title: 'Cases: Product Success', description: 'Q09–Q12: Express delivery, subscription plan, recommendations, dashboard.', order: 5, comingSoon: false },
  { id: 'case-pdf-exp',     title: 'Cases: Campaigns & Experiments', description: 'Q13–Q16: Discounts, mixed A/B tests, selection bias, non-randomized rollouts.', order: 6, comingSoon: false },
  { id: 'case-pdf-ops',     title: 'Cases: Profit & Operations', description: 'Q17–Q20: Profit drop, late deliveries, product returns, support cost.', order: 7, comingSoon: false },
  { id: 'case-pdf-growth',  title: 'Cases: Growth & Expansion', description: 'Q21–Q24: Launch city, marketing budget, segment priority, store hours.', order: 8, comingSoon: false },
  { id: 'guest-demand',     title: 'Guesstimate: Demand & Usage', description: 'Q25–Q27: Coffee cups, food-delivery orders, metro station entries.', order: 9, comingSoon: false },
  { id: 'guest-revenue',    title: 'Guesstimate: Revenue & Market', description: 'Q28–Q30: Tea stall revenue, gym market, cinema ticket revenue.', order: 10, comingSoon: false },
  { id: 'guest-capacity',   title: 'Guesstimate: Capacity & Staffing', description: 'Q31–Q33: Dinner-peak riders, billing counters, EV charging points.', order: 11, comingSoon: false },
  { id: 'guest-install',    title: 'Guesstimate: Ownership & Replacement', description: 'Q34–Q36: Refrigerators in use, smartphone sales, washing-machine replacements.', order: 12, comingSoon: false },
];

export const CASE_PDF_QUESTIONS = [
  // ---------- Part 1: Business Case Studies (Q01–Q24) ----------
  {
    id: 'case-pdf-01', topicId: 'case-pdf-metrics', sourceLabel: 'Case & Guesstimates PDF · Q01',
    title: 'Food-delivery sales are declining', difficulty: 'Medium',
    context: 'A food-delivery platform reports that monthly sales are 9% lower than three months ago. How would you investigate the decline before recommending an action?',
    steps: [
      'Clarify the exact sales metric, comparison period, refunds, and tracking changes.',
      'Decompose order value into completed orders × AOV (and sub-drivers).',
      'Segment by city, customer type, channel, category, and delivery slot.',
      'Prioritize the largest absolute driver and propose a targeted action + metric to monitor.',
    ],
    hints: [
      'Start by checking metric definitions and seasonality before jumping to causes.',
      'Break GMV into Completed Orders × AOV, then active users × frequency × basket size × price/discount.',
    ],
  },
  {
    id: 'case-pdf-02', topicId: 'case-pdf-metrics', sourceLabel: 'Case & Guesstimates PDF · Q02',
    title: 'Traffic is stable but revenue is falling', difficulty: 'Medium',
    context: 'An online store has unchanged weekly visits, but net revenue is down 12%. The marketing team says demand has not changed. How would you assess that claim?',
    steps: [
      'Check date, market, channel alignment, refund treatment, and tracking changes.',
      'Use revenue = visits × conversion × AOV (before refunds).',
      'Segment by device, source, landing page, customer type, and category.',
      'Quantify the main driver and validate with funnel and transaction data.',
    ],
    hints: [
      'Stable visits do not prove stable purchase intent or customer mix.',
      'Check payment failures, stockouts, lower-priced baskets, and delayed returns.',
    ],
  },
  {
    id: 'case-pdf-03', topicId: 'case-pdf-metrics', sourceLabel: 'Case & Guesstimates PDF · Q03',
    title: 'Customer acquisition cost suddenly rises', difficulty: 'Medium',
    context: 'A subscription service reports that customer acquisition cost rose 30% this month while advertising spend rose only 5%. How would you investigate?',
    steps: [
      'Clarify CAC definition (paid vs blended, included costs, attribution window, delays).',
      'Separate spend change from acquired-customer volume using matured cohorts.',
      'Segment by channel, campaign, audience, geography, and device.',
      'Evaluate cohort quality and expected contribution, not CAC alone.',
    ],
    hints: [
      'If spend rose only 5% while CAC jumped 30%, acquired customers must have dropped sharply.',
      'Check auction costs, creative fatigue, lead quality, pricing changes, and landing pages.',
    ],
  },
  {
    id: 'case-pdf-04', topicId: 'case-pdf-metrics', sourceLabel: 'Case & Guesstimates PDF · Q04',
    title: 'Regional trends move in opposite directions', difficulty: 'Medium',
    context: 'A streaming service is losing subscribers in large cities but gaining subscribers in smaller towns. How would you explain the overall trend?',
    steps: [
      'Confirm paid subscribers vs trials vs active viewers, region rules, and billing failures.',
      'Reconcile opening + new + reactivations − cancellations = closing per region.',
      'Compare pricing, offers, tenure, language, content, connection quality, and timing.',
      'Weight each region by its subscriber base and revenue contribution.',
    ],
    hints: [
      'Separate absolute customer counts from percentage growth rates.',
      'Small towns growing 20% on a small base may not offset a 5% loss in large cities.',
    ],
  },
  {
    id: 'case-pdf-05', topicId: 'case-pdf-conv', sourceLabel: 'Case & Guesstimates PDF · Q05',
    title: 'Checkout completion drops after a release', difficulty: 'Medium',
    context: 'After an app update, product views remain stable but completed purchases fall. How would you find the problem?',
    steps: [
      'Validate release timing, event logging, and order records with consistent denominators.',
      'Map funnel: product view → add to cart → checkout → payment attempt → order.',
      'Segment by app version, OS, payment method, region, and new vs returning users.',
      'Compare affected vs unaffected users; propose rollback or fix and verify recovery.',
    ],
    hints: [
      'Pinpoint the FIRST stage in the checkout funnel where conversion dropped.',
      'Check crash logs, latency, payment errors, and unexpected charges across app versions.',
    ],
  },
  {
    id: 'case-pdf-06', topicId: 'case-pdf-conv', sourceLabel: 'Case & Guesstimates PDF · Q06',
    title: 'New users do not place a second order', difficulty: 'Medium',
    context: 'A grocery app acquires many first-time buyers, but few place a second order within 30 days. How would you investigate?',
    steps: [
      'Define valid first/second orders and use only fully matured 30-day cohorts.',
      'Measure 30-day repeat rate and time to second order across historical cohorts.',
      'Segment by channel, first-order discount, delivery quality, substitutions, and area.',
      'Separate acquisition quality, first-order experience, and repeat value; propose a test.',
    ],
    hints: [
      'Do not include users who joined fewer than 30 days ago in a 30-day repeat rate.',
      'Monitor contribution margin alongside repeat rate so discounts do not hide unprofitable orders.',
    ],
  },
  {
    id: 'case-pdf-07', topicId: 'case-pdf-conv', sourceLabel: 'Case & Guesstimates PDF · Q07',
    title: 'Sign-ups rise but activation does not', difficulty: 'Medium',
    context: 'A budgeting app increases sign-ups by 25%, while the number of users completing their first budget stays flat. How would you approach this?',
    steps: [
      'Define activation, time window, cohort maturity, and event accuracy.',
      'Map sign-up → verification → account setup → first budget using unique users.',
      'Segment by campaign source, user intent, device, onboarding version, and errors.',
      'Distinguish low-intent inflow from onboarding friction; propose the smallest test.',
    ],
    hints: [
      'Count unique users at each funnel step, not raw event counts.',
      'Check whether new campaigns brought low-intent users or an onboarding step broke.',
    ],
  },
  {
    id: 'case-pdf-08', topicId: 'case-pdf-conv', sourceLabel: 'Case & Guesstimates PDF · Q08',
    title: 'Retention improves while active users decline', difficulty: 'Hard',
    context: 'A learning app reports better 30-day retention, but monthly active users have declined for two months. Are the reports inconsistent? How would you investigate?',
    steps: [
      'Clarify retention cohorts, activity event, MAU definitions, and observation windows.',
      'Decompose MAU into new + retained + resurrected users without double counting.',
      'Compare cohort sizes and retention by source, plan, and segment (check mix shift).',
      'Explain what each metric describes and recommend action based on MAU drivers.',
    ],
    hints: [
      'Better retention % is NOT necessarily inconsistent with falling MAU.',
      'A smaller inflow of new users or a shift toward a small high-retention segment can do both.',
    ],
  },
  {
    id: 'case-pdf-09', topicId: 'case-pdf-product', sourceLabel: 'Case & Guesstimates PDF · Q09',
    title: 'Assess a new express-delivery option', difficulty: 'Medium',
    context: 'A marketplace introduces paid express delivery. What would you measure to decide whether the feature is successful?',
    steps: [
      'Clarify the primary objective, eligible orders, and promised service level.',
      'Pick a primary outcome (e.g., incremental contribution per eligible customer) + supporting metrics.',
      'Define guardrails (regular-delivery delays, cancellations, support, satisfaction, cannibalization).',
      'Design a controlled rollout with enough observation time and spillovers handled.',
    ],
    hints: [
      'Check whether express orders add value or simply replace regular orders.',
      'Consider operational spillovers (shared riders/warehouse) when picking the randomization unit.',
    ],
  },
  {
    id: 'case-pdf-10', topicId: 'case-pdf-product', sourceLabel: 'Case & Guesstimates PDF · Q10',
    title: 'Assess a subscription plan', difficulty: 'Medium',
    context: 'A shopping app launches a monthly membership with free delivery. How would you define success beyond the number of memberships sold?',
    steps: [
      'Clarify goal, target users, and separate trials, paid members, and renewals.',
      'Track incremental contribution (fees + order margin − delivery subsidy − servicing).',
      'Use adoption, order frequency, renewal, cancellation, and repeat purchase as supporting metrics.',
      'Compare treatment vs control over multiple billing cycles and watch heavy-user subsidy cost.',
    ],
    hints: [
      'Memberships sold is a vanity metric if delivery subsidies wipe out profit.',
      'Separate genuinely incremental orders from orders members would have placed anyway.',
    ],
  },
  {
    id: 'case-pdf-11', topicId: 'case-pdf-product', sourceLabel: 'Case & Guesstimates PDF · Q11',
    title: 'Assess a recommendation feature', difficulty: 'Medium',
    context: 'A video app launches personalized recommendations. Click-through rate increases. What else would you check before calling the launch successful?',
    steps: [
      'Clarify the goal (discovery, engagement, retention) and lock the impression denominator.',
      'Track downstream outcomes (completed plays, satisfied sessions, retained viewers).',
      'Set guardrails (early exits, hides, complaints, diversity, latency, new users, cannibalization).',
      'Evaluate incrementally with a controlled experiment and watch novelty effects.',
    ],
    hints: [
      'Higher CTR can hurt the product if recommendations are clickbait causing early exits.',
      'Check whether viewing shifted away from search/browse instead of growing overall.',
    ],
  },
  {
    id: 'case-pdf-12', topicId: 'case-pdf-product', sourceLabel: 'Case & Guesstimates PDF · Q12',
    title: 'Assess a self-service analytics dashboard', difficulty: 'Easy',
    context: 'A company launches a dashboard to reduce repeated data requests from business teams. How would you measure success?',
    steps: [
      'Identify target users, decisions supported, and baseline requests/turnaround time.',
      'Choose primary outcome (task completion / fewer comparable manual requests) + usage metrics.',
      'Audit accuracy, freshness, access issues, and time to find an answer.',
      'Compare phased rollout / similar teams and pair logs with feedback.',
    ],
    hints: [
      'Fewer data requests can be bad if teams stopped asking because they gave up.',
      'Combine usage logs with qualitative feedback to confirm needs are actually met.',
    ],
  },
  {
    id: 'case-pdf-13', topicId: 'case-pdf-exp', sourceLabel: 'Case & Guesstimates PDF · Q13',
    title: 'Sales rise during a discount campaign', difficulty: 'Medium',
    context: 'Sales increase 18% during a week-long discount campaign. The team wants to repeat it every month. How would you evaluate the decision?',
    steps: [
      'Clarify goal and measure net revenue, completed orders, and post-discount contribution.',
      'Estimate incremental lift via randomized holdout (or explain before/after limits).',
      'Check new vs returning buyers, product mix, stockouts, pull-forward demand, cannibalization.',
      'Recommend repeating only if incremental profit justifies it, noting uncertainty.',
    ],
    hints: [
      'Higher sales during a discount week often pull forward purchases from the next 2 weeks.',
      'Include fulfilment costs and margin loss on discounted orders that would have happened anyway.',
    ],
  },
  {
    id: 'case-pdf-14', topicId: 'case-pdf-exp', sourceLabel: 'Case & Guesstimates PDF · Q14',
    title: 'A checkout experiment gives mixed results', difficulty: 'Hard',
    context: 'A new checkout increases purchase conversion but reduces average order value. How would you decide whether to launch it?',
    steps: [
      'Audit randomization, exposure logging, sample balance, duration, and population consistency.',
      'Evaluate the agreed primary business outcome (revenue or contribution per assigned visitor).',
      'Check uncertainty, cancellations, payment failures, and pre-specified segments (no peeking/cherry-picking).',
      'State the trade-off and recommend launch, more testing, or reject.',
    ],
    hints: [
      'Never evaluate conversion and AOV separately — combine them per assigned visitor.',
      'Avoid stopping an A/B test early just because p < 0.05 looks good mid-test.',
    ],
  },
  {
    id: 'case-pdf-15', topicId: 'case-pdf-exp', sourceLabel: 'Case & Guesstimates PDF · Q15',
    title: 'Notification users appear more active', difficulty: 'Medium',
    context: 'Users who receive promotional notifications place more orders than users who do not. Does this prove notifications work? How would you evaluate the effect?',
    steps: [
      'Identify selection bias (existing activity, opt-in permissions, targeting rules).',
      'Design a randomized eligible-user holdout (intent-to-treat per assigned user).',
      'Track guardrails (opt-outs, uninstalls, complaints, fatigue, pull-forward orders).',
      'If randomization is impossible, discuss comparable cohorts and remaining confounding.',
    ],
    hints: [
      'Active users are much more likely to opt in to notifications in the first place.',
      'Measure across ALL assigned users, not just users who opened the notification.',
    ],
  },
  {
    id: 'case-pdf-16', topicId: 'case-pdf-exp', sourceLabel: 'Case & Guesstimates PDF · Q16',
    title: 'A rollout has no randomized control', difficulty: 'Hard',
    context: 'A support chatbot launches in one region, and average handling time falls the next month. How would you assess whether the chatbot caused the improvement?',
    steps: [
      'Verify metric definitions, staffing, logging, and whether easy tickets left the queue.',
      'Use difference-in-differences: before/after in rollout vs similar untreated region.',
      'Track total resolution time, repeat contacts, escalations, and customer satisfaction.',
      'State limitations (spillovers, selection) and propose a phased follow-up if needed.',
    ],
    hints: [
      'Check parallel pre-launch trends before trusting a comparison region.',
      'A shorter queue time does not mean better end-to-end support if repeat contacts jumped.',
    ],
  },
  {
    id: 'case-pdf-17', topicId: 'case-pdf-ops', sourceLabel: 'Case & Guesstimates PDF · Q17',
    title: 'Orders grow but profit declines', difficulty: 'Medium',
    context: 'A delivery business grows completed orders by 20%, but monthly operating profit falls. How would you identify what changed?',
    steps: [
      'Define operating profit, reconcile periods, and separate total profit vs contribution/order.',
      'Decompose revenue (volume, fees, commissions) and costs (variable, incentives, refunds, fixed).',
      'Segment contribution by city, distance band, customer segment, and time slot.',
      'Separate temporary investment from worsening unit economics and evaluate levers.',
    ],
    hints: [
      'Growth in subsidized or long-distance orders can reduce total profit.',
      'Evaluate pricing, incentive, or coverage changes with service-quality guardrails.',
    ],
  },
  {
    id: 'case-pdf-18', topicId: 'case-pdf-ops', sourceLabel: 'Case & Guesstimates PDF · Q18',
    title: 'Late deliveries increase', difficulty: 'Medium',
    context: 'The share of orders delivered late rises from 8% to 14%, although total daily order volume is nearly unchanged. How would you investigate?',
    steps: [
      'Verify the promised-delivery SLA definition and timestamp quality.',
      'Split delivery time into acceptance, prep, assignment, pickup wait, and travel (check peaks/distributions).',
      'Segment by zone, merchant, time slot, weather, and distance.',
      'Identify the bottleneck stage, estimate fix impact, and monitor on-time %, cost, cancellations.',
    ],
    hints: [
      'First check whether the promised time got tighter instead of deliveries getting slower.',
      'Flat daily volume can still hide sharper dinner-peak concentration.',
    ],
  },
  {
    id: 'case-pdf-19', topicId: 'case-pdf-ops', sourceLabel: 'Case & Guesstimates PDF · Q19',
    title: 'Product returns are increasing', difficulty: 'Medium',
    context: 'An online retailer sees its return rate rise from 6% to 10%. How would you identify the cause and recommend a response?',
    steps: [
      'Define unit vs order return rate using matured delivered-order cohorts; check policy/delay changes.',
      'Segment by category, seller, product, size, campaign, and customer (mix vs within-product).',
      'Inspect reason codes, sizing, damage, fulfilment errors, and total refund/shipping cost.',
      'Target top avoidable causes with audits/tests rather than blanket restrictive policies.',
    ],
    hints: [
      'Separate mix shift (selling more Fashion) from rate worsening inside the same product.',
      'Consider conversion and retention impact before tightening the return policy.',
    ],
  },
  {
    id: 'case-pdf-20', topicId: 'case-pdf-ops', sourceLabel: 'Case & Guesstimates PDF · Q20',
    title: 'Support cost per order is rising', difficulty: 'Medium',
    context: 'A marketplace has a 15% increase in support cost per completed order. How would you determine where to intervene?',
    steps: [
      'Verify numerator/denominator (in-house, outsourced, attribution, fixed vs variable).',
      'Break down cost/order = contacts/order × cost/contact (time, wage rate, channel mix).',
      'Analyze contact reason, repeat contacts, seller, fulfilment stage, and channel.',
      'Prioritize prevention and durable resolution over only shortening call time.',
    ],
    hints: [
      'Check if an upstream delivery or product problem is driving extra tickets.',
      'Cutting call time too aggressively can raise repeat contacts and total cost.',
    ],
  },
  {
    id: 'case-pdf-21', topicId: 'case-pdf-growth', sourceLabel: 'Case & Guesstimates PDF · Q21',
    title: 'Choose the next launch city', difficulty: 'Hard',
    context: 'A grocery-delivery company can launch in only one of two cities next quarter. What analysis would you perform to recommend a city?',
    steps: [
      'Clarify objective, budget, service promise, and time horizon.',
      'Compare serviceable households (not total population), frequency, willingness to pay, competition.',
      'Model contribution/order, CAC, repeat rate, capacity, and capex under low/base/high scenarios.',
      'Recommend one city with trade-offs, pilot plan, and expand/stop criteria.',
    ],
    hints: [
      'Use serviceable area demand, not raw city population.',
      'Compare both cities with consistent assumptions and sensitivity scenarios.',
    ],
  },
  {
    id: 'case-pdf-22', topicId: 'case-pdf-growth', sourceLabel: 'Case & Guesstimates PDF · Q22',
    title: 'Allocate a limited marketing budget', difficulty: 'Hard',
    context: 'You must allocate an additional marketing budget across search, social media and referral campaigns. Historical return on ad spend is highest for search. How would you decide?',
    steps: [
      'Clarify objective (incremental contribution, revenue, new customers) and attribution rules.',
      'Compare incremental and marginal returns instead of historical average ROAS.',
      'Include overlap, CAC, repeat value, channel capacity, and holdout/budget tests.',
      'Propose a staged allocation with learning budgets and reallocation rules.',
    ],
    hints: [
      'Search often captures people who already planned to buy (high average ROAS, low incrementality).',
      'Marginal returns usually drop as you push more spend into a saturated channel.',
    ],
  },
  {
    id: 'case-pdf-23', topicId: 'case-pdf-growth', sourceLabel: 'Case & Guesstimates PDF · Q23',
    title: 'Prioritize a customer segment', difficulty: 'Medium',
    context: 'A subscription business can focus its next quarter on students, working professionals or small businesses. How would you choose the priority segment?',
    steps: [
      'Clarify growth goal, product constraints, capacity, and non-overlapping segment definitions.',
      'Compare size, conversion, retention, price realization, CAC, and cost to serve using cohorts.',
      'Estimate expected incremental contribution and effort (note LTV uncertainty).',
      'Recommend a segment plus what a pilot must validate and what flips the decision.',
    ],
    hints: [
      'High revenue per account means little if sales/support cost is huge or churn is high.',
      'Rank segments by value, feasibility, and evidence confidence.',
    ],
  },
  {
    id: 'case-pdf-24', topicId: 'case-pdf-growth', sourceLabel: 'Case & Guesstimates PDF · Q24',
    title: 'Decide whether to expand store hours', difficulty: 'Medium',
    context: 'A retail chain is considering staying open two hours later at selected stores. How would you decide whether the change is worthwhile?',
    steps: [
      'Clarify stores, days, horizon, goal (profit vs access), and staffing/safety limits.',
      'Estimate incremental transactions/contribution (subtract demand shifted from earlier hours).',
      'Add incremental wages, security, utilities, and ops costs; compare candidate locations.',
      'Propose a matched-store/phased pilot with clear expand/stop criteria.',
    ],
    hints: [
      'Late-evening shoppers who used to come at 7 PM are shifted demand, not new demand.',
      'Expand only where incremental contribution exceeds incremental operating cost.',
    ],
  },

  // ---------- Part 2: Guesstimates (Q25–Q36) ----------
  {
    id: 'case-pdf-25', topicId: 'guest-demand', sourceLabel: 'Case & Guesstimates PDF · Q25',
    title: 'Monthly coffee cups sold in a city', difficulty: 'Easy',
    context: 'Estimate the number of prepared coffee cups sold in Bengaluru in a typical month. Exclude coffee made at home and packaged coffee beans or powder.',
    steps: [
      'Clarify city boundaries, month length, and office-cafeteria scope.',
      'Segment residents by age/occupation; estimate buyer share, buying days, cups/day.',
      'Apply formula: monthly cups = Σ (population × buyer share × buying days × cups/day).',
      'Cross-check supply-side (outlets × cups/day × operating days) and give low/base/high range.',
    ],
    hints: [
      'Separate cups sold from number of coffee drinkers, and avoid home/packaged coffee.',
      'Always cross-check demand-side (people) against supply-side (outlets).',
    ],
  },
  {
    id: 'case-pdf-26', topicId: 'guest-demand', sourceLabel: 'Case & Guesstimates PDF · Q26',
    title: 'Daily food-delivery orders', difficulty: 'Medium',
    context: 'Estimate completed food-delivery orders in Pune on a typical weekday. Include app-based restaurant deliveries, but exclude grocery delivery and dine-in orders.',
    steps: [
      'Clarify service area, all platforms combined, and completed orders (not meals/items).',
      'Split residents/households into groups; estimate active units, weekly orders, weekday share.',
      'Formula: weekday orders = active units × weekly orders/unit × weekday share.',
      'Cross-check with participating restaurants × avg platform orders/restaurant.',
    ],
    hints: [
      'Keep user-based and household-based assumptions separate (account for shared orders).',
      'Do not add platform user counts together without adjusting for multi-app overlap.',
    ],
  },
  {
    id: 'case-pdf-27', topicId: 'guest-demand', sourceLabel: 'Case & Guesstimates PDF · Q27',
    title: 'Passengers using a metro station', difficulty: 'Medium',
    context: 'Estimate passenger entries at a busy metro station on a normal working day. Count entries at that station, not entries plus exits or all trips through it.',
    steps: [
      'Clarify catchment area, operating hours, and interchange rules (normal weekday).',
      'Catchment formula: reachable people × travel rate × metro share × station entry share.',
      'Alternative: peak and off-peak time bands via gates/observed flow.',
      'Cross-check against gate throughput, train frequency, and station capacity.',
    ],
    hints: [
      'Do NOT double-count exits or through-passengers as entries.',
      'Sanity-check your final entry count against maximum physical gate/train capacity.',
    ],
  },
  {
    id: 'case-pdf-28', topicId: 'guest-revenue', sourceLabel: 'Case & Guesstimates PDF · Q28',
    title: 'Daily revenue of a roadside tea stall', difficulty: 'Easy',
    context: 'Estimate gross sales revenue for a roadside tea stall near an office district on a typical working day. Include tea and snacks, but do not estimate profit.',
    steps: [
      'Clarify hours, product mix, and customer types (revenue ≠ owner profit).',
      'Split day into morning, lunch, evening, quiet hours; estimate txns/hour, items, prices.',
      'Formula: Σ (units sold × selling price) — do NOT add txns × avg bill on top.',
      'Cross-check against footfall, conversion, service capacity, and report a range.',
    ],
    hints: [
      'Product-level sum and transactions × avg bill measure the same revenue — pick one and cross-check with the other.',
      'Model peak office breaks (morning & evening) separately from quiet afternoon hours.',
    ],
  },
  {
    id: 'case-pdf-29', topicId: 'guest-revenue', sourceLabel: 'Case & Guesstimates PDF · Q29',
    title: 'Annual paid-gym membership market', difficulty: 'Medium',
    context: 'Estimate annual consumer spending on gym memberships in Hyderabad. Exclude home equipment, free facilities and standalone sports coaching.',
    steps: [
      'Define city boundary, paid gyms, actual spending vs potential, and employer-paid plans.',
      'Segment residents by age, affordability, and fitness preference (paying share & paid months).',
      'Formula: Σ (paying members × paid months × effective monthly fee) — no double counting annual plans.',
      'Cross-check with gym count × paying members/gym × average annual spend.',
    ],
    hints: [
      'Paying membership penetration is much smaller than "people interested in fitness."',
      'Remember inactive paying members and people holding multiple memberships on the supply side.',
    ],
  },
  {
    id: 'case-pdf-30', topicId: 'guest-revenue', sourceLabel: 'Case & Guesstimates PDF · Q30',
    title: 'Monthly cinema ticket revenue', difficulty: 'Easy',
    context: 'Estimate monthly gross ticket revenue for a multiplex with six screens in a large city. Exclude food, advertising and parking revenue.',
    steps: [
      'Clarify tax inclusion, operating days, seat count, and month type.',
      'Estimate seats/screen, shows/day, occupancy, and realized price (split weekday/weekend).',
      'Formula: Σ (screens × seats × shows × days × occupancy × realized price).',
      'Cross-check sold tickets vs max seat-shows and test occupancy/price sensitivity.',
    ],
    hints: [
      'Never assume 100% occupancy or full ticket price — use realistic realized occupancy & avg price.',
      'Weekend peak shows have much higher occupancy and ticket prices than weekday mornings.',
    ],
  },
  {
    id: 'case-pdf-31', topicId: 'guest-capacity', sourceLabel: 'Case & Guesstimates PDF · Q31',
    title: 'Delivery riders needed during the dinner peak', difficulty: 'Hard',
    context: 'Estimate the number of active riders a food-delivery zone needs between 7 p.m. and 10 p.m. on a Friday. How would you account for operational constraints?',
    steps: [
      'Clarify demand, zone size, SLA target, batching, and active vs registered riders.',
      'Model short time intervals + full rider cycle (assign, pickup wait, travel, reposition).',
      'Formula: riders = orders/hr ÷ effective orders/rider-hr (apply availability ONCE).',
      'Add peak buffer, spatial imbalance check, breaks, and attendance for scheduled headcount.',
    ],
    hints: [
      'Do NOT average demand evenly over 7–10 PM — 8:00–8:45 PM is much busier.',
      'Do not apply a utilization penalty twice if throughput already reflects effective cycle time.',
    ],
  },
  {
    id: 'case-pdf-32', topicId: 'guest-capacity', sourceLabel: 'Case & Guesstimates PDF · Q32',
    title: 'Supermarket billing counters', difficulty: 'Medium',
    context: 'Estimate how many billing counters should be staffed at a supermarket during its busiest evening hour. The store wants to avoid long queues.',
    steps: [
      'Clarify waiting-time target, arrival pattern, counter types, and checkout mix.',
      'Estimate arrivals/hr and avg service time (scan, pay, bag); split small vs large baskets.',
      'Lower bound: workload counters = (transactions/hr × service mins) ÷ 60.',
      'Add headroom for variable arrivals/service times, breaks, and short-interval spikes.',
    ],
    hints: [
      'Workload counters = minimum average load (100% busy) — real queues explode without headroom.',
      'Separate express/small-basket checkouts from full-cart checkouts if service times differ sharply.',
    ],
  },
  {
    id: 'case-pdf-33', topicId: 'guest-capacity', sourceLabel: 'Case & Guesstimates PDF · Q33',
    title: 'Public EV charging points in a locality', difficulty: 'Hard',
    context: 'Estimate the number of public EV charging points needed in a residential locality. Count usable charging connectors, not charging stations.',
    steps: [
      'Clarify vehicle types, area, horizon, home-charging access, wait target, charger power.',
      'Estimate EVs × public-charging share × sessions/EV/day (+ separate visitor demand).',
      'Convert sessions to connector-hours (charge + turnaround) ÷ (open hrs × feasible occupancy).',
      'Check peak concurrency, downtime, slow vs fast chargers, and energy-delivered cross-check.',
    ],
    hints: [
      'Count connectors, not stations (one station can have multiple connectors).',
      'Include turnaround time between cars and realistic occupancy — connectors cannot stay 100% full.',
    ],
  },
  {
    id: 'case-pdf-34', topicId: 'guest-install', sourceLabel: 'Case & Guesstimates PDF · Q34',
    title: 'Refrigerators currently in use', difficulty: 'Easy',
    context: 'Estimate the number of household refrigerators currently in use in Chennai. Exclude commercial refrigerators and units held as shop inventory.',
    steps: [
      'Define city boundary and whether second fridges count (installed base ≠ annual sales).',
      'Estimate households = population ÷ avg household size; segment by housing/income.',
      'Formula: installed units = Σ (households × ownership share × fridges per owning HH).',
      'Cross-check with installed-base-to-replacement-sales ratio and sensitivity checks.',
    ],
    hints: [
      'Do NOT sum all historical sales — old units retire and leave use.',
      'Avoid applying the ownership percentage twice when multiplying by fridges per owning household.',
    ],
  },
  {
    id: 'case-pdf-35', topicId: 'guest-install', sourceLabel: 'Case & Guesstimates PDF · Q35',
    title: 'Annual smartphone purchases', difficulty: 'Medium',
    context: 'Estimate new smartphones purchased by residents of a large Indian city in one year. Exclude second-hand purchases and phones bought by visitors for use elsewhere.',
    steps: [
      'Clarify devices vs buyers, work/extra devices, and resident population scope.',
      'Estimate installed base, replacement cycle, first-time adopters, and net extra devices.',
      'Formula: replacement (base ÷ cycle yrs) + first-time adopters + net extra devices.',
      'Cross-check purchases/resident and plausible retail/online sales; test cycle assumptions.',
    ],
    hints: [
      'Separate replacement buyers from first-time adopters and extra-device buyers (no double counting).',
      'Rapid population/adoption growth weakens the simple steady-state (base ÷ cycle) formula.',
    ],
  },
  {
    id: 'case-pdf-36', topicId: 'guest-install', sourceLabel: 'Case & Guesstimates PDF · Q36',
    title: 'Annual washing-machine replacement demand', difficulty: 'Medium',
    context: 'Estimate annual household washing-machine purchases made specifically to replace existing machines in Jaipur. Exclude first-time buyers and commercial laundries.',
    steps: [
      'Define area, year, and failure + voluntary upgrade rules (replacement only, not total sales).',
      'Estimate households, ownership share, units/owning HH (and age bands if available).',
      'Formula: base ÷ avg replacement interval OR Σ (units in age band × annual replacement prob).',
      'Check repair behavior, early upgrades, installed-base age, and separate ownership vs failure uncertainty.',
    ],
    hints: [
      'Do NOT add first-time buyers — this question asks strictly for replacement demand.',
      'Do NOT add the simple steady-state estimate and the age-band estimate together — pick one.',
    ],
  },
];
