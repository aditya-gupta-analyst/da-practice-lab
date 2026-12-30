/** SQL PDF Solutions Q01–Q35. Loaded ONLY after passing. */
export const SQL_PDF_1_SOLUTIONS = {
  "sql-q01": {
    "modelAnswer": "WHERE filters individual rows before grouping. HAVING filters groups after aggregation. For example, use WHERE to keep completed orders, then HAVING to keep only customers whose completed-order revenue exceeds 500. Aggregate conditions such as SUM(amount) > 500 belong in HAVING, not WHERE.",
    "selfCheck": [
      "I noted WHERE runs before GROUP BY on rows.",
      "I noted HAVING runs after GROUP BY on aggregates like SUM()."
    ]
  },
  "sql-q02": {
    "modelAnswer": "INNER JOIN keeps matching row pairs. LEFT JOIN keeps every left row and adds matching right rows; unmatched right columns are NULL. RIGHT JOIN does the opposite and keeps every right row. FULL OUTER JOIN keeps matches and unmatched rows from both sides. CROSS JOIN pairs every left row with every right row. A self join joins a table to itself using aliases. Reversing table order turns a LEFT JOIN into the equivalent RIGHT JOIN.",
    "selfCheck": [
      "I explained INNER, LEFT, RIGHT, FULL OUTER, CROSS, and self join.",
      "I explained unmatched rows show NULLs."
    ]
  },
  "sql-q03": {
    "modelAnswer": "A primary key uniquely identifies each row and cannot contain NULL (one per table; can be single or composite). A foreign key links a row to a valid key in a parent table for referential integrity. A foreign key can repeat and can be NULL unless NOT NULL is set, and a table can have multiple foreign keys.",
    "selfCheck": [
      "I noted PK is unique + NOT NULL (one per table).",
      "I noted FK can repeat / be NULL and a table can have many FKs."
    ]
  },
  "sql-q04": {
    "modelAnswer": "COUNT(*) counts every row including NULLs. COUNT(column) counts only non-NULL values. COUNT(DISTINCT column) counts unique non-NULL values. For [15, 15, NULL, 40, NULL], results are 5, 3, and 2. After an outer join, COUNT(*) counts unmatched placeholder rows; COUNT(right.key) counts actual matches.",
    "selfCheck": [
      "I gave the 5, 3, 2 result for [15, 15, NULL, 40, NULL].",
      "I noted the outer join COUNT(*) pitfall."
    ]
  },
  "sql-q05": {
    "modelAnswer": "ROW_NUMBER gives every row a unique position. RANK gives ties the same rank and leaves gaps after ties. DENSE_RANK gives ties the same rank with no gaps. For [90, 80, 80, 70]: ROW_NUMBER = [1, 2, 3, 4], RANK = [1, 2, 2, 4], DENSE_RANK = [1, 2, 2, 3]. Add a tie-breaker with ROW_NUMBER to make order deterministic.",
    "selfCheck": [
      "I showed [1,2,3,4], [1,2,2,4], and [1,2,2,3].",
      "I noted tie-breakers are needed with ROW_NUMBER."
    ]
  },
  "sql-q06": {
    "summary": "1: 1\u00d72 = 2 rows. 2: 2\u00d73 = 6 rows. NULL \u2260 NULL. Total = 8 rows.",
    "visual": {
      "type": "join",
      "title": "Before \u2192 After: INNER JOIN",
      "leftName": "arrival_keys (5 rows)",
      "leftRows": [
        {
          "label": "1",
          "count": 1,
          "matched": true,
          "note": "1 \u00d7 2 = 2"
        },
        {
          "label": "2",
          "count": 2,
          "matched": true,
          "note": "2 \u00d7 3 = 6"
        },
        {
          "label": "4",
          "count": 1,
          "matched": false,
          "note": "dropped"
        },
        {
          "label": "NULL",
          "count": 1,
          "matched": false,
          "note": "dropped"
        }
      ],
      "rightName": "dispatch_keys (7 rows)",
      "rightRows": [
        {
          "label": "1",
          "count": 2,
          "matched": true
        },
        {
          "label": "2",
          "count": 3,
          "matched": true
        },
        {
          "label": "3",
          "count": 1,
          "matched": false
        },
        {
          "label": "NULL",
          "count": 1,
          "matched": false
        }
      ],
      "outputSummary": "Total Output: 8 rows"
    },
    "alternatives": [
      {
        "label": "Standard INNER JOIN",
        "efficiency": "More efficient",
        "code": "SELECT a.key_value AS arrival_key,\n       d.key_value AS dispatch_key\nFROM arrival_keys a\nINNER JOIN dispatch_keys d\n  ON a.key_value = d.key_value;",
        "explanation": "Clear ANSI join syntax. Safely ignores NULL matches and duplicates are preserved accurately."
      },
      {
        "label": "USING Clause",
        "efficiency": "Medium efficient",
        "code": "SELECT a.key_value AS arrival_key,\n       d.key_value AS dispatch_key\nFROM arrival_keys a\nJOIN dispatch_keys d USING (key_value);",
        "explanation": "Identical execution plan, slightly shorter. Be careful with SELECT * merging columns."
      }
    ]
  },
  "sql-q07": {
    "summary": "8 matched rows + (4, NULL) + (NULL, NULL) = 10 rows.",
    "alternatives": [
      {
        "label": "Explicit JOIN query",
        "efficiency": "More efficient",
        "code": "SELECT a.key_value AS arrival_key,\n       d.key_value AS dispatch_key\nFROM arrival_keys a\nLEFT JOIN dispatch_keys d\n  ON a.key_value = d.key_value;",
        "explanation": "Lets the planner choose hash/merge/index joins directly with minimal overhead."
      },
      {
        "label": "Subquery-wrapped join result",
        "efficiency": "Less efficient (estimate)",
        "code": "SELECT * FROM (\n  SELECT a.key_value AS arrival_key,\n       d.key_value AS dispatch_key\nFROM arrival_keys a\nLEFT JOIN dispatch_keys d\n  ON a.key_value = d.key_value\n) AS joined_rows;",
        "explanation": "Same output, but wraps the join inside an extra derived table scan."
      }
    ]
  },
  "sql-q08": {
    "summary": "8 matches + 4 unmatched rows (including 2 separate NULL rows) = 12 rows.",
    "alternatives": [
      {
        "label": "Explicit JOIN query",
        "efficiency": "More efficient",
        "code": "SELECT a.key_value AS arrival_key,\n       d.key_value AS dispatch_key\nFROM arrival_keys a\nFULL OUTER JOIN dispatch_keys d\n  ON a.key_value = d.key_value;",
        "explanation": "Lets the planner choose hash/merge/index joins directly with minimal overhead."
      },
      {
        "label": "Subquery-wrapped join result",
        "efficiency": "Less efficient (estimate)",
        "code": "SELECT * FROM (\n  SELECT a.key_value AS arrival_key,\n       d.key_value AS dispatch_key\nFROM arrival_keys a\nFULL OUTER JOIN dispatch_keys d\n  ON a.key_value = d.key_value\n) AS joined_rows;",
        "explanation": "Same output, but wraps the join inside an extra derived table scan."
      }
    ]
  },
  "sql-q09": {
    "summary": "5 \u00d7 7 = 35 rows. NULLs are NOT filtered out by CROSS JOIN.",
    "alternatives": [
      {
        "label": "Explicit JOIN query",
        "efficiency": "More efficient",
        "code": "SELECT a.key_value AS arrival_key,\n       d.key_value AS dispatch_key\nFROM arrival_keys a\nCROSS JOIN dispatch_keys d;",
        "explanation": "Lets the planner choose hash/merge/index joins directly with minimal overhead."
      },
      {
        "label": "Subquery-wrapped join result",
        "efficiency": "Less efficient (estimate)",
        "code": "SELECT * FROM (\n  SELECT a.key_value AS arrival_key,\n       d.key_value AS dispatch_key\nFROM arrival_keys a\nCROSS JOIN dispatch_keys d\n) AS joined_rows;",
        "explanation": "Same output, but wraps the join inside an extra derived table scan."
      }
    ]
  },
  "sql-q10": {
    "summary": "6 matched (2,2) rows + (1,NULL) + (4,NULL) + (NULL,NULL) = 9 rows.",
    "alternatives": [
      {
        "label": "Explicit JOIN query",
        "efficiency": "More efficient",
        "code": "SELECT a.key_value AS arrival_key,\n       d.key_value AS dispatch_key\nFROM arrival_keys a\nLEFT JOIN dispatch_keys d\n  ON a.key_value = d.key_value\n AND d.key_value = 2;",
        "explanation": "Lets the planner choose hash/merge/index joins directly with minimal overhead."
      },
      {
        "label": "Subquery-wrapped join result",
        "efficiency": "Less efficient (estimate)",
        "code": "SELECT * FROM (\n  SELECT a.key_value AS arrival_key,\n       d.key_value AS dispatch_key\nFROM arrival_keys a\nLEFT JOIN dispatch_keys d\n  ON a.key_value = d.key_value\n AND d.key_value = 2\n) AS joined_rows;",
        "explanation": "Same output, but wraps the join inside an extra derived table scan."
      }
    ]
  },
  "sql-q11": {
    "summary": "4 + 6 + 6 = 16 rows. NULLs produce UNKNOWN and are excluded.",
    "alternatives": [
      {
        "label": "Explicit JOIN query",
        "efficiency": "More efficient",
        "code": "SELECT a.key_value AS arrival_key,\n       d.key_value AS dispatch_key\nFROM arrival_keys a\nINNER JOIN dispatch_keys d\n  ON a.key_value <> d.key_value;",
        "explanation": "Lets the planner choose hash/merge/index joins directly with minimal overhead."
      },
      {
        "label": "Subquery-wrapped join result",
        "efficiency": "Less efficient (estimate)",
        "code": "SELECT * FROM (\n  SELECT a.key_value AS arrival_key,\n       d.key_value AS dispatch_key\nFROM arrival_keys a\nINNER JOIN dispatch_keys d\n  ON a.key_value <> d.key_value\n) AS joined_rows;",
        "explanation": "Same output, but wraps the join inside an extra derived table scan."
      }
    ]
  },
  "sql-q12": {
    "summary": "(1,1,1) \u00d7 6 and (2,2,2) \u00d7 6 \u2192 12 rows total.",
    "alternatives": [
      {
        "label": "Explicit JOIN query",
        "efficiency": "More efficient",
        "code": "SELECT a.key_value AS k1,\n       d.key_value AS k2,\n       h.key_value AS k3\nFROM arrival_keys a\nINNER JOIN dispatch_keys d ON d.key_value = a.key_value\nINNER JOIN handover_keys h ON h.key_value = a.key_value;",
        "explanation": "Lets the planner choose hash/merge/index joins directly with minimal overhead."
      },
      {
        "label": "Subquery-wrapped join result",
        "efficiency": "Less efficient (estimate)",
        "code": "SELECT * FROM (\n  SELECT a.key_value AS k1,\n       d.key_value AS k2,\n       h.key_value AS k3\nFROM arrival_keys a\nINNER JOIN dispatch_keys d ON d.key_value = a.key_value\nINNER JOIN handover_keys h ON h.key_value = a.key_value\n) AS joined_rows;",
        "explanation": "Same output, but wraps the join inside an extra derived table scan."
      }
    ]
  },
  "sql-q13": {
    "summary": "Before DISTINCT: 8 rows. After DISTINCT: 2 rows \u2192 (1,1) and (2,2).",
    "alternatives": [
      {
        "label": "Direct DISTINCT query",
        "efficiency": "More efficient",
        "code": "SELECT DISTINCT a.key_value AS arrival_key,\n                d.key_value AS dispatch_key\nFROM arrival_keys a\nINNER JOIN dispatch_keys d\n  ON a.key_value = d.key_value;",
        "explanation": "Deduplicates directly with a hash or sort operator in one step."
      },
      {
        "label": "Subquery wrapper (less concise)",
        "efficiency": "Less efficient (estimate)",
        "code": "SELECT * FROM (\n  SELECT DISTINCT a.key_value AS arrival_key,\n                d.key_value AS dispatch_key\nFROM arrival_keys a\nINNER JOIN dispatch_keys d\n  ON a.key_value = d.key_value\n) AS deduped;",
        "explanation": "Adds an outer scan over the deduplicated set; slightly heavier for large results."
      }
    ]
  },
  "sql-q14": {
    "summary": "Single-pass conditional aggregation keeps West with orders=0, payers=0, revenue=0, aov=NULL.",
    "visual": {
      "type": "groupby",
      "title": "Before \u2192 After: GROUP BY region",
      "groups": [
        {
          "key": "North",
          "inputNote": "3 completed (500,300,0) + 1 cancelled",
          "outputNote": "orders=3, payers=1, rev=800, aov=266.67",
          "highlight": "$0 order counts in AVG, not payers."
        },
        {
          "key": "South",
          "inputNote": "2 completed (400,400) + 1 refunded",
          "outputNote": "orders=2, payers=2, rev=800, aov=400",
          "highlight": "Refunded ignored."
        },
        {
          "key": "West",
          "inputNote": "1 cancelled (600)",
          "outputNote": "orders=0, payers=0, rev=0, aov=NULL",
          "highlight": "Retained by avoiding WHERE."
        }
      ]
    },
    "alternatives": [
      {
        "label": "FILTER (WHERE ...) (PostgreSQL)",
        "efficiency": "More efficient",
        "code": "SELECT region,\n  COUNT(*) FILTER (WHERE status = 'completed') AS orders,\n  COUNT(DISTINCT customer_id) FILTER (WHERE status = 'completed' AND revenue > 0) AS payers,\n  COALESCE(SUM(revenue) FILTER (WHERE status = 'completed'), 0) AS revenue,\n  AVG(revenue) FILTER (WHERE status = 'completed') AS aov\nFROM purchase_log\nGROUP BY region\nORDER BY region;",
        "explanation": "Single table scan, clean PostgreSQL syntax, safe on NULL AOV and cancelled-only groups."
      },
      {
        "label": "CASE WHEN inside aggregates (Portable)",
        "efficiency": "Less efficient (estimate)",
        "code": "SELECT region,\n  COUNT(CASE WHEN status='completed' THEN 1 END) AS orders,\n  COUNT(DISTINCT CASE WHEN status='completed' AND revenue>0 THEN customer_id END) AS payers,\n  COALESCE(SUM(CASE WHEN status='completed' THEN revenue END),0) AS revenue,\n  AVG(CASE WHEN status='completed' THEN revenue END) AS aov\nFROM purchase_log GROUP BY region ORDER BY region;",
        "explanation": "Works identically in MySQL/SQL Server/PostgreSQL, slightly wordier."
      }
    ]
  },
  "sql-q15": {
    "summary": "Both Feb 1 and Feb 2 have 2 eligible bookings and 1 cancellation \u2192 50.00%.",
    "alternatives": [
      {
        "label": "Direct GROUP BY aggregation",
        "efficiency": "More efficient",
        "code": "SELECT b.booked_on,\n  ROUND(100.0 * COUNT(*) FILTER (WHERE b.status IN ('rider_cancelled','driver_cancelled')) / COUNT(*), 2) AS cancellation_pct\nFROM ride_bookings b\nJOIN ride_accounts r ON r.account_id = b.rider_id\nJOIN ride_accounts d ON d.account_id = b.driver_id\nWHERE NOT r.banned AND NOT d.banned\n  AND b.booked_on >= DATE '2026-02-01' AND b.booked_on < DATE '2026-03-01'\nGROUP BY b.booked_on ORDER BY b.booked_on;",
        "explanation": "Aggregates rows directly in one hash/sort pass with minimal intermediate memory."
      },
      {
        "label": "CTE-staged aggregation",
        "efficiency": "Medium efficient",
        "code": "WITH grouped_data AS (\n  SELECT b.booked_on,\n  ROUND(100.0 * COUNT(*) FILTER (WHERE b.status IN ('rider_cancelled','driver_cancelled')) / COUNT(*), 2) AS cancellation_pct\nFROM ride_bookings b\nJOIN ride_accounts r ON r.account_id = b.rider_id\nJOIN ride_accounts d ON d.account_id = b.driver_id\nWHERE NOT r.banned AND NOT d.banned\n  AND b.booked_on >= DATE '2026-02-01' AND b.booked_on < DATE '2026-03-01'\nGROUP BY b.booked_on ORDER BY b.booked_on\n)\nSELECT * FROM grouped_data;",
        "explanation": "Easier to extend with follow-up filters, though it introduces an extra CTE layer."
      }
    ]
  },
  "sql-q16": {
    "summary": "Total completed revenue = 1600. North (800) = 50%, South (800) = 50%.",
    "alternatives": [
      {
        "label": "Single-pass window query",
        "efficiency": "More efficient",
        "code": "WITH regional AS (\n  SELECT region, SUM(revenue) AS revenue\n  FROM purchase_log WHERE status = 'completed'\n  GROUP BY region\n), shares AS (\n  SELECT region, revenue,\n    100.0 * revenue / NULLIF(SUM(revenue) OVER (), 0) AS revenue_share_pct\n  FROM regional\n)\nSELECT * FROM shares WHERE revenue >= 500\nORDER BY revenue DESC, region;",
        "explanation": "Computes rankings or running values in one pass without self-joining the table."
      },
      {
        "label": "Materialized CTE + outer select",
        "efficiency": "Less efficient (estimate)",
        "code": "WITH windowed AS (\n  WITH regional AS (\n  SELECT region, SUM(revenue) AS revenue\n  FROM purchase_log WHERE status = 'completed'\n  GROUP BY region\n), shares AS (\n  SELECT region, revenue,\n    100.0 * revenue / NULLIF(SUM(revenue) OVER (), 0) AS revenue_share_pct\n  FROM regional\n)\nSELECT * FROM shares WHERE revenue >= 500\nORDER BY revenue DESC, region\n)\nSELECT * FROM windowed;",
        "explanation": "Reads cleanly for debugging, but adds an extra projection pass over the window output."
      }
    ]
  },
  "sql-q17": {
    "summary": "North: 270/800 = 33.75%. South: 330/800 = 41.25%.",
    "alternatives": [
      {
        "label": "Direct GROUP BY aggregation",
        "efficiency": "More efficient",
        "code": "SELECT region,\n  SUM(revenue - cost) AS profit,\n  100.0 * SUM(revenue - cost) / NULLIF(SUM(revenue), 0) AS margin_pct\nFROM purchase_log\nWHERE status = 'completed'\nGROUP BY region ORDER BY region;",
        "explanation": "Aggregates rows directly in one hash/sort pass with minimal intermediate memory."
      },
      {
        "label": "CTE-staged aggregation",
        "efficiency": "Medium efficient",
        "code": "WITH grouped_data AS (\n  SELECT region,\n  SUM(revenue - cost) AS profit,\n  100.0 * SUM(revenue - cost) / NULLIF(SUM(revenue), 0) AS margin_pct\nFROM purchase_log\nWHERE status = 'completed'\nGROUP BY region ORDER BY region\n)\nSELECT * FROM grouped_data;",
        "explanation": "Easier to extend with follow-up filters, though it introduces an extra CTE layer."
      }
    ]
  },
  "sql-q18": {
    "summary": "Deduplicating sold_lines prevents SKU 101 from inflating outlet 1 to 100%.",
    "alternatives": [
      {
        "label": "Structured CTE query",
        "efficiency": "More efficient",
        "code": "WITH sold AS (SELECT DISTINCT sku_id FROM sold_lines)\nSELECT o.outlet_id,\n  COUNT(c.sku_id) AS eligible_skus,\n  COUNT(s.sku_id) AS sold_skus,\n  100.0 * COUNT(s.sku_id) / NULLIF(COUNT(c.sku_id), 0) AS penetration_pct\nFROM outlets o\nLEFT JOIN catalogue c ON c.outlet_id = o.outlet_id\nLEFT JOIN sold s ON s.sku_id = c.sku_id\nGROUP BY o.outlet_id ORDER BY o.outlet_id;",
        "explanation": "Breaks logic into clear steps and lets PostgreSQL reuse or inline the query plan cleanly."
      },
      {
        "label": "Inline derived-table form",
        "efficiency": "Medium efficient",
        "code": "SELECT *\nFROM (\n  WITH sold AS (SELECT DISTINCT sku_id FROM sold_lines)\nSELECT o.outlet_id,\n  COUNT(c.sku_id) AS eligible_skus,\n  COUNT(s.sku_id) AS sold_skus,\n  100.0 * COUNT(s.sku_id) / NULLIF(COUNT(c.sku_id), 0) AS penetration_pct\nFROM outlets o\nLEFT JOIN catalogue c ON c.outlet_id = o.outlet_id\nLEFT JOIN sold s ON s.sku_id = c.sku_id\nGROUP BY o.outlet_id ORDER BY o.outlet_id\n) AS t;",
        "explanation": "Produces the same result via a derived subquery, with an extra wrapper scan layer."
      }
    ]
  },
  "sql-q19": {
    "summary": "SKUs 10 (500) and 20 (300) reach 800 = 80% exactly; SKU 30 is excluded.",
    "alternatives": [
      {
        "label": "Single-pass window query",
        "efficiency": "More efficient",
        "code": "WITH totals AS (SELECT sku_id, SUM(net_revenue) AS revenue FROM sku_sales GROUP BY sku_id),\nrunning AS (\n  SELECT *, SUM(revenue) OVER () AS overall_revenue,\n    SUM(revenue) OVER (ORDER BY revenue DESC, sku_id ROWS UNBOUNDED PRECEDING) AS cumulative_revenue\n  FROM totals\n)\nSELECT sku_id, revenue, cumulative_revenue\nFROM running WHERE cumulative_revenue - revenue < 0.8 * overall_revenue\nORDER BY revenue DESC, sku_id;",
        "explanation": "Computes rankings or running values in one pass without self-joining the table."
      },
      {
        "label": "Materialized CTE + outer select",
        "efficiency": "Less efficient (estimate)",
        "code": "WITH windowed AS (\n  WITH totals AS (SELECT sku_id, SUM(net_revenue) AS revenue FROM sku_sales GROUP BY sku_id),\nrunning AS (\n  SELECT *, SUM(revenue) OVER () AS overall_revenue,\n    SUM(revenue) OVER (ORDER BY revenue DESC, sku_id ROWS UNBOUNDED PRECEDING) AS cumulative_revenue\n  FROM totals\n)\nSELECT sku_id, revenue, cumulative_revenue\nFROM running WHERE cumulative_revenue - revenue < 0.8 * overall_revenue\nORDER BY revenue DESC, sku_id\n)\nSELECT * FROM windowed;",
        "explanation": "Reads cleanly for debugging, but adds an extra projection pass over the window output."
      }
    ]
  },
  "sql-q20": {
    "summary": "Customer-day aggregation prevents double-counting; CROSS JOIN grid keeps web_only = 0.",
    "alternatives": [
      {
        "label": "Structured CTE query",
        "efficiency": "More efficient",
        "code": "WITH per_user AS (\n  SELECT spend_date, customer_id, SUM(amount) AS spend,\n    CASE WHEN COUNT(DISTINCT channel)=2 THEN 'both'\n         WHEN MIN(channel)='mobile' THEN 'mobile_only' ELSE 'web_only' END AS segment\n  FROM channel_spend GROUP BY spend_date, customer_id\n), segments(segment) AS (VALUES ('mobile_only'),('web_only'),('both')),\ndates AS (SELECT DISTINCT spend_date FROM channel_spend)\nSELECT d.spend_date, s.segment, COUNT(u.customer_id) AS customers, COALESCE(SUM(u.spend),0) AS total_spend\nFROM dates d CROSS JOIN segments s\nLEFT JOIN per_user u ON u.spend_date=d.spend_date AND u.segment=s.segment\nGROUP BY d.spend_date, s.segment ORDER BY d.spend_date, s.segment;",
        "explanation": "Breaks logic into clear steps and lets PostgreSQL reuse or inline the query plan cleanly."
      },
      {
        "label": "Inline derived-table form",
        "efficiency": "Medium efficient",
        "code": "SELECT *\nFROM (\n  WITH per_user AS (\n  SELECT spend_date, customer_id, SUM(amount) AS spend,\n    CASE WHEN COUNT(DISTINCT channel)=2 THEN 'both'\n         WHEN MIN(channel)='mobile' THEN 'mobile_only' ELSE 'web_only' END AS segment\n  FROM channel_spend GROUP BY spend_date, customer_id\n), segments(segment) AS (VALUES ('mobile_only'),('web_only'),('both')),\ndates AS (SELECT DISTINCT spend_date FROM channel_spend)\nSELECT d.spend_date, s.segment, COUNT(u.customer_id) AS customers, COALESCE(SUM(u.spend),0) AS total_spend\nFROM dates d CROSS JOIN segments s\nLEFT JOIN per_user u ON u.spend_date=d.spend_date AND u.segment=s.segment\nGROUP BY d.spend_date, s.segment ORDER BY d.spend_date, s.segment\n) AS t;",
        "explanation": "Produces the same result via a derived subquery, with an extra wrapper scan layer."
      }
    ]
  },
  "sql-q21": {
    "summary": "Pre-aggregating prevents fan-out; FULL OUTER JOIN preserves both sales-only and target-only rows.",
    "alternatives": [
      {
        "label": "Structured CTE query",
        "efficiency": "More efficient",
        "code": "WITH actual AS (SELECT region, month_start, SUM(amount) AS revenue FROM branch_sales GROUP BY region, month_start),\nmonthly AS (\n  SELECT COALESCE(a.region,t.region) AS region, COALESCE(a.month_start,t.month_start) AS month_start,\n    COALESCE(a.revenue,0) AS revenue, 100.0*COALESCE(a.revenue,0)/NULLIF(t.target,0) AS pct\n  FROM actual a FULL OUTER JOIN branch_targets t USING (region, month_start)\n)\nSELECT region,\n  COALESCE(MAX(revenue) FILTER (WHERE month_start=DATE '2026-01-01'),0) AS jan_revenue,\n  MAX(pct) FILTER (WHERE month_start=DATE '2026-01-01') AS jan_pct,\n  COALESCE(MAX(revenue) FILTER (WHERE month_start=DATE '2026-02-01'),0) AS feb_revenue,\n  MAX(pct) FILTER (WHERE month_start=DATE '2026-02-01') AS feb_pct,\n  COALESCE(MAX(revenue) FILTER (WHERE month_start=DATE '2026-03-01'),0) AS mar_revenue,\n  MAX(pct) FILTER (WHERE month_start=DATE '2026-03-01') AS mar_pct\nFROM monthly WHERE month_start>=DATE '2026-01-01' AND month_start<DATE '2026-04-01'\nGROUP BY region ORDER BY region;",
        "explanation": "Breaks logic into clear steps and lets PostgreSQL reuse or inline the query plan cleanly."
      },
      {
        "label": "Inline derived-table form",
        "efficiency": "Medium efficient",
        "code": "SELECT *\nFROM (\n  WITH actual AS (SELECT region, month_start, SUM(amount) AS revenue FROM branch_sales GROUP BY region, month_start),\nmonthly AS (\n  SELECT COALESCE(a.region,t.region) AS region, COALESCE(a.month_start,t.month_start) AS month_start,\n    COALESCE(a.revenue,0) AS revenue, 100.0*COALESCE(a.revenue,0)/NULLIF(t.target,0) AS pct\n  FROM actual a FULL OUTER JOIN branch_targets t USING (region, month_start)\n)\nSELECT region,\n  COALESCE(MAX(revenue) FILTER (WHERE month_start=DATE '2026-01-01'),0) AS jan_revenue,\n  MAX(pct) FILTER (WHERE month_start=DATE '2026-01-01') AS jan_pct,\n  COALESCE(MAX(revenue) FILTER (WHERE month_start=DATE '2026-02-01'),0) AS feb_revenue,\n  MAX(pct) FILTER (WHERE month_start=DATE '2026-02-01') AS feb_pct,\n  COALESCE(MAX(revenue) FILTER (WHERE month_start=DATE '2026-03-01'),0) AS mar_revenue,\n  MAX(pct) FILTER (WHERE month_start=DATE '2026-03-01') AS mar_pct\nFROM monthly WHERE month_start>=DATE '2026-01-01' AND month_start<DATE '2026-04-01'\nGROUP BY region ORDER BY region\n) AS t;",
        "explanation": "Produces the same result via a derived subquery, with an extra wrapper scan layer."
      }
    ]
  },
  "sql-q22": {
    "summary": "PERCENTILE_CONT(0.5) interpolates between 20 and 30 \u2192 25; returns NULL for all-NULL segment B.",
    "alternatives": [
      {
        "label": "Direct GROUP BY aggregation",
        "efficiency": "More efficient",
        "code": "SELECT segment,\n  COUNT(amount) AS observations,\n  AVG(amount) AS mean_amount,\n  PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY amount) AS median_amount\nFROM segment_values\nGROUP BY segment\nORDER BY segment;",
        "explanation": "Aggregates rows directly in one hash/sort pass with minimal intermediate memory."
      },
      {
        "label": "CTE-staged aggregation",
        "efficiency": "Medium efficient",
        "code": "WITH grouped_data AS (\n  SELECT segment,\n  COUNT(amount) AS observations,\n  AVG(amount) AS mean_amount,\n  PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY amount) AS median_amount\nFROM segment_values\nGROUP BY segment\nORDER BY segment\n)\nSELECT * FROM grouped_data;",
        "explanation": "Easier to extend with follow-up filters, though it introduces an extra CTE layer."
      }
    ]
  },
  "sql-q23a": {
    "summary": "Segment A returns tied modes (10,2) and (20,2). All-NULL B returns (NULL, 0).",
    "alternatives": [
      {
        "label": "Single-pass window query",
        "efficiency": "More efficient",
        "code": "WITH freq AS (\n  SELECT segment, amount, COUNT(*) AS frequency\n  FROM segment_values WHERE amount IS NOT NULL GROUP BY segment, amount\n), ranked AS (\n  SELECT *, DENSE_RANK() OVER (PARTITION BY segment ORDER BY frequency DESC) AS rnk FROM freq\n)\nSELECT s.segment, r.amount, COALESCE(r.frequency,0) AS frequency\nFROM (SELECT DISTINCT segment FROM segment_values) s\nLEFT JOIN ranked r ON r.segment=s.segment AND r.rnk=1\nORDER BY s.segment, r.amount;",
        "explanation": "Computes rankings or running values in one pass without self-joining the table."
      },
      {
        "label": "Materialized CTE + outer select",
        "efficiency": "Less efficient (estimate)",
        "code": "WITH windowed AS (\n  WITH freq AS (\n  SELECT segment, amount, COUNT(*) AS frequency\n  FROM segment_values WHERE amount IS NOT NULL GROUP BY segment, amount\n), ranked AS (\n  SELECT *, DENSE_RANK() OVER (PARTITION BY segment ORDER BY frequency DESC) AS rnk FROM freq\n)\nSELECT s.segment, r.amount, COALESCE(r.frequency,0) AS frequency\nFROM (SELECT DISTINCT segment FROM segment_values) s\nLEFT JOIN ranked r ON r.segment=s.segment AND r.rnk=1\nORDER BY s.segment, r.amount\n)\nSELECT * FROM windowed;",
        "explanation": "Reads cleanly for debugging, but adds an extra projection pass over the window output."
      }
    ]
  },
  "sql-q23b": {
    "summary": "Weighted rate is 91 / 100 = 91.0% (not the unweighted mean 70.9%).",
    "alternatives": [
      {
        "label": "Direct GROUP BY aggregation",
        "efficiency": "More efficient",
        "code": "SELECT region,\n  100.0 * SUM(successes) / NULLIF(SUM(attempts), 0) AS success_pct\nFROM service_attempts\nGROUP BY region ORDER BY region;",
        "explanation": "Aggregates rows directly in one hash/sort pass with minimal intermediate memory."
      },
      {
        "label": "CTE-staged aggregation",
        "efficiency": "Medium efficient",
        "code": "WITH grouped_data AS (\n  SELECT region,\n  100.0 * SUM(successes) / NULLIF(SUM(attempts), 0) AS success_pct\nFROM service_attempts\nGROUP BY region ORDER BY region\n)\nSELECT * FROM grouped_data;",
        "explanation": "Easier to extend with follow-up filters, though it introduces an extra CTE layer."
      }
    ]
  },
  "sql-q24": {
    "summary": "DENSE_RANK keeps both tied partners (2, 3) in Z1 and drops Z2 (only 1 distinct level).",
    "alternatives": [
      {
        "label": "Single-pass window query",
        "efficiency": "More efficient",
        "code": "WITH ranked AS (\n  SELECT *, DENSE_RANK() OVER (PARTITION BY zone ORDER BY monthly_earnings DESC) AS rnk\n  FROM delivery_earnings WHERE monthly_earnings IS NOT NULL\n)\nSELECT zone, partner_id, monthly_earnings FROM ranked WHERE rnk = 2\nORDER BY zone, partner_id;",
        "explanation": "Computes rankings or running values in one pass without self-joining the table."
      },
      {
        "label": "Materialized CTE + outer select",
        "efficiency": "Less efficient (estimate)",
        "code": "WITH windowed AS (\n  WITH ranked AS (\n  SELECT *, DENSE_RANK() OVER (PARTITION BY zone ORDER BY monthly_earnings DESC) AS rnk\n  FROM delivery_earnings WHERE monthly_earnings IS NOT NULL\n)\nSELECT zone, partner_id, monthly_earnings FROM ranked WHERE rnk = 2\nORDER BY zone, partner_id\n)\nSELECT * FROM windowed;",
        "explanation": "Reads cleanly for debugging, but adds an extra projection pass over the window output."
      }
    ]
  },
  "sql-q25": {
    "summary": "Tied level 300 (rank 1), 200 (rank 2), 100 (rank 3) returns 4 items total.",
    "alternatives": [
      {
        "label": "Single-pass window query",
        "efficiency": "More efficient",
        "code": "WITH totals AS (\n  SELECT category, item_id, SUM(revenue) AS revenue FROM item_revenue\n  WHERE sold_on >= DATE '2026-02-01' AND sold_on < DATE '2026-03-01'\n  GROUP BY category, item_id\n), ranked AS (\n  SELECT *, DENSE_RANK() OVER (PARTITION BY category ORDER BY revenue DESC) AS rnk FROM totals\n)\nSELECT category, item_id, revenue, rnk FROM ranked WHERE rnk <= 3\nORDER BY category, rnk, item_id;",
        "explanation": "Computes rankings or running values in one pass without self-joining the table."
      },
      {
        "label": "Materialized CTE + outer select",
        "efficiency": "Less efficient (estimate)",
        "code": "WITH windowed AS (\n  WITH totals AS (\n  SELECT category, item_id, SUM(revenue) AS revenue FROM item_revenue\n  WHERE sold_on >= DATE '2026-02-01' AND sold_on < DATE '2026-03-01'\n  GROUP BY category, item_id\n), ranked AS (\n  SELECT *, DENSE_RANK() OVER (PARTITION BY category ORDER BY revenue DESC) AS rnk FROM totals\n)\nSELECT category, item_id, revenue, rnk FROM ranked WHERE rnk <= 3\nORDER BY category, rnk, item_id\n)\nSELECT * FROM windowed;",
        "explanation": "Reads cleanly for debugging, but adds an extra projection pass over the window output."
      }
    ]
  },
  "sql-q26": {
    "summary": "ROW_NUMBER with item_id tie-breaker gives deterministic positions 1, 2, 3.",
    "alternatives": [
      {
        "label": "Single-pass window query",
        "efficiency": "More efficient",
        "code": "WITH totals AS (\n  SELECT category, item_id, SUM(revenue) AS revenue FROM item_revenue\n  WHERE sold_on >= DATE '2026-02-01' AND sold_on < DATE '2026-03-01'\n  GROUP BY category, item_id\n), ranked AS (\n  SELECT *, ROW_NUMBER() OVER (PARTITION BY category ORDER BY revenue DESC, item_id) AS position FROM totals\n)\nSELECT category, item_id, revenue, position FROM ranked WHERE position <= 3\nORDER BY category, position;",
        "explanation": "Computes rankings or running values in one pass without self-joining the table."
      },
      {
        "label": "Materialized CTE + outer select",
        "efficiency": "Less efficient (estimate)",
        "code": "WITH windowed AS (\n  WITH totals AS (\n  SELECT category, item_id, SUM(revenue) AS revenue FROM item_revenue\n  WHERE sold_on >= DATE '2026-02-01' AND sold_on < DATE '2026-03-01'\n  GROUP BY category, item_id\n), ranked AS (\n  SELECT *, ROW_NUMBER() OVER (PARTITION BY category ORDER BY revenue DESC, item_id) AS position FROM totals\n)\nSELECT category, item_id, revenue, position FROM ranked WHERE position <= 3\nORDER BY category, position\n)\nSELECT * FROM windowed;",
        "explanation": "Reads cleanly for debugging, but adds an extra projection pass over the window output."
      }
    ]
  },
  "sql-q27": {
    "summary": "User 1 gets event 2 (tie-break larger event_id); users 2 and 3 get NULLs.",
    "alternatives": [
      {
        "label": "Single-pass window query",
        "efficiency": "More efficient",
        "code": "WITH successes AS (\n  SELECT *, ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY event_at DESC, event_id DESC) AS rn\n  FROM access_events WHERE outcome = 'success'\n)\nSELECT u.user_id, s.event_id, s.event_at\nFROM app_users u\nLEFT JOIN successes s ON s.user_id = u.user_id AND s.rn = 1\nORDER BY u.user_id;",
        "explanation": "Computes rankings or running values in one pass without self-joining the table."
      },
      {
        "label": "Materialized CTE + outer select",
        "efficiency": "Less efficient (estimate)",
        "code": "WITH windowed AS (\n  WITH successes AS (\n  SELECT *, ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY event_at DESC, event_id DESC) AS rn\n  FROM access_events WHERE outcome = 'success'\n)\nSELECT u.user_id, s.event_id, s.event_at\nFROM app_users u\nLEFT JOIN successes s ON s.user_id = u.user_id AND s.rn = 1\nORDER BY u.user_id\n)\nSELECT * FROM windowed;",
        "explanation": "Reads cleanly for debugging, but adds an extra projection pass over the window output."
      }
    ]
  },
  "sql-q28": {
    "summary": "Member 10 returns activity 2 (click); member 20 falls back to activity 4 (view).",
    "alternatives": [
      {
        "label": "Single-pass window query",
        "efficiency": "More efficient",
        "code": "WITH ranked AS (\n  SELECT *, ROW_NUMBER() OVER (PARTITION BY member_id ORDER BY activity_at DESC, activity_id DESC) AS rn,\n    COUNT(*) OVER (PARTITION BY member_id) AS n\n  FROM member_activity\n)\nSELECT member_id, activity_id, activity_at, activity_type\nFROM ranked WHERE rn = CASE WHEN n = 1 THEN 1 ELSE 2 END\nORDER BY member_id;",
        "explanation": "Computes rankings or running values in one pass without self-joining the table."
      },
      {
        "label": "Materialized CTE + outer select",
        "efficiency": "Less efficient (estimate)",
        "code": "WITH windowed AS (\n  WITH ranked AS (\n  SELECT *, ROW_NUMBER() OVER (PARTITION BY member_id ORDER BY activity_at DESC, activity_id DESC) AS rn,\n    COUNT(*) OVER (PARTITION BY member_id) AS n\n  FROM member_activity\n)\nSELECT member_id, activity_id, activity_at, activity_type\nFROM ranked WHERE rn = CASE WHEN n = 1 THEN 1 ELSE 2 END\nORDER BY member_id\n)\nSELECT * FROM windowed;",
        "explanation": "Reads cleanly for debugging, but adds an extra projection pass over the window output."
      }
    ]
  },
  "sql-q29": {
    "summary": "Customer 1 \u2192 sub 2 (open-ended); Customer 3 \u2192 sub 4 (starts at snapshot); Customer 2 omitted.",
    "alternatives": [
      {
        "label": "Single-pass window query",
        "efficiency": "More efficient",
        "code": "WITH eligible AS (\n  SELECT *, ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY activated_at DESC, subscription_id DESC) AS rn\n  FROM plan_history\n  WHERE activated_at <= TIMESTAMP '2026-03-01 00:00:00'\n    AND (ended_at > TIMESTAMP '2026-03-01 00:00:00' OR ended_at IS NULL)\n)\nSELECT customer_id, subscription_id, activated_at FROM eligible WHERE rn = 1\nORDER BY customer_id;",
        "explanation": "Computes rankings or running values in one pass without self-joining the table."
      },
      {
        "label": "Materialized CTE + outer select",
        "efficiency": "Less efficient (estimate)",
        "code": "WITH windowed AS (\n  WITH eligible AS (\n  SELECT *, ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY activated_at DESC, subscription_id DESC) AS rn\n  FROM plan_history\n  WHERE activated_at <= TIMESTAMP '2026-03-01 00:00:00'\n    AND (ended_at > TIMESTAMP '2026-03-01 00:00:00' OR ended_at IS NULL)\n)\nSELECT customer_id, subscription_id, activated_at FROM eligible WHERE rn = 1\nORDER BY customer_id\n)\nSELECT * FROM windowed;",
        "explanation": "Reads cleanly for debugging, but adds an extra projection pass over the window output."
      }
    ]
  },
  "sql-q30": {
    "summary": "Products 1 and 2 tie at 50% growth; Product 3 excluded (Jan = 0).",
    "alternatives": [
      {
        "label": "Single-pass window query",
        "efficiency": "More efficient",
        "code": "WITH growth AS (\n  SELECT c.category, c.product_id, 100.0*(c.revenue-p.revenue)/p.revenue AS growth_pct\n  FROM product_months c JOIN product_months p\n    ON p.product_id=c.product_id AND p.month_start=DATE '2026-01-01'\n  WHERE c.month_start=DATE '2026-02-01' AND p.revenue>0 AND c.revenue IS NOT NULL\n), ranked AS (\n  SELECT *, DENSE_RANK() OVER (PARTITION BY category ORDER BY growth_pct DESC) AS rnk FROM growth\n)\nSELECT category, product_id, growth_pct FROM ranked WHERE rnk=1\nORDER BY category, product_id;",
        "explanation": "Computes rankings or running values in one pass without self-joining the table."
      },
      {
        "label": "Materialized CTE + outer select",
        "efficiency": "Less efficient (estimate)",
        "code": "WITH windowed AS (\n  WITH growth AS (\n  SELECT c.category, c.product_id, 100.0*(c.revenue-p.revenue)/p.revenue AS growth_pct\n  FROM product_months c JOIN product_months p\n    ON p.product_id=c.product_id AND p.month_start=DATE '2026-01-01'\n  WHERE c.month_start=DATE '2026-02-01' AND p.revenue>0 AND c.revenue IS NOT NULL\n), ranked AS (\n  SELECT *, DENSE_RANK() OVER (PARTITION BY category ORDER BY growth_pct DESC) AS rnk FROM growth\n)\nSELECT category, product_id, growth_pct FROM ranked WHERE rnk=1\nORDER BY category, product_id\n)\nSELECT * FROM windowed;",
        "explanation": "Reads cleanly for debugging, but adds an extra projection pass over the window output."
      }
    ]
  },
  "sql-q31": {
    "summary": "Outlet 2 excluded (<10 orders). Outlet 1 returned with 10 orders, revenue 1000.",
    "alternatives": [
      {
        "label": "Single-pass window query",
        "efficiency": "More efficient",
        "code": "WITH eligible AS (\n  SELECT city, outlet_id, COUNT(*) AS completed_orders, SUM(revenue) AS revenue\n  FROM outlet_orders WHERE status='completed'\n  GROUP BY city, outlet_id HAVING COUNT(*)>=10\n), ranked AS (\n  SELECT *, DENSE_RANK() OVER (PARTITION BY city ORDER BY revenue) AS rnk FROM eligible\n)\nSELECT city, outlet_id, completed_orders, revenue FROM ranked WHERE rnk=1\nORDER BY city, outlet_id;",
        "explanation": "Computes rankings or running values in one pass without self-joining the table."
      },
      {
        "label": "Materialized CTE + outer select",
        "efficiency": "Less efficient (estimate)",
        "code": "WITH windowed AS (\n  WITH eligible AS (\n  SELECT city, outlet_id, COUNT(*) AS completed_orders, SUM(revenue) AS revenue\n  FROM outlet_orders WHERE status='completed'\n  GROUP BY city, outlet_id HAVING COUNT(*)>=10\n), ranked AS (\n  SELECT *, DENSE_RANK() OVER (PARTITION BY city ORDER BY revenue) AS rnk FROM eligible\n)\nSELECT city, outlet_id, completed_orders, revenue FROM ranked WHERE rnk=1\nORDER BY city, outlet_id\n)\nSELECT * FROM windowed;",
        "explanation": "Reads cleanly for debugging, but adds an extra projection pass over the window output."
      }
    ]
  },
  "sql-q32": {
    "summary": "Date-based self-join gives NULL for Mar 2026 (Feb missing) and +25% for Apr 2026.",
    "alternatives": [
      {
        "label": "Explicit JOIN query",
        "efficiency": "More efficient",
        "code": "SELECT c.product_id, c.month_start, c.revenue, p.revenue AS previous_revenue,\n  100.0*(c.revenue-p.revenue)/NULLIF(p.revenue,0) AS mom_growth_pct\nFROM monthly_turnover c\nLEFT JOIN monthly_turnover p\n  ON p.product_id=c.product_id AND p.month_start=(c.month_start - INTERVAL '1 month')::date\nWHERE c.month_start>=DATE '2026-01-01' AND c.month_start<DATE '2026-05-01'\nORDER BY c.product_id, c.month_start;",
        "explanation": "Lets the planner choose hash/merge/index joins directly with minimal overhead."
      },
      {
        "label": "Subquery-wrapped join result",
        "efficiency": "Less efficient (estimate)",
        "code": "SELECT * FROM (\n  SELECT c.product_id, c.month_start, c.revenue, p.revenue AS previous_revenue,\n  100.0*(c.revenue-p.revenue)/NULLIF(p.revenue,0) AS mom_growth_pct\nFROM monthly_turnover c\nLEFT JOIN monthly_turnover p\n  ON p.product_id=c.product_id AND p.month_start=(c.month_start - INTERVAL '1 month')::date\nWHERE c.month_start>=DATE '2026-01-01' AND c.month_start<DATE '2026-05-01'\nORDER BY c.product_id, c.month_start\n) AS joined_rows;",
        "explanation": "Same output, but wraps the join inside an extra derived table scan."
      }
    ]
  },
  "sql-q33": {
    "summary": "Product 1 Jan = comparable (+20%); Mar/Apr = missing_prior; Product 2 Feb = zero_prior.",
    "alternatives": [
      {
        "label": "Explicit JOIN query",
        "efficiency": "More efficient",
        "code": "SELECT c.product_id, c.month_start, c.revenue, p.revenue AS prior_revenue,\n  CASE WHEN p.product_id IS NULL THEN 'missing_prior'\n       WHEN p.revenue=0 THEN 'zero_prior' ELSE 'comparable' END AS comparison_status,\n  100.0*(c.revenue-p.revenue)/NULLIF(p.revenue,0) AS yoy_growth_pct\nFROM monthly_turnover c\nLEFT JOIN monthly_turnover p\n  ON p.product_id=c.product_id AND p.month_start=(c.month_start - INTERVAL '1 year')::date\nWHERE c.month_start>=DATE '2026-01-01' AND c.month_start<DATE '2027-01-01'\nORDER BY c.product_id, c.month_start;",
        "explanation": "Lets the planner choose hash/merge/index joins directly with minimal overhead."
      },
      {
        "label": "Subquery-wrapped join result",
        "efficiency": "Less efficient (estimate)",
        "code": "SELECT * FROM (\n  SELECT c.product_id, c.month_start, c.revenue, p.revenue AS prior_revenue,\n  CASE WHEN p.product_id IS NULL THEN 'missing_prior'\n       WHEN p.revenue=0 THEN 'zero_prior' ELSE 'comparable' END AS comparison_status,\n  100.0*(c.revenue-p.revenue)/NULLIF(p.revenue,0) AS yoy_growth_pct\nFROM monthly_turnover c\nLEFT JOIN monthly_turnover p\n  ON p.product_id=c.product_id AND p.month_start=(c.month_start - INTERVAL '1 year')::date\nWHERE c.month_start>=DATE '2026-01-01' AND c.month_start<DATE '2027-01-01'\nORDER BY c.product_id, c.month_start\n) AS joined_rows;",
        "explanation": "Same output, but wraps the join inside an extra derived table scan."
      }
    ]
  },
  "sql-q34": {
    "summary": "Daily rollup first, then partitioned running sum resets cleanly on Feb 1.",
    "alternatives": [
      {
        "label": "Single-pass window query",
        "efficiency": "More efficient",
        "code": "WITH daily AS (SELECT occurred_at::date AS sale_date, SUM(amount) AS revenue FROM cash_transactions GROUP BY occurred_at::date)\nSELECT sale_date, revenue,\n  SUM(revenue) OVER (PARTITION BY DATE_TRUNC('month', sale_date) ORDER BY sale_date ROWS UNBOUNDED PRECEDING) AS mtd_revenue\nFROM daily ORDER BY sale_date;",
        "explanation": "Computes rankings or running values in one pass without self-joining the table."
      },
      {
        "label": "Materialized CTE + outer select",
        "efficiency": "Less efficient (estimate)",
        "code": "WITH windowed AS (\n  WITH daily AS (SELECT occurred_at::date AS sale_date, SUM(amount) AS revenue FROM cash_transactions GROUP BY occurred_at::date)\nSELECT sale_date, revenue,\n  SUM(revenue) OVER (PARTITION BY DATE_TRUNC('month', sale_date) ORDER BY sale_date ROWS UNBOUNDED PRECEDING) AS mtd_revenue\nFROM daily ORDER BY sale_date\n)\nSELECT * FROM windowed;",
        "explanation": "Reads cleanly for debugging, but adds an extra projection pass over the window output."
      }
    ]
  },
  "sql-q35": {
    "summary": "GENERATE_SERIES fills all 14 days so the 7-row frame equals exactly 7 calendar days.",
    "alternatives": [
      {
        "label": "Structured CTE query",
        "efficiency": "More efficient",
        "code": "WITH calendar AS (SELECT d::date AS day FROM GENERATE_SERIES(DATE '2026-02-01', DATE '2026-02-14', INTERVAL '1 day') g(d)),\nfilled AS (SELECT c.day, COALESCE(r.revenue,0) AS revenue FROM calendar c LEFT JOIN daily_receipts r ON r.receipt_date=c.day),\nrolling AS (SELECT *, COUNT(*) OVER w AS dates_in_window, AVG(revenue) OVER w AS avg_revenue FROM filled WINDOW w AS (ORDER BY day ROWS BETWEEN 6 PRECEDING AND CURRENT ROW))\nSELECT day, revenue, CASE WHEN dates_in_window=7 THEN avg_revenue END AS avg_7d FROM rolling ORDER BY day;",
        "explanation": "Breaks logic into clear steps and lets PostgreSQL reuse or inline the query plan cleanly."
      },
      {
        "label": "Inline derived-table form",
        "efficiency": "Medium efficient",
        "code": "SELECT *\nFROM (\n  WITH calendar AS (SELECT d::date AS day FROM GENERATE_SERIES(DATE '2026-02-01', DATE '2026-02-14', INTERVAL '1 day') g(d)),\nfilled AS (SELECT c.day, COALESCE(r.revenue,0) AS revenue FROM calendar c LEFT JOIN daily_receipts r ON r.receipt_date=c.day),\nrolling AS (SELECT *, COUNT(*) OVER w AS dates_in_window, AVG(revenue) OVER w AS avg_revenue FROM filled WINDOW w AS (ORDER BY day ROWS BETWEEN 6 PRECEDING AND CURRENT ROW))\nSELECT day, revenue, CASE WHEN dates_in_window=7 THEN avg_revenue END AS avg_7d FROM rolling ORDER BY day\n) AS t;",
        "explanation": "Produces the same result via a derived subquery, with an extra wrapper scan layer."
      }
    ]
  }
};
