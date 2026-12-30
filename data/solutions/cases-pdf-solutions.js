/**
 * Solutions for Case Studies & Guesstimates PDF (Q01–Q36).
 * Dynamically imported ONLY after submitting your written answer.
 * Exact 4-step approaches aligned with case-studies-and-guesstimates-36-questions-and-approaches.pdf.
 */
export const CASE_PDF_SOLUTIONS = {
  'case-pdf-01': {
    title: 'Model Approach — Q01: Food-delivery sales are declining',
    steps: [
      { heading: '1. Clarify metric & tracking', body: 'Clarify whether sales means order value, platform revenue or completed orders. Confirm the comparison period, refund treatment and whether tracking or reporting changed.' },
      { heading: '2. Decompose the metric', body: 'Break order value into completed orders × average order value. Then separate active customers, orders per customer, basket size, prices and discounts. Compare with the same season last year where available.' },
      { heading: '3. Segment to locate the drop', body: 'Locate the change by city, new versus returning customers, acquisition channel, restaurant category and delivery slot. Check outages, stock availability, delivery fees and competitor activity only as hypotheses.' },
      { heading: '4. Prioritize & act', body: 'Prioritize the largest contributors to the absolute decline. Request supporting operational data, distinguish correlation from cause, and propose a targeted action with a metric to monitor.' },
    ],
    selfCheck: [
      'I clarified the exact sales definition, period, refunds, and tracking changes.',
      'I broke GMV into completed orders × AOV (and sub-drivers).',
      'I segmented before proposing causes and avoided treating hypotheses as facts.',
      'I prioritized the biggest absolute contributor and named a monitoring metric.',
    ],
  },
  'case-pdf-02': {
    title: 'Model Approach — Q02: Traffic is stable but revenue is falling',
    steps: [
      { heading: '1. Align scope & definitions', body: 'Check that visits and revenue cover the same dates, markets and channels. Confirm whether revenue is net of returns and cancellations, and whether attribution or tracking changed.' },
      { heading: '2. Apply the revenue equation', body: 'Use revenue = visits × purchase conversion × average order value before adjusting for refunds. Stable visits alone do not imply stable purchase intent or customer mix.' },
      { heading: '3. Segment & inspect friction', body: 'Compare device, source, landing page, new versus returning customers and product category. Investigate payment failures, unavailable items, lower-priced baskets and delayed returns.' },
      { heading: '4. Quantify & validate', body: 'Quantify which component explains the loss. Validate the leading explanation using funnel and transaction data before recommending a pricing, checkout or acquisition change.' },
    ],
    selfCheck: [
      'I challenged the claim that unchanged visits means unchanged demand.',
      'I used revenue = visits × conversion × AOV (plus refunds).',
      'I checked funnel/payment/stockout/mix drivers before recommending a fix.',
    ],
  },
  'case-pdf-03': {
    title: 'Model Approach — Q03: Customer acquisition cost suddenly rises',
    steps: [
      { heading: '1. Agree on CAC definition', body: 'Agree on the CAC definition: which acquisition costs are included and what qualifies as a new customer? Check paid versus blended CAC, attribution windows and conversion delays.' },
      { heading: '2. Separate cost vs volume', body: 'Separate changes in cost from changes in acquired customers. Compare impressions, clicks, lead conversion and paid subscription conversion using consistently matured acquisition cohorts.' },
      { heading: '3. Break down channels', body: 'Break down by channel, campaign, audience, geography and device. Examine auction costs, creative fatigue, lead quality, pricing changes and landing-page issues.' },
      { heading: '4. Check customer quality', body: 'Compare cohort quality and expected contribution, not CAC alone. Recommend reallocations or tests only after accounting for customer value and delayed conversions.' },
    ],
    selfCheck: [
      'I clarified paid vs blended CAC, cost scope, and attribution delays.',
      'I separated ad spend change from acquired-customer drop.',
      'I included cohort quality / LTV contribution, not CAC alone.',
    ],
  },
  'case-pdf-04': {
    title: 'Model Approach — Q04: Regional trends move in opposite directions',
    steps: [
      { heading: '1. Verify definitions & periods', body: 'Confirm whether the figures represent paid subscribers, trials or active viewers. Check region classification, billing failures and comparable reporting periods.' },
      { heading: '2. Reconcile subscriber flow', body: 'Reconcile opening subscribers + new subscriptions + reactivations − cancellations with closing subscribers for each region. Separate customer counts from growth percentages.' },
      { heading: '3. Compare regional drivers', body: 'Compare plan prices, acquisition offers, tenure, language preferences, content availability and connection quality. Test seasonality and campaign timing rather than assuming a cause.' },
      { heading: '4. Weight by base & revenue', body: 'Weight regional changes by their subscriber bases and revenue contribution. Recommend region-specific validation or interventions rather than treating aggregate growth as uniform.' },
    ],
    selfCheck: [
      'I reconciled opening + new + reactivations − cancellations = closing.',
      'I separated subscriber counts from percentage growth.',
      'I weighted regions by subscriber base and revenue contribution.',
    ],
  },
  'case-pdf-05': {
    title: 'Model Approach — Q05: Checkout completion drops after a release',
    steps: [
      { heading: '1. Validate release & logging', body: 'Validate release dates, purchase events and order records. Define funnel steps and use a consistent user or session denominator and conversion window.' },
      { heading: '2. Locate the funnel break', body: 'Compare product view → add to cart → checkout → payment attempt → successful order. Identify the first stage whose conversion changed.' },
      { heading: '3. Segment & inspect logs', body: 'Segment by app version, operating system, payment method, region and new versus returning users. Check crash logs, page latency, payment errors and unexpected charges.' },
      { heading: '4. Verify & respond', body: 'Compare affected users with a suitable unaffected group if possible; a before/after change alone is not proof. Recommend rollback or a targeted fix based on severity and verify recovery.' },
    ],
    selfCheck: [
      'I traced the full checkout funnel to find the first failing step.',
      'I segmented by app version, OS, payment method, and checked crash/payment logs.',
      'I noted before/after alone is not proof and recommended rollback/fix + verification.',
    ],
  },
  'case-pdf-06': {
    title: 'Model Approach — Q06: New users do not place a second order',
    steps: [
      { heading: '1. Use matured cohorts', body: 'Define a valid first and second order, including cancellation and refund rules. Use only acquisition cohorts that have had a full 30-day observation window.' },
      { heading: '2. Compare cohort trends', body: 'Measure second-order rate and time to second order by acquisition cohort. Compare with historical cohorts rather than mixing old and newly acquired users.' },
      { heading: '3. Inspect experience & segment', body: 'Inspect channel, first-order discount, delivery quality, substitutions, basket category and service area. Compare customer needs and natural purchase frequency across segments.' },
      { heading: '4. Diagnose & experiment', body: 'Identify whether the issue is acquisition quality, first-order experience or lack of repeat value. Propose a focused experiment and monitor contribution margin as well as repeat rate.' },
    ],
    selfCheck: [
      'I used only cohorts with a full 30-day observation window.',
      'I checked channel/discount quality vs first-order experience vs repeat value.',
      'I paired repeat rate with contribution margin.',
    ],
  },
  'case-pdf-07': {
    title: 'Model Approach — Q07: Sign-ups rise but activation does not',
    steps: [
      { heading: '1. Define activation & maturity', body: 'Define activation and the allowed time after sign-up. Check whether the new sign-up cohort has matured and whether the activation event is recorded correctly.' },
      { heading: '2. Map unique-user funnel', body: 'Map sign-up → verification → account setup → first budget. Calculate stage conversion and elapsed time, using unique users rather than raw event counts.' },
      { heading: '3. Segment sources & flow', body: 'Compare campaign sources, user intent, device, onboarding version and verification failures. Look for lower-quality acquisition or added onboarding friction.' },
      { heading: '4. Isolate cause & test', body: 'Separate additional low-intent users from a genuine product problem. Suggest the smallest test that addresses the failing step and evaluate activation and downstream retention.' },
    ],
    selfCheck: [
      'I counted unique users per step (not raw events) with matured cohorts.',
      'I separated low-intent acquisition from onboarding friction.',
      'I proposed a minimal test tracking both activation and downstream retention.',
    ],
  },
  'case-pdf-08': {
    title: 'Model Approach — Q08: Retention improves while active users decline',
    steps: [
      { heading: '1. Clarify definitions', body: 'Clarify retention cohorts, the activity event and MAU definitions. Ensure all compared cohorts have completed the observation window.' },
      { heading: '2. Decompose MAU', body: 'Decompose active users into new, retained and resurrected users without double counting. Better cohort retention can coexist with a smaller inflow of new users.' },
      { heading: '3. Check mix shift', body: 'Compare cohort sizes and retention by source, plan and learner segment. Check whether an average improved because the mix shifted toward a small, high-retention group.' },
      { heading: '4. Explain & act', body: 'Explain which population and time period each metric describes. Recommend acquisition or engagement action based on the contribution to the MAU decline, not the retention headline alone.' },
    ],
    selfCheck: [
      'I explained the two reports are NOT necessarily inconsistent.',
      'I decomposed MAU into new + retained + resurrected users.',
      'I checked cohort sizes and segment mix shift (Simpson’s paradox).',
    ],
  },
  'case-pdf-09': {
    title: 'Model Approach — Q09: Assess a new express-delivery option',
    steps: [
      { heading: '1. Clarify objective & scope', body: 'Clarify the objective: incremental profit, faster delivery, retention or willingness to pay. Define eligible orders and the promised service level.' },
      { heading: '2. Pick primary & supporting KPIs', body: 'Choose a primary outcome tied to that objective, such as incremental contribution per eligible customer. Track adoption and on-time delivery as supporting metrics.' },
      { heading: '3. Set guardrails', body: 'Set guardrails for regular-delivery delays, cancellations, support contacts and customer satisfaction. Check whether express orders replace existing orders instead of adding value.' },
      { heading: '4. Design controlled rollout', body: 'Use a controlled rollout where feasible and monitor a sufficient window for repeat behavior. Consider operational spillovers when choosing the randomization unit.' },
    ],
    selfCheck: [
      'I chose a business-aligned primary metric (e.g., incremental contribution/customer).',
      'I included guardrails (regular delays, cancellations, cannibalization).',
      'I noted operational spillovers when designing the rollout/experiment.',
    ],
  },
  'case-pdf-10': {
    title: 'Model Approach — Q10: Assess a subscription plan',
    steps: [
      { heading: '1. Clarify goal & groups', body: 'Clarify the business goal and whether the plan targets new or existing customers. Define free trials, paid members and renewal eligibility separately.' },
      { heading: '2. Measure unit economics', body: 'Track incremental contribution per eligible customer, including membership revenue, order margin, delivery subsidy and servicing costs.' },
      { heading: '3. Track behavior & incrementality', body: 'Use adoption, order frequency, renewal, cancellation and repeat purchase as supporting measures. Separate genuine incremental orders from purchases members would have made anyway.' },
      { heading: '4. Compare over billing cycles', body: 'Compare suitable treatment and control groups over multiple billing cycles. Watch for heavy users whose benefits cost more than their incremental contribution.' },
    ],
    selfCheck: [
      'I looked beyond memberships sold to incremental contribution minus subsidies.',
      'I separated trials, paid members, and renewals.',
      'I checked multi-cycle retention and unprofitable heavy users.',
    ],
  },
  'case-pdf-11': {
    title: 'Model Approach — Q11: Assess a recommendation feature',
    steps: [
      { heading: '1. Define goal & denominator', body: 'Clarify whether the goal is discovery, meaningful engagement or subscriber retention. Define a valid recommendation impression and avoid changing the denominator between variants.' },
      { heading: '2. Measure downstream value', body: 'Track downstream outcomes such as successful plays, satisfied viewing sessions or retained viewers, rather than optimizing clicks alone.' },
      { heading: '3. Set guardrails & cannibalization', body: 'Monitor early exits, hides, complaints, content diversity, latency and outcomes for new users. Check whether the feature merely shifts viewing from another surface.' },
      { heading: '4. Experiment & watch novelty', body: 'Evaluate incremental outcomes using a controlled experiment if feasible. Review novelty effects and longer-term behavior before a full rollout.' },
    ],
    selfCheck: [
      'I looked past CTR to completed plays/satisfied sessions/retention.',
      'I included guardrails (early exits, hides, diversity, latency, surface cannibalization).',
      'I checked novelty effects before full rollout.',
    ],
  },
  'case-pdf-12': {
    title: 'Model Approach — Q12: Assess a self-service analytics dashboard',
    steps: [
      { heading: '1. Define users & baseline', body: 'Identify target users and the decisions or tasks the dashboard should support. Establish a baseline for repeated requests and turnaround time.' },
      { heading: '2. Pick primary & usage metrics', body: 'Choose task completion or reduction in comparable manual requests as a primary outcome. Use active users, repeat usage and relevant report interactions as supporting measures.' },
      { heading: '3. Audit quality & friction', body: 'Check data accuracy, freshness, access issues and time spent finding an answer. Low usage may reflect poor awareness or a dashboard that does not solve the intended task.' },
      { heading: '4. Combine logs & feedback', body: 'Compare similar teams or a phased rollout while accounting for workload changes. Combine usage logs with user feedback and verify that reduced requests are not unmet demand.' },
    ],
    selfCheck: [
      'I set a baseline for manual requests and turnaround time.',
      'I tracked both request reduction and active/repeat usage.',
      'I checked that fewer requests did not simply mean unmet demand or frustration.',
    ],
  },
  'case-pdf-13': {
    title: 'Model Approach — Q13: Sales rise during a discount campaign',
    steps: [
      { heading: '1. Measure true contribution', body: 'Clarify the goal and measure net revenue, completed orders and contribution after discount and fulfilment costs. Check comparable weekdays, holidays and seasonality.' },
      { heading: '2. Estimate incrementality', body: 'Estimate incremental outcomes using a randomized holdout if available. Otherwise discuss a credible comparison group and the limitations of a before/after comparison.' },
      { heading: '3. Check pull-forward & mix', body: 'Check new versus returning buyers, product mix, stockouts and purchases pulled forward from later weeks. Include post-campaign behavior and cannibalization.' },
      { heading: '4. Recommend carefully', body: 'Recommend repetition only if incremental value supports it. State uncertainty, operational constraints and the next test rather than equating higher sales with higher profit.' },
    ],
    selfCheck: [
      'I evaluated post-discount contribution (not just +18% sales).',
      'I accounted for pull-forward demand, cannibalization, and seasonality.',
      'I proposed a randomized holdout or acknowledged before/after limits.',
    ],
  },
  'case-pdf-14': {
    title: 'Model Approach — Q14: A checkout experiment gives mixed results',
    steps: [
      { heading: '1. Check test validity', body: 'Check random assignment, exposure logging, sample balance and the intended experiment duration. Confirm that both metrics use the same eligible population.' },
      { heading: '2. Use the combined primary KPI', body: 'Evaluate the agreed primary business outcome, such as revenue or contribution per assigned visitor. Avoid deciding from conversion or average order value in isolation.' },
      { heading: '3. Guard against bad stats habits', body: 'Inspect uncertainty, cancellations, payment failures and pre-specified important segments. Do not cherry-pick a favorable segment or repeatedly stop the test when results look good.' },
      { heading: '4. Make a clear call', body: 'Explain the trade-off and whether the evidence is conclusive. Recommend launch, further testing or rejection against the primary outcome and guardrails.' },
    ],
    selfCheck: [
      'I combined conversion and AOV into revenue/contribution per assigned visitor.',
      'I audited randomization, logging, sample balance, and test duration.',
      'I avoided peeking/early stopping and cherry-picking segments.',
    ],
  },
  'case-pdf-15': {
    title: 'Model Approach — Q15: Notification users appear more active',
    steps: [
      { heading: '1. Flag selection bias', body: 'Check how recipients are selected. Existing activity, notification permissions and campaign targeting can make recipients different before any message is sent.' },
      { heading: '2. Propose randomized holdout', body: 'Propose a randomized eligible-user holdout. Measure orders or contribution per assigned user over a stated window, not just among people who opened the notification.' },
      { heading: '3. Track user-fatigue guardrails', body: 'Track opt-outs, uninstall rates, complaints and fatigue as guardrails. Check whether immediate purchases replace purchases that would occur later.' },
      { heading: '4. State non-causal limit', body: 'If randomization is unavailable, describe a comparable cohort analysis and remaining confounding. Do not present an observational difference as a proven causal effect.' },
    ],
    selfCheck: [
      'I explained why the correlation does NOT prove notifications caused more orders.',
      'I proposed a randomized eligible-user holdout (measured on assigned users).',
      'I included opt-out/uninstall/fatigue guardrails.',
    ],
  },
  'case-pdf-16': {
    title: 'Model Approach — Q16: A rollout has no randomized control',
    steps: [
      { heading: '1. Audit definition & queue mix', body: 'Confirm stable handling-time definitions and whether the ticket mix, staffing or logging changed. Check whether the chatbot resolved easy tickets outside the measured queue.' },
      { heading: '2. Compare trends (DiD)', body: 'Compare trends before and after launch in the rollout region and a similar untreated region. Look for concurrent changes and whether pre-launch trends were reasonably comparable.' },
      { heading: '3. Track end-to-end metrics', body: 'Track total resolution time, repeat contacts, escalation and satisfaction alongside handling time. A faster measured queue may not mean a better end-to-end experience.' },
      { heading: '4. Communicate limits', body: 'Present the comparison as evidence with limitations, including spillovers and selection. Recommend a controlled or phased follow-up where uncertainty remains material.' },
    ],
    selfCheck: [
      'I checked whether easy tickets were simply deflected outside the queue.',
      'I compared before/after trends against a similar untreated region (checking pre-trends).',
      'I paired handling time with repeat contacts, escalations, and CSAT.',
    ],
  },
  'case-pdf-17': {
    title: 'Model Approach — Q17: Orders grow but profit declines',
    steps: [
      { heading: '1. Reconcile profit definitions', body: 'Define operating profit and reconcile revenue and costs over comparable periods. Separate total profit from contribution per order.' },
      { heading: '2. Decompose P&L', body: 'Break revenue into order volume, fees, commissions and other income. Break costs into variable costs, incentives, refunds and fixed operating expenses.' },
      { heading: '3. Segment contribution', body: 'Compare contribution by city, distance band, customer segment and time slot. Check whether growth shifted toward subsidized or expensive-to-serve orders.' },
      { heading: '4. Distinguish investment vs leak', body: 'Quantify the main drivers and distinguish temporary investment from worsening unit economics. Evaluate changes to pricing, incentives or coverage with service-quality guardrails.' },
    ],
    selfCheck: [
      'I separated total profit from contribution per order.',
      'I broke down variable, incentive, refund, and fixed cost drivers.',
      'I checked whether growth shifted toward unprofitable segments/distances.',
    ],
  },
  'case-pdf-18': {
    title: 'Model Approach — Q18: Late deliveries increase',
    steps: [
      { heading: '1. Check promised SLA first', body: 'Verify the promised-delivery definition and timestamp quality. Check whether the promise became tighter rather than actual deliveries becoming slower.' },
      { heading: '2. Break down stage times', body: 'Split order time into acceptance, preparation, rider assignment, pickup waiting and travel. Compare distributions and peak-hour delays, not only daily averages.' },
      { heading: '3. Segment peaks & zones', body: 'Segment by zone, merchant, time slot, weather and distance. Inspect peak demand, rider availability and preparation bottlenecks; unchanged daily volume can hide peak concentration.' },
      { heading: '4. Fix & monitor', body: 'Identify the constrained stage and estimate the impact of a targeted change. Monitor on-time rate, cost per order and cancellations after implementation.' },
    ],
    selfCheck: [
      'I checked whether the promised SLA got tighter first.',
      'I split total delivery time into individual operational stages.',
      'I looked at peak-hour distributions rather than only daily averages.',
    ],
  },
  'case-pdf-19': {
    title: 'Model Approach — Q19: Product returns are increasing',
    steps: [
      { heading: '1. Use matured cohorts', body: 'Define returned units versus returned orders and use delivered-order cohorts with enough time to return. Check policy changes and return-recording delays.' },
      { heading: '2. Separate mix vs rate', body: 'Compare category, seller, product, size, campaign and customer segments. Separate a shift toward high-return products from worse returns within a product.' },
      { heading: '3. Inspect reasons & costs', body: 'Review reason codes, product descriptions, sizing, damage, fulfilment errors and customer feedback. Quantify refund, shipping and recoverable inventory costs.' },
      { heading: '4. Act selectively', body: 'Target the largest avoidable causes and validate with audits or a test. Avoid a blanket restrictive policy without considering conversion, retention and legitimate customer issues.' },
    ],
    selfCheck: [
      'I used matured delivered-order cohorts and checked policy changes.',
      'I separated product mix shift from worsening return rates within a product.',
      'I avoided recommending a blanket return restriction without checking conversion/retention.',
    ],
  },
  'case-pdf-20': {
    title: 'Model Approach — Q20: Support cost per order is rising',
    steps: [
      { heading: '1. Audit numerator/denominator', body: 'Check the numerator and denominator: staffing cost, outsourced support, completed orders and ticket attribution. Separate fixed and variable costs.' },
      { heading: '2. Apply the cost formula', body: 'Use cost per order = contacts per order × cost per contact for consistently allocated costs. Split cost per contact into handling time, staffing rates and channel mix.' },
      { heading: '3. Find upstream triggers', body: 'Analyze contact reason, repeat contacts, seller, fulfilment stage and channel. Check whether an upstream product or delivery issue is generating more support demand.' },
      { heading: '4. Prevent, don’t rush calls', body: 'Prioritize prevention and durable resolution over simply shortening calls. Monitor repeat contacts, resolution, satisfaction and total cost to avoid shifting costs elsewhere.' },
    ],
    selfCheck: [
      'I decomposed cost/order = contacts/order × cost/contact.',
      'I checked upstream product/delivery issues driving ticket volume.',
      'I warned against simply shortening call times at the expense of repeat contacts.',
    ],
  },
  'case-pdf-21': {
    title: 'Model Approach — Q21: Choose the next launch city',
    steps: [
      { heading: '1. Clarify decision criteria', body: 'Clarify the objective, budget, service promise and launch horizon. Agree on whether success means contribution, customer growth or strategic coverage.' },
      { heading: '2. Compare serviceable demand', body: 'Compare serviceable households, purchase frequency, willingness to pay, competition and reachable demand. Separate total city population from the area the business can actually serve.' },
      { heading: '3. Build consistent scenarios', body: 'Estimate order contribution, acquisition cost, repeat behavior, fulfilment capacity and upfront investment. Use consistent assumptions and low/base/high scenarios for both cities.' },
      { heading: '4. Recommend with pilot gates', body: 'Recommend a city with explicit trade-offs, break-even drivers and risks. Propose a limited pilot and measurable expansion or stop criteria rather than relying on market size alone.' },
    ],
    selfCheck: [
      'I used serviceable households instead of raw city population.',
      'I compared unit economics + capex under low/base/high scenarios.',
      'I proposed a pilot with clear expand/stop criteria.',
    ],
  },
  'case-pdf-22': {
    title: 'Model Approach — Q22: Allocate a limited marketing budget',
    steps: [
      { heading: '1. Clarify objective & attribution', body: 'Clarify whether the objective is incremental contribution, revenue or new customers. Check attribution windows, customer quality and how each channel reports conversions.' },
      { heading: '2. Use marginal/incremental ROI', body: 'Compare incremental and marginal returns, not just historical average ROAS. Search may capture customers who already intended to buy, and returns may fall at higher spend.' },
      { heading: '3. Check overlap & uncertainty', body: 'Include audience overlap, acquisition cost, repeat behavior, channel capacity and measurement uncertainty. Use holdouts or budget tests where feasible.' },
      { heading: '4. Allocate in stages', body: 'Recommend a staged allocation with learning budgets and reallocation rules. Explain why neither equal allocation nor putting everything into the best historical channel is automatically justified.' },
    ],
    selfCheck: [
      'I rejected putting 100% into search based solely on historical average ROAS.',
      'I explained marginal/incremental returns and diminishing returns.',
      'I proposed staged allocation + learning/holdout tests.',
    ],
  },
  'case-pdf-23': {
    title: 'Model Approach — Q23: Prioritize a customer segment',
    steps: [
      { heading: '1. Define goal & overlaps', body: 'Clarify the growth goal, product constraints and available sales or support capacity. Define segments consistently and identify overlaps.' },
      { heading: '2. Compare cohort economics', body: 'Compare reachable segment size, conversion, retention, price realization, acquisition cost and cost to serve. Use cohort evidence rather than revenue alone.' },
      { heading: '3. Weigh effort & uncertainty', body: 'Estimate expected incremental contribution and implementation effort. Treat long-term customer value as uncertain when retention history is short.' },
      { heading: '4. Recommend with test criteria', body: 'Recommend a segment based on value, feasibility and confidence in the evidence. State what a pilot must validate and what result would change the recommendation.' },
    ],
    selfCheck: [
      'I compared size, conversion, retention, CAC, and cost to serve (not just revenue).',
      'I flagged LTV uncertainty when retention history is short.',
      'I stated what pilot result would change the recommendation.',
    ],
  },
  'case-pdf-24': {
    title: 'Model Approach — Q24: Decide whether to expand store hours',
    steps: [
      { heading: '1. Clarify scope & constraints', body: 'Clarify the stores, days and decision horizon. Determine whether the objective is incremental profit or customer access, and identify staffing and safety constraints.' },
      { heading: '2. Estimate incremental demand', body: 'Estimate additional transactions and contribution during the extra hours. Account for customers moving purchases from earlier hours rather than creating incremental demand.' },
      { heading: '3. Include incremental costs', body: 'Include wages, security, utilities and operational costs. Compare locations using evening footfall, nearby activity and historical demand patterns.' },
      { heading: '4. Pilot before rolling out', body: 'Propose a matched-store or phased pilot with contribution and employee/service guardrails. Recommend expansion only where the incremental benefit exceeds the incremental cost.' },
    ],
    selfCheck: [
      'I subtracted demand shifted from earlier store hours.',
      'I included extra wages, security, utilities, and operating costs.',
      'I proposed a matched-store or phased pilot before expanding chain-wide.',
    ],
  },

  // ---------- Part 2: Guesstimates (Q25–Q36) ----------
  'case-pdf-25': {
    title: 'Model Approach — Q25: Monthly coffee cups sold in a city',
    steps: [
      { heading: '1. Define boundaries & scope', body: 'Confirm city boundaries, month length and whether office-cafeteria purchases count. Separate cups sold from people drinking coffee.' },
      { heading: '2. Segment residents', body: 'Start with residents by relevant age or occupation segment. Estimate the share buying prepared coffee, buying days per month and cups per buying day. Add net visitor or commuter demand only if not already included.' },
      { heading: '3. Compute demand-side', body: 'Use monthly cups = sum of segment population × buyer share × buying days × cups per buying day. State each assumption explicitly; adjust weekday and weekend behavior where useful.' },
      { heading: '4. Cross-check supply-side', body: 'Cross-check using outlets × cups per outlet per day × operating days, across outlet types. Test buyer share and purchase frequency with low/base/high assumptions; avoid counting the same office and cafe purchase twice.' },
    ],
    selfCheck: [
      'I excluded home-made coffee and packaged beans/powder.',
      'I separated residents/drinkers from cups sold and stated every assumption.',
      'I cross-checked demand-side with outlets (supply-side) and gave a range.',
    ],
  },
  'case-pdf-26': {
    title: 'Model Approach — Q26: Daily food-delivery orders',
    steps: [
      { heading: '1. Clarify scope & unit', body: 'Clarify the service area and whether you are estimating all platforms together. Define completed orders, not meals, items or delivery attempts.' },
      { heading: '2. Segment ordering units', body: 'Split residents into plausible customer groups or households. Estimate active ordering units, weekly ordering frequency and the weekday share; account for shared orders.' },
      { heading: '3. Compute weekday orders', body: 'Use orders per weekday = active ordering units × weekly orders per unit × share of weekly orders occurring on the chosen weekday. Keep user-based and household-based assumptions separate.' },
      { heading: '4. Cross-check restaurants', body: 'Cross-check with participating restaurants × typical platform orders per restaurant. Test frequency and adoption, consider office-area demand, and do not add platform user counts without adjusting for overlap.' },
    ],
    selfCheck: [
      'I defined completed orders (excluding groceries and dine-in).',
      'I did NOT mix user-based and household-based assumptions or ignore multi-app overlap.',
      'I cross-checked with restaurant-level order supply.',
    ],
  },
  'case-pdf-27': {
    title: 'Model Approach — Q27: Passengers using a metro station',
    steps: [
      { heading: '1. Clarify catchment & rules', body: 'Clarify the station catchment, operating hours and whether interchange passengers count. Exclude a special event day unless specifically requested.' },
      { heading: '2. Catchment approach', body: 'Use a catchment approach: reachable residents and workers × travel participation × metro share × probability of entering at this station. Add other trip purposes without duplicating commuters.' },
      { heading: '3. Gate/time-band alternative', body: 'Alternatively estimate entries by peak and off-peak time bands using gates or observed flow. Distinguish a person from an entry when someone enters more than once.' },
      { heading: '4. Capacity sanity check', body: 'Cross-check against gate throughput, train frequency and plausible station boardings. Test catchment size and mode share; ensure the estimate does not exceed practical station capacity.' },
    ],
    selfCheck: [
      'I counted entries ONLY (not entries + exits or through-trips).',
      'I distinguished unique riders from total entries.',
      'I sanity-checked against gate throughput and train capacity.',
    ],
  },
  'case-pdf-28': {
    title: 'Model Approach — Q28: Daily revenue of a roadside tea stall',
    steps: [
      { heading: '1. Scope revenue, not profit', body: 'Clarify opening hours, product categories and whether the stall serves office workers, commuters or both. Keep revenue separate from owner earnings.' },
      { heading: '2. Split by time bands', body: 'Split the day into morning, lunch, evening and quieter hours. Estimate transactions per hour, items per transaction and selling prices for each category.' },
      { heading: '3. Calculate gross sales', body: 'Use daily revenue = sum of units sold by product × selling price. An alternative is transactions × average bill; do not add this to the product calculation because it estimates the same sales.' },
      { heading: '4. Capacity & range check', body: 'Cross-check implied customers against footfall, conversion and service capacity. Test peak-hour traffic and product mix, and report a plausible range rather than an assumed exact daily total.' },
    ],
    selfCheck: [
      'I estimated gross revenue (NOT profit).',
      'I split the day into peak vs quiet hours.',
      'I avoided double-counting product sales + transactions × avg bill.',
    ],
  },
  'case-pdf-29': {
    title: 'Model Approach — Q29: Annual paid-gym membership market',
    steps: [
      { heading: '1. Define market scope', body: 'Define city boundaries, paid gyms and whether the market means actual annual spending or potential demand. Clarify how employer-paid memberships are treated.' },
      { heading: '2. Segment paying members', body: 'Segment eligible residents by age, affordability and exercise preference. Estimate paying membership penetration and actual paid months, not just people interested in fitness.' },
      { heading: '3. Compute annual spend', body: 'Use annual spending = sum of paying members × paid months per year × effective monthly fee. For annual plans, use the actual annual payment and avoid counting it again as monthly fees.' },
      { heading: '4. Cross-check gym supply', body: 'Cross-check with gym counts × paying members per gym × average annual spend. Adjust for inactive but paying members and multiple memberships; test penetration and realized fees.' },
    ],
    selfCheck: [
      'I separated actual paying members from people merely interested in fitness.',
      'I avoided double-counting annual plans as monthly fees.',
      'I cross-checked using gym count × members/gym × annual spend.',
    ],
  },
  'case-pdf-30': {
    title: 'Model Approach — Q30: Monthly cinema ticket revenue',
    steps: [
      { heading: '1. Fix tax & time conventions', body: 'Clarify whether gross revenue includes taxes and use one convention consistently. Confirm operating days, seat counts and the type of month.' },
      { heading: '2. Split peak vs off-peak', body: 'Estimate seats per screen, shows per day, occupancy and realized ticket prices. Split weekdays/weekends and peak/off-peak shows if the differences are material.' },
      { heading: '3. Calculate ticket revenue', body: 'Use ticket revenue = sum of screens × seats × shows × days × occupancy × realized price for each time band. Do not use full seat capacity as actual ticket sales.' },
      { heading: '4. Cross-check & range', body: 'Cross-check sold tickets and maximum possible seat-shows. Consider release schedules, discounts and premium seats; vary occupancy and realized price to show a sensible range.' },
    ],
    selfCheck: [
      'I excluded food, advertising, and parking revenue.',
      'I split weekdays vs weekends (and peak vs off-peak).',
      'I used realistic occupancy and realized price, not 100% capacity.',
    ],
  },
  'case-pdf-31': {
    title: 'Model Approach — Q31: Delivery riders needed during the dinner peak',
    steps: [
      { heading: '1. Define active vs registered', body: 'Clarify completed-order demand, zone boundaries, service-time target and whether riders can batch deliveries. Distinguish riders active at once from total registered riders.' },
      { heading: '2. Model short intervals & cycle', body: 'Estimate demand in short time intervals rather than spreading all evening orders evenly. Build a rider cycle from assignment, pickup wait, travel and repositioning.' },
      { heading: '3. Compute interval rider need', body: 'Use interval rider need = orders per hour ÷ effective orders per rider-hour. If using cycle time, apply productive availability once; do not add another utilization penalty to an already effective throughput.' },
      { heading: '4. Add operational buffers', body: 'Check the busiest interval, spatial imbalance and reliability buffer. Test cycle time, batching and demand; translate active rider need into scheduled riders only after accounting for breaks and attendance.' },
    ],
    selfCheck: [
      'I modeled peak sub-intervals (not flat 3-hour average) and full rider cycle time.',
      'I applied productive availability ONCE (no double utilization penalty).',
      'I separated active rider need from scheduled headcount (breaks/attendance).',
    ],
  },
  'case-pdf-32': {
    title: 'Model Approach — Q32: Supermarket billing counters',
    steps: [
      { heading: '1. Clarify queue target', body: 'Clarify the waiting-time target, customer arrival pattern, available counter types and whether every shopper joins a staffed checkout.' },
      { heading: '2. Estimate load & basket mix', body: 'Estimate transactions arriving per hour and average service time from scanning, payment and bagging. Separate small baskets from large baskets when service times differ.' },
      { heading: '3. Lower-bound workload', body: 'Start with workload counters = transactions per hour × service minutes per transaction ÷ 60. Treat this as a lower bound, not a guarantee that queues will be acceptable.' },
      { heading: '4. Add queue headroom', body: 'Add headroom for variable arrivals and service times, and account for breaks. Check short-interval peaks and use observed queue data or simulation before making a precise waiting-time promise.' },
    ],
    selfCheck: [
      'I computed the lower bound = (txns/hr × service mins) ÷ 60.',
      'I explained why the lower bound alone creates long queues without headroom.',
      'I accounted for breaks, basket-size mix, and short-interval spikes.',
    ],
  },
  'case-pdf-33': {
    title: 'Model Approach — Q33: Public EV charging points in a locality',
    steps: [
      { heading: '1. Define connectors & scope', body: 'Clarify the vehicle types, service area, planning horizon and whether home charging is available. Define the acceptable wait and charger power.' },
      { heading: '2. Estimate daily sessions', body: 'Estimate EVs × share using public charging × public sessions per vehicle per day. Add visitor demand separately only if it is outside the resident estimate.' },
      { heading: '3. Convert to connectors', body: 'Convert sessions to connector-hours using charging duration and turnaround time. Divide by available operating hours and a feasible occupancy level, then check peak concurrent demand.' },
      { heading: '4. Cross-check constraints', body: 'Check location access, equipment downtime and differences between slow and fast charging. Test public-charging dependence and session duration; energy delivered provides an additional cross-check.' },
    ],
    selfCheck: [
      'I counted usable connectors, not stations.',
      'I included turnaround time, feasible occupancy, and peak concurrency.',
      'I noted home-charging share and charger-speed differences.',
    ],
  },
  'case-pdf-34': {
    title: 'Model Approach — Q34: Refrigerators currently in use',
    steps: [
      { heading: '1. Installed base, not sales', body: 'Define city boundaries and whether second refrigerators count. This is an installed-base estimate, not annual sales.' },
      { heading: '2. Segment households', body: 'Estimate households from population and average household size. Segment by housing or affordability where ownership differs materially.' },
      { heading: '3. Compute functional units', body: 'Use installed units = sum of households × ownership share × average refrigerators per owning household. Count functional units in use and avoid applying ownership twice.' },
      { heading: '4. Cross-check retirement', body: 'Cross-check using a reasonable installed-base-to-replacement-sales relationship. Test household size and ownership penetration; do not add every historical purchase because older units leave use.' },
    ],
    selfCheck: [
      'I estimated installed base (not annual sales) and excluded commercial/shop units.',
      'I avoided applying ownership share twice.',
      'I accounted for units retiring from use.',
    ],
  },
  'case-pdf-35': {
    title: 'Model Approach — Q35: Annual smartphone purchases',
    steps: [
      { heading: '1. Define device scope', body: 'Clarify whether the estimate counts devices or buyers, and whether work phones and extra devices are included. Use the resident population consistently.' },
      { heading: '2. Separate buyer types', body: 'Estimate the smartphone installed base, typical replacement cycle, first-time adopters and net additions of extra devices. Replacement buyers are not the same as new adopters.' },
      { heading: '3. Compute annual units', body: 'For a steady-state approximation, annual replacement units = installed base ÷ average replacement interval in years. Add first-time adoption and net extra-device demand without double counting; note that rapid growth can weaken this approximation.' },
      { heading: '4. Cross-check & test', body: 'Cross-check implied purchases per resident and plausible retail/online sales. Test replacement interval and adoption growth; distinguish a new-device sale from the disposal or resale of an old phone.' },
    ],
    selfCheck: [
      'I excluded second-hand sales and visitor purchases.',
      'I separated replacement buyers, first-time adopters, and net extra devices.',
      'I noted how rapid growth weakens steady-state base ÷ cycle.',
    ],
  },
  'case-pdf-36': {
    title: 'Model Approach — Q36: Annual washing-machine replacement demand',
    steps: [
      { heading: '1. Replacement demand only', body: 'Define the geographic area, year and whether replacement after failure and voluntary upgrades both count. This question asks for replacement demand, not total category sales.' },
      { heading: '2. Estimate installed base', body: 'Estimate households, machine ownership and units per owning household. If information is available, divide the installed base into age groups.' },
      { heading: '3. Choose one replacement formula', body: 'Use installed base ÷ average replacement interval as a rough steady-state estimate. With age data, instead sum units in each age group × its annual replacement probability; do not add both estimates.' },
      { heading: '4. Test uncertainty', body: 'Check repair behavior, early upgrades and whether the installed base is young or rapidly growing. Test the replacement interval and distinguish uncertainty in ownership from uncertainty in failure rates.' },
    ],
    selfCheck: [
      'I excluded first-time buyers and commercial laundries.',
      'I did NOT add both steady-state and age-band estimates together.',
      'I separated uncertainty in ownership from uncertainty in failure/replacement rate.',
    ],
  },
};
