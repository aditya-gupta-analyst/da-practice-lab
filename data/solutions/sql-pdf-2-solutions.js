/** SQL PDF Solutions Q36–Q70. Loaded ONLY after passing. */
export const SQL_PDF_2_SOLUTIONS = {
  "sql-q36": {
    "summary": "Sequence with LEAD() across full history first, then filter February rows.",
    "alternatives": [
      {
        "label": "LEAD in CTE + Filter (PDF answer)",
        "code": "WITH sequenced AS (\n  SELECT *, LEAD(purchased_at) OVER (PARTITION BY customer_id ORDER BY purchased_at, purchase_id) AS next_purchase_at\n  FROM purchase_events\n)\nSELECT purchase_id, customer_id, purchased_at, next_purchase_at,\n  EXTRACT(EPOCH FROM (next_purchase_at - purchased_at)) / 3600.0 AS gap_hours\nFROM sequenced\nWHERE purchased_at >= TIMESTAMP '2026-02-01 00:00:00' AND purchased_at < TIMESTAMP '2026-03-01 00:00:00'\nORDER BY customer_id, purchased_at, purchase_id;",
        "score": {
          "total": 97,
          "readability": 29,
          "performance": 38,
          "safety": 30
        },
        "explanation": "Uses full history for LEAD() and exact elapsed seconds \u00f7 3600."
      }
    ]
  },
  "sql-q37": {
    "summary": "Store 1 misses Q2 & Q4; Store 2 misses all 4 quarters.",
    "alternatives": [
      {
        "label": "CROSS JOIN + NOT EXISTS (PDF answer)",
        "code": "SELECT s.store_id, q.quarter_no\nFROM store_master s\nCROSS JOIN (VALUES (1),(2),(3),(4)) AS q(quarter_no)\nWHERE NOT EXISTS (\n  SELECT 1 FROM quarterly_reports r\n  WHERE r.store_id=s.store_id AND r.report_year=2026 AND r.quarter_no=q.quarter_no\n)\nORDER BY s.store_id, q.quarter_no;",
        "score": {
          "total": 97,
          "readability": 29,
          "performance": 38,
          "safety": 30
        },
        "explanation": "Works for any number of missing quarters and ignores non-2026 rows."
      }
    ]
  },
  "sql-q38": {
    "summary": "Only User 1 has a 3-day streak (Feb 1\u20133).",
    "alternatives": [
      {
        "label": "Gaps & Islands (PostgreSQL PDF answer)",
        "code": "WITH days AS (SELECT DISTINCT user_id, active_at::date AS day FROM daily_activity),\nnumbered AS (SELECT *, ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY day) AS rn FROM days),\nstreaks AS (SELECT user_id, MIN(day) AS start_date, MAX(day) AS end_date, COUNT(*) AS streak_days FROM numbered GROUP BY user_id, day - rn::integer)\nSELECT * FROM streaks WHERE streak_days >= 3 ORDER BY user_id, start_date;",
        "score": {
          "total": 97,
          "readability": 28,
          "performance": 39,
          "safety": 30
        },
        "explanation": "Classic O(n log n) PostgreSQL gaps-and-islands pattern; deduplicates same-day events safely."
      }
    ]
  },
  "sql-q39": {
    "summary": "User 1 \u2192 Feb 1\u20133 (3 days). User 2 \u2192 Feb 1\u20132 (2 days, earliest tie-break).",
    "alternatives": [
      {
        "label": "Islands + ROW_NUMBER (PDF answer)",
        "code": "WITH days AS (SELECT DISTINCT user_id, active_at::date AS day FROM daily_activity),\nnumbered AS (SELECT *, ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY day) AS rn FROM days),\nstreaks AS (SELECT user_id, MIN(day) AS start_date, MAX(day) AS end_date, COUNT(*) AS streak_days FROM numbered GROUP BY user_id, day - rn::integer),\nranked AS (SELECT *, ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY streak_days DESC, start_date) AS position FROM streaks)\nSELECT user_id, start_date, end_date, streak_days FROM ranked WHERE position = 1 ORDER BY user_id;",
        "score": {
          "total": 97,
          "readability": 28,
          "performance": 39,
          "safety": 30
        },
        "explanation": "Clean deterministic tie-break on earliest start_date."
      }
    ]
  },
  "sql-q40": {
    "summary": "Strict > 30 min keeps midnight boundary event 2 in session 1 and moves event 3 to session 2.",
    "alternatives": [
      {
        "label": "LAG + Boundary Flag Running SUM (PDF answer)",
        "code": "WITH previous AS (SELECT *, LAG(event_at) OVER (PARTITION BY user_id ORDER BY event_at, event_id) AS prev_at FROM interaction_events),\nmarked AS (SELECT *, CASE WHEN prev_at IS NULL OR event_at - prev_at > INTERVAL '30 minutes' THEN 1 ELSE 0 END AS starts_session FROM previous)\nSELECT user_id, event_id, event_at, SUM(starts_session) OVER (PARTITION BY user_id ORDER BY event_at, event_id ROWS UNBOUNDED PRECEDING) AS session_number\nFROM marked ORDER BY user_id, event_at, event_id;",
        "score": {
          "total": 97,
          "readability": 29,
          "performance": 38,
          "safety": 30
        },
        "explanation": "Uses identical ordering in both windows and respects exact 30-min rule."
      }
    ]
  },
  "sql-q41": {
    "summary": "480 min office span, 420 min productive, 60 min break.",
    "alternatives": [
      {
        "label": "LEAD Pair + GROUP BY (PDF answer)",
        "code": "WITH paired AS (\n  SELECT *, LEAD(event_at) OVER w AS next_at, LEAD(direction) OVER w AS next_direction\n  FROM door_events WINDOW w AS (PARTITION BY employee_id, event_at::date ORDER BY event_at, event_id)\n)\nSELECT employee_id, event_at::date AS work_date,\n  EXTRACT(EPOCH FROM (MAX(event_at)-MIN(event_at)))/60.0 AS office_minutes,\n  SUM(CASE WHEN direction='in' AND next_direction='out' THEN EXTRACT(EPOCH FROM (next_at-event_at))/60.0 ELSE 0 END) AS productive_minutes,\n  EXTRACT(EPOCH FROM (MAX(event_at)-MIN(event_at)))/60.0 - SUM(CASE WHEN direction='in' AND next_direction='out' THEN EXTRACT(EPOCH FROM (next_at-event_at))/60.0 ELSE 0 END) AS break_minutes\nFROM paired GROUP BY employee_id, event_at::date ORDER BY employee_id, work_date;",
        "score": {
          "total": 95,
          "readability": 26,
          "performance": 39,
          "safety": 30
        },
        "explanation": "Uses named WINDOW w cleanly to avoid repeating partition/order clauses."
      }
    ]
  },
  "sql-q42": {
    "summary": "Order 1 is exact on-time (0h); Order 2 is 12h late; undelivered Order 3 is 24h late.",
    "alternatives": [
      {
        "label": "INTERVAL + COALESCE + GREATEST (PDF answer)",
        "code": "WITH deadlines AS (\n  SELECT *, placed_at + INTERVAL '72 hours' AS due_at,\n    COALESCE(delivered_at, TIMESTAMP '2026-03-05 12:00:00') AS assessed_at\n  FROM parcel_orders\n)\nSELECT order_id, due_at, assessed_at > due_at AS is_late,\n  GREATEST(0, EXTRACT(EPOCH FROM (assessed_at - due_at))/3600.0) AS hours_late\nFROM deadlines ORDER BY order_id;",
        "score": {
          "total": 97,
          "readability": 29,
          "performance": 38,
          "safety": 30
        },
        "explanation": "Handles month rollover, exact deadline boundary, and NULL delivered_at cleanly."
      }
    ]
  },
  "sql-q43": {
    "summary": "User 1 counts; User 2 (exact 30-day boundary) and User 3 (cancelled) return NULL.",
    "alternatives": [
      {
        "label": "LEFT JOIN Filter in ON (PDF answer)",
        "code": "SELECT u.user_id, MIN(o.ordered_at) AS first_purchase_at\nFROM registrations u\nLEFT JOIN checkout_orders o ON o.user_id=u.user_id AND o.status='completed'\n  AND o.ordered_at>=u.signed_up_at AND o.ordered_at<u.signed_up_at + INTERVAL '30 days'\nGROUP BY u.user_id ORDER BY u.user_id;",
        "score": {
          "total": 97,
          "readability": 29,
          "performance": 38,
          "safety": 30
        },
        "explanation": "Preserves non-converters cleanly with exact half-open interval."
      }
    ]
  },
  "sql-q44": {
    "summary": "offer=0: 1 buyer, 0 repeat, NULL hours. offer=1: 2 buyers, 2 repeat, 876.0h avg.",
    "alternatives": [
      {
        "label": "ROW_NUMBER + LEAD (PDF answer)",
        "code": "WITH ranked AS (\n  SELECT *, ROW_NUMBER() OVER (PARTITION BY buyer_id ORDER BY ordered_at, order_id) AS rn,\n    LEAD(ordered_at) OVER (PARTITION BY buyer_id ORDER BY ordered_at, order_id) AS next_at\n  FROM buyer_orders WHERE status='completed' AND ordered_at<TIMESTAMP '2026-03-01 00:00:00'\n)\nSELECT offer_used AS first_order_offer, COUNT(*) AS cohort_users, COUNT(next_at) AS repeat_users,\n  AVG(EXTRACT(EPOCH FROM (next_at-ordered_at))/3600.0) AS avg_hours_to_second\nFROM ranked WHERE rn=1 GROUP BY offer_used ORDER BY offer_used;",
        "score": {
          "total": 97,
          "readability": 29,
          "performance": 38,
          "safety": 30
        },
        "explanation": "Single window pass avoids self-joins and handles non-repeaters properly."
      }
    ]
  },
  "sql-q45": {
    "summary": "Cohort size 2 (buyers 2 & 3); 1 retained (buyer 2) \u2192 50.0%.",
    "alternatives": [
      {
        "label": "First Purchase CTE + EXISTS (PDF answer)",
        "code": "WITH firsts AS (SELECT buyer_id, MIN(ordered_at) AS first_at FROM buyer_orders WHERE status='completed' GROUP BY buyer_id),\ncohort AS (SELECT * FROM firsts WHERE first_at>=TIMESTAMP '2026-01-01' AND first_at<TIMESTAMP '2026-02-01'),\nretained AS (SELECT c.buyer_id, EXISTS (SELECT 1 FROM buyer_orders o WHERE o.buyer_id=c.buyer_id AND o.status='completed' AND o.ordered_at>=TIMESTAMP '2026-02-01' AND o.ordered_at<TIMESTAMP '2026-03-01') AS is_retained FROM cohort c)\nSELECT COUNT(*) AS cohort_users, COUNT(*) FILTER (WHERE is_retained) AS retained_users, 100.0*COUNT(*) FILTER (WHERE is_retained)/NULLIF(COUNT(*),0) AS retention_pct FROM retained;",
        "score": {
          "total": 97,
          "readability": 28,
          "performance": 39,
          "safety": 30
        },
        "explanation": "Checks full history for acquisition and EXISTS avoids double-counting multiple Feb orders."
      }
    ]
  },
  "sql-q46": {
    "summary": "Jan: 2 new. Feb: 0 new, 1 retained (buyer 2), 1 reactivated (buyer 1).",
    "alternatives": [
      {
        "label": "Activity CTE + MIN/LAG Windows (PDF answer)",
        "code": "WITH activity AS (SELECT DISTINCT buyer_id, DATE_TRUNC('month',ordered_at)::date AS month_start FROM buyer_orders WHERE status='completed'),\nhistory AS (SELECT *, MIN(month_start) OVER (PARTITION BY buyer_id) AS first_month, LAG(month_start) OVER (PARTITION BY buyer_id ORDER BY month_start) AS previous_month FROM activity),\nclassified AS (SELECT *, CASE WHEN month_start=first_month THEN 'new' WHEN previous_month=month_start - INTERVAL '1 month' THEN 'retained' ELSE 'reactivated' END AS segment FROM history)\nSELECT m.month_start, COUNT(*) FILTER (WHERE c.segment='new') AS new_buyers, COUNT(*) FILTER (WHERE c.segment='retained') AS retained_buyers, COUNT(*) FILTER (WHERE c.segment='reactivated') AS reactivated\nFROM (VALUES (DATE '2026-01-01'),(DATE '2026-02-01')) m(month_start) LEFT JOIN classified c ON c.month_start=m.month_start GROUP BY m.month_start ORDER BY m.month_start;",
        "score": {
          "total": 96,
          "readability": 27,
          "performance": 39,
          "safety": 30
        },
        "explanation": "Separates retained vs reactivated accurately and preserves zero counts for both months."
      }
    ]
  },
  "sql-q47": {
    "summary": "2 viewed, 2 carted (100%), 1 purchased within 24h (50%).",
    "alternatives": [
      {
        "label": "Staged CTE Funnel (PDF answer)",
        "code": "WITH views AS (SELECT user_id, MIN(event_at) AS view_at FROM journey_events WHERE event_type='view' AND event_at>=TIMESTAMP '2026-02-10' AND event_at<TIMESTAMP '2026-02-11' GROUP BY user_id),\ncarts AS (SELECT v.user_id, v.view_at, MIN(e.event_at) AS cart_at FROM views v LEFT JOIN journey_events e ON e.user_id=v.user_id AND e.event_type='cart' AND e.event_at>v.view_at AND e.event_at<=v.view_at + INTERVAL '24 hours' GROUP BY v.user_id, v.view_at),\npurchases AS (SELECT c.user_id, c.cart_at, MIN(e.event_at) AS purchase_at FROM carts c LEFT JOIN journey_events e ON e.user_id=c.user_id AND e.event_type='purchase' AND e.event_at>c.cart_at AND e.event_at<=c.view_at + INTERVAL '24 hours' GROUP BY c.user_id, c.cart_at)\nSELECT COUNT(*) AS view_users, COUNT(cart_at) AS cart_users, COUNT(purchase_at) AS purchase_users, 100.0*COUNT(cart_at)/NULLIF(COUNT(*),0) AS view_to_cart_pct, 100.0*COUNT(purchase_at)/NULLIF(COUNT(cart_at),0) AS cart_to_purchase_pct FROM purchases;",
        "score": {
          "total": 96,
          "readability": 27,
          "performance": 39,
          "safety": 30
        },
        "explanation": "Earliest qualifying cart guarantees no missed later purchase; strict view-anchor deadline."
      }
    ]
  },
  "sql-q48": {
    "summary": "Historical point-in-time EXISTS accurately classifies Buyer 2's Feb order as non_member.",
    "alternatives": [
      {
        "label": "Point-in-time EXISTS (PDF answer)",
        "code": "WITH classified AS (\n  SELECT o.*, CASE WHEN EXISTS (\n    SELECT 1 FROM buyer_memberships m WHERE m.buyer_id=o.buyer_id\n      AND o.ordered_at>=m.valid_from AND (o.ordered_at<m.valid_to OR m.valid_to IS NULL)\n  ) THEN 'member' ELSE 'non_member' END AS member_status\n  FROM buyer_orders o WHERE o.status='completed' AND o.ordered_at>=TIMESTAMP '2026-01-01' AND o.ordered_at<TIMESTAMP '2026-03-01'\n)\nSELECT member_status, COUNT(*) AS orders, SUM(offer_used) AS offer_orders, 100.0*SUM(offer_used)/COUNT(*) AS offer_usage_pct\nFROM classified GROUP BY member_status ORDER BY member_status;",
        "score": {
          "total": 97,
          "readability": 28,
          "performance": 39,
          "safety": 30
        },
        "explanation": "Point-in-time accuracy without duplicating order rows."
      }
    ]
  },
  "sql-q49": {
    "summary": "Only buyer 1 bought before the 90-day window and stayed silent during it.",
    "alternatives": [
      {
        "label": "EXISTS + NOT EXISTS (PDF answer)",
        "code": "SELECT b.buyer_id FROM buyer_master b\nWHERE EXISTS (SELECT 1 FROM buyer_orders o WHERE o.buyer_id=b.buyer_id AND o.status='completed' AND o.ordered_at < TIMESTAMP '2026-03-01' - INTERVAL '90 days')\n  AND NOT EXISTS (SELECT 1 FROM buyer_orders o WHERE o.buyer_id=b.buyer_id AND o.status='completed' AND o.ordered_at >= TIMESTAMP '2026-03-01' - INTERVAL '90 days' AND o.ordered_at < TIMESTAMP '2026-03-01')\nORDER BY b.buyer_id;",
        "score": {
          "total": 97,
          "readability": 29,
          "performance": 38,
          "safety": 30
        },
        "explanation": "Reproducible snapshot logic that safely handles NULLs and never-purchased users."
      }
    ]
  },
  "sql-q50": {
    "summary": "Customer 1 = both (0), Customer 2 = tea_only (1), Customer 3 excluded.",
    "alternatives": [
      {
        "label": "Boolean MAX Flags CTE (PDF answer)",
        "code": "WITH flags AS (\n  SELECT p.customer_id,\n    MAX(CASE WHEN c.category='Tea' THEN 1 ELSE 0 END) AS tea,\n    MAX(CASE WHEN c.category='Bakery' THEN 1 ELSE 0 END) AS bakery,\n    MAX(CASE WHEN c.category NOT IN ('Tea','Bakery') THEN 1 ELSE 0 END) AS has_other_category\n  FROM customer_purchases p JOIN product_catalogue c ON c.product_id=p.product_id\n  GROUP BY p.customer_id\n)\nSELECT customer_id, CASE WHEN tea=1 AND bakery=1 THEN 'both' WHEN tea=1 THEN 'tea_only' ELSE 'bakery_only' END AS segment, has_other_category\nFROM flags WHERE tea=1 OR bakery=1 ORDER BY customer_id;",
        "score": {
          "total": 97,
          "readability": 29,
          "performance": 38,
          "safety": 30
        },
        "explanation": "Single pass, immune to repeat purchases, explicit other-category flag."
      }
    ]
  },
  "sql-q51": {
    "summary": "Only customer 1 bought every required product.",
    "alternatives": [
      {
        "label": "Double NOT EXISTS (PDF answer)",
        "code": "SELECT c.customer_id FROM customers c\nWHERE NOT EXISTS (\n  SELECT 1 FROM required_products r\n  WHERE NOT EXISTS (\n    SELECT 1 FROM completed_items i WHERE i.customer_id=c.customer_id AND i.product_id=r.product_id\n  )\n) ORDER BY c.customer_id;",
        "score": {
          "total": 95,
          "readability": 26,
          "performance": 39,
          "safety": 30
        },
        "explanation": "Works dynamically when required_products changes and handles duplicates cleanly."
      },
      {
        "label": "COUNT(DISTINCT) Match",
        "code": "SELECT i.customer_id FROM completed_items i\nJOIN required_products r ON r.product_id=i.product_id\nGROUP BY i.customer_id\nHAVING COUNT(DISTINCT i.product_id) = (SELECT COUNT(*) FROM required_products)\nORDER BY i.customer_id;",
        "score": {
          "total": 93,
          "readability": 29,
          "performance": 36,
          "safety": 28
        },
        "explanation": "Easier for many beginners to read; slightly more work with empty required set."
      }
    ]
  },
  "sql-q52": {
    "summary": "Pair (1, 2) appears in 3 distinct baskets (baskets 1, 2, 3).",
    "alternatives": [
      {
        "label": "Dedupe CTE + Self-Join (PDF answer)",
        "code": "WITH items AS (SELECT DISTINCT basket_id, product_id FROM basket_lines)\nSELECT a.product_id AS product_a, b.product_id AS product_b, COUNT(*) AS basket_count\nFROM items a JOIN items b ON a.basket_id=b.basket_id AND a.product_id<b.product_id\nGROUP BY a.product_id, b.product_id HAVING COUNT(*)>=3\nORDER BY basket_count DESC, product_a, product_b;",
        "score": {
          "total": 97,
          "readability": 29,
          "performance": 38,
          "safety": 30
        },
        "explanation": "Deduplicates basket lines first and avoids mirrored/self pairs."
      }
    ]
  },
  "sql-q53": {
    "summary": "Only user 2 bought a brand-new product (30) after their first purchase date.",
    "alternatives": [
      {
        "label": "First Day CTE + NOT EXISTS (PDF answer)",
        "code": "WITH first_days AS (SELECT user_id, MIN(purchased_at::date) AS first_day FROM campaign_purchases GROUP BY user_id)\nSELECT DISTINCT p.user_id FROM campaign_purchases p JOIN first_days f USING (user_id)\nWHERE p.purchased_at>=f.first_day + INTERVAL '1 day' AND p.purchased_at<TIMESTAMP '2026-03-01'\n  AND NOT EXISTS (SELECT 1 FROM campaign_purchases i WHERE i.user_id=p.user_id AND i.purchased_at::date=f.first_day AND i.product_id=p.product_id)\nORDER BY p.user_id;",
        "score": {
          "total": 96,
          "readability": 28,
          "performance": 38,
          "safety": 30
        },
        "explanation": "Accurately checks full set of Day-1 products."
      }
    ]
  },
  "sql-q54a": {
    "summary": "customer_id 1 has 2 rows.",
    "alternatives": [
      {
        "label": "GROUP BY + HAVING",
        "code": "SELECT customer_id, COUNT(*) AS rows_in_group FROM customer_versions GROUP BY customer_id HAVING COUNT(*)>1 ORDER BY customer_id;",
        "score": {
          "total": 98,
          "readability": 30,
          "performance": 38,
          "safety": 30
        },
        "explanation": "Standard duplicate detection query."
      }
    ]
  },
  "sql-q54b": {
    "summary": "a@x.com appears twice; blank and NULL emails are excluded.",
    "alternatives": [
      {
        "label": "NULLIF + LOWER + BTRIM (PDF answer)",
        "code": "WITH normalized AS (SELECT NULLIF(LOWER(BTRIM(email)), '') AS normalized_email FROM customer_versions)\nSELECT normalized_email, COUNT(*) AS rows_in_group FROM normalized WHERE normalized_email IS NOT NULL GROUP BY normalized_email HAVING COUNT(*)>1 ORDER BY normalized_email;",
        "score": {
          "total": 97,
          "readability": 29,
          "performance": 38,
          "safety": 30
        },
        "explanation": "Safely ignores blank/whitespace-only contacts."
      }
    ]
  },
  "sql-q55": {
    "summary": "Customer 1 retains valid row 1 (Mumbai); Customer 2 blank email becomes NULL.",
    "alternatives": [
      {
        "label": "Filter Valid + ROW_NUMBER (PDF answer)",
        "code": "WITH ranked AS (SELECT *, ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY updated_at DESC, row_id DESC) AS rn FROM customer_versions WHERE is_valid IS TRUE)\nSELECT customer_id, NULLIF(LOWER(BTRIM(email)),'') AS email, city, updated_at, row_id FROM ranked WHERE rn=1 ORDER BY customer_id;",
        "score": {
          "total": 97,
          "readability": 29,
          "performance": 38,
          "safety": 30
        },
        "explanation": "Never lets invalid newer rows hide valid older rows."
      }
    ]
  },
  "sql-q56": {
    "summary": "Order 10 keeps row 2 (amount 150).",
    "alternatives": [
      {
        "label": "ROW_NUMBER Survivor (PDF answer)",
        "code": "WITH ranked AS (SELECT *, ROW_NUMBER() OVER (PARTITION BY order_id ORDER BY updated_at DESC, row_id DESC) AS rn FROM order_versions)\nSELECT order_id, customer_id, amount, row_id AS retained_row_id FROM ranked WHERE rn=1 ORDER BY order_id;",
        "score": {
          "total": 97,
          "readability": 29,
          "performance": 38,
          "safety": 30
        },
        "explanation": "Non-destructive deterministic deduplication."
      }
    ]
  },
  "sql-q57": {
    "summary": "Order 10 clean; Order 11 orphan+missing; Order 12 orphan+negative.",
    "alternatives": [
      {
        "label": "Independent CASE Flags (PDF answer)",
        "code": "WITH ranked AS (SELECT *, ROW_NUMBER() OVER (PARTITION BY order_id ORDER BY updated_at DESC, row_id DESC) AS rn FROM order_versions)\nSELECT r.order_id, CASE WHEN c.customer_id IS NULL THEN 1 ELSE 0 END AS orphan_customer, CASE WHEN r.amount IS NULL THEN 1 ELSE 0 END AS missing_amount, CASE WHEN r.amount<0 THEN 1 ELSE 0 END AS negative_amount\nFROM ranked r LEFT JOIN customer_registry c ON c.customer_id=r.customer_id WHERE r.rn=1 ORDER BY r.order_id;",
        "score": {
          "total": 97,
          "readability": 29,
          "performance": 38,
          "safety": 30
        },
        "explanation": "Every quality failure is visible separately."
      }
    ]
  },
  "sql-q58": {
    "summary": "Row count drops 4 \u2192 3 and known sum drops 200 \u2192 100 after keeping latest versions.",
    "alternatives": [
      {
        "label": "UNION ALL Reconciliation (PDF answer)",
        "code": "WITH ranked AS (SELECT *, ROW_NUMBER() OVER (PARTITION BY order_id ORDER BY updated_at DESC, row_id DESC) AS rn FROM order_versions)\nSELECT 'raw' AS stage, COUNT(*) AS row_count, COUNT(DISTINCT order_id) AS distinct_orders, SUM(amount) AS known_amount_total, COUNT(*)-COUNT(amount) AS missing_amounts FROM order_versions\nUNION ALL\nSELECT 'latest', COUNT(*), COUNT(DISTINCT order_id), SUM(amount), COUNT(*)-COUNT(amount) FROM ranked WHERE rn=1;",
        "score": {
          "total": 97,
          "readability": 29,
          "performance": 38,
          "safety": 30
        },
        "explanation": "Clear audit check before trusting deduplicated totals."
      }
    ]
  },
  "sql-q59": {
    "summary": "Handles 0, 1, 2, and 4+ token names cleanly in PostgreSQL.",
    "alternatives": [
      {
        "label": "REGEXP_REPLACE + STRING_TO_ARRAY (PostgreSQL)",
        "code": "WITH normalized AS (SELECT contact_id, REGEXP_REPLACE(BTRIM(COALESCE(full_name,'')), '[[:space:]]+', ' ', 'g') AS cleaned FROM contact_names),\nparts AS (SELECT contact_id, STRING_TO_ARRAY(NULLIF(BTRIM(cleaned),''), ' ') AS tokens FROM normalized)\nSELECT contact_id, tokens[1] AS first_name,\n  CASE WHEN CARDINALITY(tokens)>2 THEN ARRAY_TO_STRING(tokens[2:CARDINALITY(tokens)-1], ' ') END AS middle_name,\n  CASE WHEN CARDINALITY(tokens)>1 THEN tokens[CARDINALITY(tokens)] END AS last_name\nFROM parts ORDER BY contact_id;",
        "score": {
          "total": 95,
          "readability": 26,
          "performance": 39,
          "safety": 30
        },
        "explanation": "Clean PostgreSQL array slicing; preserves NULL/blank contacts."
      }
    ]
  },
  "sql-q60": {
    "summary": "Row 1 valid (shop.com), Row 2 malformed (NULL domain), Row 3 missing.",
    "alternatives": [
      {
        "label": "Regex Validate + SPLIT_PART (PostgreSQL)",
        "code": "WITH normalized AS (SELECT contact_id, NULLIF(LOWER(BTRIM(email)),'') AS cleaned FROM email_contacts),\nchecked AS (SELECT *, cleaned ~ '^[^@[:space:]]+@[a-z0-9-]+([.][a-z0-9-]+)+$' AS valid FROM normalized)\nSELECT contact_id, cleaned AS normalized_email, CASE WHEN cleaned IS NULL THEN 'missing' WHEN valid THEN 'valid' ELSE 'malformed' END AS status, CASE WHEN valid THEN SPLIT_PART(cleaned,'@',2) END AS domain FROM checked ORDER BY contact_id;",
        "score": {
          "total": 96,
          "readability": 28,
          "performance": 38,
          "safety": 30
        },
        "explanation": "Validates structure before extracting domain."
      }
    ]
  },
  "sql-q61": {
    "summary": "Classifies local, international, invalid, and missing with anchored regexes.",
    "alternatives": [
      {
        "label": "Anchored Regex (PostgreSQL PDF answer)",
        "code": "WITH normalized AS (SELECT contact_id, NULLIF(BTRIM(phone_text),'') AS phone FROM phone_contacts)\nSELECT contact_id,\n  CASE WHEN phone IS NULL THEN 'missing' WHEN phone ~ '^[0-9]{10}$' THEN 'local' WHEN phone ~ '^\\+[0-9]{1,3}-[0-9]{10}$' THEN 'international' ELSE 'invalid' END AS status,\n  CASE WHEN phone ~ '^\\+[0-9]{1,3}-[0-9]{10}$' THEN SUBSTRING(phone FROM '^\\+([0-9]{1,3})-') END AS country_code,\n  CASE WHEN phone ~ '^[0-9]{10}$' THEN phone WHEN phone ~ '^\\+[0-9]{1,3}-[0-9]{10}$' THEN SPLIT_PART(phone,'-',2) END AS local_number\nFROM normalized ORDER BY contact_id;",
        "score": {
          "total": 96,
          "readability": 27,
          "performance": 39,
          "safety": 30
        },
        "explanation": "Anchored start/end prevents accepting dirty strings."
      }
    ]
  },
  "sql-q62": {
    "summary": "Forward-fill using running COUNT(category) groups and MAX(category).",
    "alternatives": [
      {
        "label": "Running COUNT + MAX (PDF answer)",
        "code": "WITH marked AS (SELECT *, COUNT(category) OVER (PARTITION BY batch_id ORDER BY row_id ROWS UNBOUNDED PRECEDING) AS group_no FROM imported_items)\nSELECT row_id, batch_id, item_name, MAX(category) OVER (PARTITION BY batch_id, group_no) AS filled_category\nFROM marked ORDER BY batch_id, row_id;",
        "score": {
          "total": 97,
          "readability": 28,
          "performance": 39,
          "safety": 30
        },
        "explanation": "Pure standard SQL trick that avoids missing IGNORE NULLS support in PostgreSQL."
      }
    ]
  },
  "sql-q63a": {
    "summary": "Only versions 2 and 3 overlap; touching 1 and 2 are excluded.",
    "alternatives": [
      {
        "label": "Self-Join Interval Overlap (PDF answer)",
        "code": "SELECT a.customer_id, a.version_id AS first_id, b.version_id AS second_id\nFROM city_versions a JOIN city_versions b\n  ON a.customer_id=b.customer_id AND a.version_id<b.version_id\n AND (b.valid_to IS NULL OR a.valid_from<b.valid_to)\n AND (a.valid_to IS NULL OR b.valid_from<a.valid_to)\nORDER BY a.customer_id, a.version_id, b.version_id;",
        "score": {
          "total": 96,
          "readability": 28,
          "performance": 38,
          "safety": 30
        },
        "explanation": "Strict comparisons exclude touching boundaries; NULL end handled cleanly."
      }
    ]
  },
  "sql-q63b": {
    "summary": "Order 1 unknown, Order 2 matched (Mumbai), Order 3 ambiguous (NULL city).",
    "alternatives": [
      {
        "label": "LEFT JOIN + Match Count CASE (PDF answer)",
        "code": "SELECT o.order_id,\n  CASE WHEN COUNT(h.version_id)=1 THEN MIN(h.city) END AS city,\n  CASE WHEN COUNT(h.version_id)=0 THEN 'unknown' WHEN COUNT(h.version_id)=1 THEN 'matched' ELSE 'ambiguous' END AS match_status\nFROM dated_orders o LEFT JOIN city_versions h\n  ON h.customer_id=o.customer_id AND o.ordered_at>=h.valid_from AND (o.ordered_at<h.valid_to OR h.valid_to IS NULL)\nGROUP BY o.order_id ORDER BY o.order_id;",
        "score": {
          "total": 97,
          "readability": 29,
          "performance": 38,
          "safety": 30
        },
        "explanation": "Prevents duplicate orders and surfaces ambiguous SCD-2 matches."
      }
    ]
  },
  "sql-q64": {
    "summary": "Date filter moved to ON; COALESCE returns 0 for customer 2.",
    "alternatives": [
      {
        "label": "Filter in ON + COALESCE (PDF answer)",
        "code": "SELECT c.customer_id, COALESCE(SUM(o.amount),0) AS revenue\nFROM crm_customers c LEFT JOIN invoice_orders o\n  ON o.customer_id=c.customer_id AND o.ordered_at>=TIMESTAMP '2026-02-01' AND o.ordered_at<TIMESTAMP '2026-03-01'\nGROUP BY c.customer_id ORDER BY c.customer_id;",
        "score": {
          "total": 98,
          "readability": 30,
          "performance": 38,
          "safety": 30
        },
        "explanation": "Preserves zero-order customers cleanly."
      }
    ]
  },
  "sql-q65": {
    "summary": "EXISTS prevents both retry multiplication and including unpaid order 2.",
    "alternatives": [
      {
        "label": "WHERE EXISTS (PDF answer)",
        "code": "SELECT o.customer_id, SUM(o.amount) AS paid_revenue\nFROM retail_orders o\nWHERE EXISTS (SELECT 1 FROM payment_retries p WHERE p.order_id=o.order_id AND p.result='success')\nGROUP BY o.customer_id ORDER BY o.customer_id;",
        "score": {
          "total": 98,
          "readability": 30,
          "performance": 38,
          "safety": 30
        },
        "explanation": "Zero fan-out, checks eligibility at the exact order grain."
      }
    ]
  },
  "sql-q66": {
    "summary": "Half-open timestamp range preserves index usability and includes full last day of Feb.",
    "alternatives": [
      {
        "label": "Sargable Range Filter (PDF answer)",
        "code": "SELECT sale_id, sold_at, amount FROM event_sales\nWHERE sold_at >= TIMESTAMP '2026-02-01 00:00:00'\n  AND sold_at < TIMESTAMP '2026-03-01 00:00:00';",
        "score": {
          "total": 98,
          "readability": 30,
          "performance": 38,
          "safety": 30
        },
        "explanation": "Index-friendly (verify with EXPLAIN ANALYZE) and handles sub-second timestamps."
      }
    ]
  },
  "sql-q67": {
    "summary": "Returns 1 and 3 safely despite NULL and duplicates in blocked_members.",
    "alternatives": [
      {
        "label": "NOT EXISTS (PDF answer)",
        "code": "SELECT m.member_id FROM member_directory m\nWHERE NOT EXISTS (SELECT 1 FROM blocked_members b WHERE b.member_id=m.member_id)\nORDER BY m.member_id;",
        "score": {
          "total": 98,
          "readability": 30,
          "performance": 38,
          "safety": 30
        },
        "explanation": "Never tripped by NULLs or duplicates in the exclusion list."
      }
    ]
  },
  "sql-q68": {
    "summary": "Product 1 (200) is #1 and Product 2 (150) is #2 after aggregating first.",
    "alternatives": [
      {
        "label": "Aggregate First + ROW_NUMBER (PDF answer)",
        "code": "WITH totals AS (SELECT category, product_id, SUM(revenue) AS revenue FROM product_lines GROUP BY category, product_id),\nranked AS (SELECT *, ROW_NUMBER() OVER (PARTITION BY category ORDER BY revenue DESC, product_id) AS rn FROM totals)\nSELECT category, product_id, revenue FROM ranked WHERE rn<=2 ORDER BY category, rn;",
        "score": {
          "total": 98,
          "readability": 30,
          "performance": 38,
          "safety": 30
        },
        "explanation": "Establishes product grain before ranking."
      }
    ]
  },
  "sql-q69": {
    "summary": "Calendar fill + window before final date filter gives true 7-day rolling averages.",
    "alternatives": [
      {
        "label": "Calendar Series + Window (PDF answer)",
        "code": "WITH calendar AS (SELECT d::date AS day FROM GENERATE_SERIES(DATE '2026-02-01', DATE '2026-02-14', INTERVAL '1 day') g(d)),\nfilled AS (SELECT c.day, COALESCE(k.revenue,0) AS revenue FROM calendar c LEFT JOIN daily_kpis k USING (day)),\nrolling AS (SELECT day, AVG(revenue) OVER (ORDER BY day ROWS BETWEEN 6 PRECEDING AND CURRENT ROW) AS avg_7d FROM filled)\nSELECT * FROM rolling WHERE day >= DATE '2026-02-07' ORDER BY day;",
        "score": {
          "total": 97,
          "readability": 29,
          "performance": 38,
          "safety": 30
        },
        "explanation": "True calendar window with intact warm-up days."
      }
    ]
  },
  "sql-q70": {
    "summary": "Pre-aggregating both child tables prevents 6\u00d7 fan-out and keeps both $100 orders.",
    "alternatives": [
      {
        "label": "Pre-Aggregate CTEs + LEFT JOIN (PDF answer)",
        "code": "WITH units AS (SELECT order_id, SUM(quantity) AS units FROM order_items GROUP BY order_id),\nrefunds AS (SELECT order_id, SUM(refund_amount) AS refunded FROM order_returns GROUP BY order_id)\nSELECT h.customer_id, SUM(h.order_amount) AS gross_revenue, SUM(COALESCE(u.units,0)) AS units, SUM(COALESCE(r.refunded,0)) AS refunds\nFROM order_header h LEFT JOIN units u USING (order_id) LEFT JOIN refunds r USING (order_id)\nGROUP BY h.customer_id ORDER BY h.customer_id;",
        "score": {
          "total": 98,
          "readability": 29,
          "performance": 39,
          "safety": 30
        },
        "explanation": "Safe against fan-out, equal-amount orders, and orders with no items or returns."
      }
    ]
  }
};
