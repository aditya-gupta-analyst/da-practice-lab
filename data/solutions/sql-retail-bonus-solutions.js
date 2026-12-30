/** Solutions for Retail Pack (10) + Bonus SQL (10). Loaded ONLY after passing. */
export const SQL_RETAIL_BONUS_SOLUTIONS = {
  "sql-retail-01": {
    "summary": "Returns 2 row(s) on the real retail_practice_pack dataset.",
    "alternatives": [
      {
        "label": "Direct GROUP BY aggregation",
        "efficiency": "More efficient",
        "code": "SELECT channel, COUNT(*) AS orders FROM orders WHERE status='completed' GROUP BY channel ORDER BY channel;",
        "explanation": "Aggregates rows directly in one hash/sort pass with minimal intermediate memory."
      },
      {
        "label": "CTE-staged aggregation",
        "efficiency": "Medium efficient",
        "code": "WITH grouped_data AS (\n  SELECT channel, COUNT(*) AS orders FROM orders WHERE status='completed' GROUP BY channel ORDER BY channel\n)\nSELECT * FROM grouped_data;",
        "explanation": "Easier to extend with follow-up filters, though it introduces an extra CTE layer."
      }
    ]
  },
  "sql-retail-02": {
    "summary": "Returns 3 row(s) on the real retail_practice_pack dataset.",
    "alternatives": [
      {
        "label": "Direct GROUP BY aggregation",
        "efficiency": "More efficient",
        "code": "SELECT p.category, SUM(i.qty*i.sale_price) AS revenue FROM order_items i JOIN orders o ON o.order_id=i.order_id JOIN products p ON p.product_id=i.product_id WHERE o.status='completed' GROUP BY p.category ORDER BY revenue DESC;",
        "explanation": "Aggregates rows directly in one hash/sort pass with minimal intermediate memory."
      },
      {
        "label": "CTE-staged aggregation",
        "efficiency": "Medium efficient",
        "code": "WITH grouped_data AS (\n  SELECT p.category, SUM(i.qty*i.sale_price) AS revenue FROM order_items i JOIN orders o ON o.order_id=i.order_id JOIN products p ON p.product_id=i.product_id WHERE o.status='completed' GROUP BY p.category ORDER BY revenue DESC\n)\nSELECT * FROM grouped_data;",
        "explanation": "Easier to extend with follow-up filters, though it introduces an extra CTE layer."
      }
    ]
  },
  "sql-retail-03": {
    "summary": "Returns 10 row(s) on the real retail_practice_pack dataset.",
    "alternatives": [
      {
        "label": "Anti-join using NOT EXISTS",
        "efficiency": "More efficient",
        "code": "SELECT c.customer_id, c.customer_name FROM customers c WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id=c.customer_id) ORDER BY c.customer_id;",
        "explanation": "Stops scanning the inner table on the first match and handles NULLs safely."
      },
      {
        "label": "CTE-wrapped anti-join",
        "efficiency": "Medium efficient",
        "code": "WITH result AS (\n  SELECT c.customer_id, c.customer_name FROM customers c WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id=c.customer_id) ORDER BY c.customer_id\n)\nSELECT * FROM result;",
        "explanation": "Adds a CTE wrapper for readability; may materialize an extra step on older planners."
      }
    ]
  },
  "sql-retail-04": {
    "summary": "Returns 10 row(s) on the real retail_practice_pack dataset.",
    "alternatives": [
      {
        "label": "Direct single-pass SELECT",
        "efficiency": "More efficient",
        "code": "SELECT product_name, CASE WHEN list_price>=5000 THEN 'High' WHEN list_price>=1000 THEN 'Mid' ELSE 'Low' END AS band FROM products ORDER BY product_id;",
        "explanation": "Scans the table once with no extra subquery layer."
      },
      {
        "label": "Derived-table wrapper",
        "efficiency": "Less efficient (estimate)",
        "code": "SELECT * FROM (\n  SELECT product_name, CASE WHEN list_price>=5000 THEN 'High' WHEN list_price>=1000 THEN 'Mid' ELSE 'Low' END AS band FROM products ORDER BY product_id\n) AS q;",
        "explanation": "Produces the same rows with one extra wrapper pass over the result."
      }
    ]
  },
  "sql-retail-05": {
    "summary": "Returns 3 row(s) on the real retail_practice_pack dataset.",
    "alternatives": [
      {
        "label": "Direct GROUP BY aggregation",
        "efficiency": "More efficient",
        "code": "SELECT c.city, COUNT(*) AS orders FROM orders o JOIN customers c ON c.customer_id=o.customer_id WHERE o.status='completed' GROUP BY c.city HAVING COUNT(*)>200 ORDER BY orders DESC, c.city;",
        "explanation": "Aggregates rows directly in one hash/sort pass with minimal intermediate memory."
      },
      {
        "label": "CTE-staged aggregation",
        "efficiency": "Medium efficient",
        "code": "WITH grouped_data AS (\n  SELECT c.city, COUNT(*) AS orders FROM orders o JOIN customers c ON c.customer_id=o.customer_id WHERE o.status='completed' GROUP BY c.city HAVING COUNT(*)>200 ORDER BY orders DESC, c.city\n)\nSELECT * FROM grouped_data;",
        "explanation": "Easier to extend with follow-up filters, though it introduces an extra CTE layer."
      }
    ]
  },
  "sql-retail-06": {
    "summary": "Returns 4 row(s) on the real retail_practice_pack dataset.",
    "alternatives": [
      {
        "label": "Direct GROUP BY aggregation",
        "efficiency": "More efficient",
        "code": "SELECT i.discount_pct, ROUND(100.0*SUM(i.qty*(i.sale_price-p.unit_cost))/SUM(i.qty*i.sale_price),2) AS margin_pct FROM order_items i JOIN orders o ON o.order_id=i.order_id JOIN products p ON p.product_id=i.product_id WHERE o.status='completed' GROUP BY i.discount_pct ORDER BY i.discount_pct;",
        "explanation": "Aggregates rows directly in one hash/sort pass with minimal intermediate memory."
      },
      {
        "label": "CTE-staged aggregation",
        "efficiency": "Medium efficient",
        "code": "WITH grouped_data AS (\n  SELECT i.discount_pct, ROUND(100.0*SUM(i.qty*(i.sale_price-p.unit_cost))/SUM(i.qty*i.sale_price),2) AS margin_pct FROM order_items i JOIN orders o ON o.order_id=i.order_id JOIN products p ON p.product_id=i.product_id WHERE o.status='completed' GROUP BY i.discount_pct ORDER BY i.discount_pct\n)\nSELECT * FROM grouped_data;",
        "explanation": "Easier to extend with follow-up filters, though it introduces an extra CTE layer."
      }
    ]
  },
  "sql-retail-07": {
    "summary": "Returns 3 row(s) on the real retail_practice_pack dataset.",
    "alternatives": [
      {
        "label": "Direct GROUP BY aggregation",
        "efficiency": "More efficient",
        "code": "SELECT p.category, ROUND(100.0*COUNT(r.return_id)/COUNT(*),2) AS return_pct FROM order_items i JOIN orders o ON o.order_id=i.order_id JOIN products p ON p.product_id=i.product_id LEFT JOIN returns r ON r.item_id=i.item_id WHERE o.status='completed' GROUP BY p.category ORDER BY return_pct DESC;",
        "explanation": "Aggregates rows directly in one hash/sort pass with minimal intermediate memory."
      },
      {
        "label": "CTE-staged aggregation",
        "efficiency": "Medium efficient",
        "code": "WITH grouped_data AS (\n  SELECT p.category, ROUND(100.0*COUNT(r.return_id)/COUNT(*),2) AS return_pct FROM order_items i JOIN orders o ON o.order_id=i.order_id JOIN products p ON p.product_id=i.product_id LEFT JOIN returns r ON r.item_id=i.item_id WHERE o.status='completed' GROUP BY p.category ORDER BY return_pct DESC\n)\nSELECT * FROM grouped_data;",
        "explanation": "Easier to extend with follow-up filters, though it introduces an extra CTE layer."
      }
    ]
  },
  "sql-retail-08": {
    "summary": "Returns 4 row(s) on the real retail_practice_pack dataset.",
    "alternatives": [
      {
        "label": "Direct single-pass SELECT",
        "efficiency": "More efficient",
        "code": "SELECT p.product_name, p.category FROM products p WHERE p.list_price>(SELECT AVG(x.list_price) FROM products x WHERE x.category=p.category) ORDER BY p.product_name;",
        "explanation": "Scans the table once with no extra subquery layer."
      },
      {
        "label": "Derived-table wrapper",
        "efficiency": "Less efficient (estimate)",
        "code": "SELECT * FROM (\n  SELECT p.product_name, p.category FROM products p WHERE p.list_price>(SELECT AVG(x.list_price) FROM products x WHERE x.category=p.category) ORDER BY p.product_name\n) AS q;",
        "explanation": "Produces the same rows with one extra wrapper pass over the result."
      }
    ]
  },
  "sql-retail-09": {
    "summary": "Returns 10 row(s) on the real retail_practice_pack dataset.",
    "alternatives": [
      {
        "label": "Single-pass window query",
        "efficiency": "More efficient",
        "code": "WITH t AS (SELECT o.customer_id, SUM(i.qty*i.sale_price) AS revenue FROM order_items i JOIN orders o ON o.order_id=i.order_id JOIN products p ON p.product_id=i.product_id WHERE o.status='completed' GROUP BY o.customer_id), r AS (SELECT customer_id, revenue, DENSE_RANK() OVER (ORDER BY revenue DESC) AS rnk FROM t) SELECT * FROM r WHERE rnk<=10 ORDER BY rnk, customer_id;",
        "explanation": "Computes rankings or running values in one pass without self-joining the table."
      },
      {
        "label": "Materialized CTE + outer select",
        "efficiency": "Less efficient (estimate)",
        "code": "WITH windowed AS (\n  WITH t AS (SELECT o.customer_id, SUM(i.qty*i.sale_price) AS revenue FROM order_items i JOIN orders o ON o.order_id=i.order_id JOIN products p ON p.product_id=i.product_id WHERE o.status='completed' GROUP BY o.customer_id), r AS (SELECT customer_id, revenue, DENSE_RANK() OVER (ORDER BY revenue DESC) AS rnk FROM t) SELECT * FROM r WHERE rnk<=10 ORDER BY rnk, customer_id\n)\nSELECT * FROM windowed;",
        "explanation": "Reads cleanly for debugging, but adds an extra projection pass over the window output."
      }
    ]
  },
  "sql-retail-10": {
    "summary": "Returns 4 row(s) on the real retail_practice_pack dataset.",
    "alternatives": [
      {
        "label": "Single-pass window query",
        "efficiency": "More efficient",
        "code": "WITH t AS (SELECT o.customer_id, SUM(i.qty*i.sale_price) AS revenue FROM order_items i JOIN orders o ON o.order_id=i.order_id JOIN products p ON p.product_id=i.product_id WHERE o.status='completed' GROUP BY o.customer_id), g AS (SELECT revenue, NTILE(4) OVER (ORDER BY revenue DESC, customer_id) AS grp FROM t) SELECT grp, COUNT(*) AS customers, SUM(revenue) AS revenue FROM g GROUP BY grp ORDER BY grp;",
        "explanation": "Computes rankings or running values in one pass without self-joining the table."
      },
      {
        "label": "Materialized CTE + outer select",
        "efficiency": "Less efficient (estimate)",
        "code": "WITH windowed AS (\n  WITH t AS (SELECT o.customer_id, SUM(i.qty*i.sale_price) AS revenue FROM order_items i JOIN orders o ON o.order_id=i.order_id JOIN products p ON p.product_id=i.product_id WHERE o.status='completed' GROUP BY o.customer_id), g AS (SELECT revenue, NTILE(4) OVER (ORDER BY revenue DESC, customer_id) AS grp FROM t) SELECT grp, COUNT(*) AS customers, SUM(revenue) AS revenue FROM g GROUP BY grp ORDER BY grp\n)\nSELECT * FROM windowed;",
        "explanation": "Reads cleanly for debugging, but adds an extra projection pass over the window output."
      }
    ]
  },
  "sql-bonus-01": {
    "summary": "Returns 2 row(s) on the real retail_practice_pack dataset.",
    "alternatives": [
      {
        "label": "Direct GROUP BY aggregation",
        "efficiency": "More efficient",
        "code": "SELECT channel, COUNT(*) AS cancelled_orders FROM orders WHERE status = 'cancelled' GROUP BY channel ORDER BY channel;",
        "explanation": "Aggregates rows directly in one hash/sort pass with minimal intermediate memory."
      },
      {
        "label": "CTE-staged aggregation",
        "efficiency": "Medium efficient",
        "code": "WITH grouped_data AS (\n  SELECT channel, COUNT(*) AS cancelled_orders FROM orders WHERE status = 'cancelled' GROUP BY channel ORDER BY channel\n)\nSELECT * FROM grouped_data;",
        "explanation": "Easier to extend with follow-up filters, though it introduces an extra CTE layer."
      }
    ]
  },
  "sql-bonus-02": {
    "summary": "Returns 3 row(s) on the real retail_practice_pack dataset.",
    "alternatives": [
      {
        "label": "Direct GROUP BY aggregation",
        "efficiency": "More efficient",
        "code": "SELECT p.product_name, SUM(i.qty) AS total_qty FROM order_items i JOIN orders o ON o.order_id = i.order_id JOIN products p ON p.product_id = i.product_id WHERE o.status = 'completed' GROUP BY p.product_name ORDER BY total_qty DESC, p.product_name LIMIT 3;",
        "explanation": "Aggregates rows directly in one hash/sort pass with minimal intermediate memory."
      },
      {
        "label": "CTE-staged aggregation",
        "efficiency": "Medium efficient",
        "code": "WITH grouped_data AS (\n  SELECT p.product_name, SUM(i.qty) AS total_qty FROM order_items i JOIN orders o ON o.order_id = i.order_id JOIN products p ON p.product_id = i.product_id WHERE o.status = 'completed' GROUP BY p.product_name ORDER BY total_qty DESC, p.product_name LIMIT 3\n)\nSELECT * FROM grouped_data;",
        "explanation": "Easier to extend with follow-up filters, though it introduces an extra CTE layer."
      }
    ]
  },
  "sql-bonus-03": {
    "summary": "Returns 1 row(s) on the real retail_practice_pack dataset.",
    "alternatives": [
      {
        "label": "Anti-join using NOT EXISTS",
        "efficiency": "More efficient",
        "code": "SELECT COUNT(*) AS count_customers FROM customers c WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.customer_id AND o.status = 'completed');",
        "explanation": "Stops scanning the inner table on the first match and handles NULLs safely."
      },
      {
        "label": "CTE-wrapped anti-join",
        "efficiency": "Medium efficient",
        "code": "WITH result AS (\n  SELECT COUNT(*) AS count_customers FROM customers c WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.customer_id AND o.status = 'completed')\n)\nSELECT * FROM result;",
        "explanation": "Adds a CTE wrapper for readability; may materialize an extra step on older planners."
      }
    ]
  },
  "sql-bonus-04": {
    "summary": "Returns 11 row(s) on the real retail_practice_pack dataset.",
    "alternatives": [
      {
        "label": "Direct GROUP BY aggregation",
        "efficiency": "More efficient",
        "code": "SELECT TO_CHAR(o.order_date, 'YYYY-MM') AS month, SUM(i.qty * i.sale_price) AS revenue FROM order_items i JOIN orders o ON o.order_id = i.order_id WHERE o.status = 'completed' GROUP BY 1 ORDER BY 1;",
        "explanation": "Aggregates rows directly in one hash/sort pass with minimal intermediate memory."
      },
      {
        "label": "CTE-staged aggregation",
        "efficiency": "Medium efficient",
        "code": "WITH grouped_data AS (\n  SELECT TO_CHAR(o.order_date, 'YYYY-MM') AS month, SUM(i.qty * i.sale_price) AS revenue FROM order_items i JOIN orders o ON o.order_id = i.order_id WHERE o.status = 'completed' GROUP BY 1 ORDER BY 1\n)\nSELECT * FROM grouped_data;",
        "explanation": "Easier to extend with follow-up filters, though it introduces an extra CTE layer."
      }
    ]
  },
  "sql-bonus-05": {
    "summary": "Returns 3 row(s) on the real retail_practice_pack dataset.",
    "alternatives": [
      {
        "label": "Direct GROUP BY aggregation",
        "efficiency": "More efficient",
        "code": "SELECT reason, COUNT(*) AS return_count FROM returns GROUP BY reason ORDER BY return_count DESC, reason;",
        "explanation": "Aggregates rows directly in one hash/sort pass with minimal intermediate memory."
      },
      {
        "label": "CTE-staged aggregation",
        "efficiency": "Medium efficient",
        "code": "WITH grouped_data AS (\n  SELECT reason, COUNT(*) AS return_count FROM returns GROUP BY reason ORDER BY return_count DESC, reason\n)\nSELECT * FROM grouped_data;",
        "explanation": "Easier to extend with follow-up filters, though it introduces an extra CTE layer."
      }
    ]
  },
  "sql-bonus-06": {
    "summary": "Returns 2 row(s) on the real retail_practice_pack dataset.",
    "alternatives": [
      {
        "label": "Direct GROUP BY aggregation",
        "efficiency": "More efficient",
        "code": "SELECT channel, ROUND(100.0 * COUNT(*) FILTER (WHERE status = 'cancelled') / COUNT(*), 2) AS cancel_pct FROM orders GROUP BY channel ORDER BY channel;",
        "explanation": "Aggregates rows directly in one hash/sort pass with minimal intermediate memory."
      },
      {
        "label": "CTE-staged aggregation",
        "efficiency": "Medium efficient",
        "code": "WITH grouped_data AS (\n  SELECT channel, ROUND(100.0 * COUNT(*) FILTER (WHERE status = 'cancelled') / COUNT(*), 2) AS cancel_pct FROM orders GROUP BY channel ORDER BY channel\n)\nSELECT * FROM grouped_data;",
        "explanation": "Easier to extend with follow-up filters, though it introduces an extra CTE layer."
      }
    ]
  },
  "sql-bonus-07": {
    "summary": "Returns 5 row(s) on the real retail_practice_pack dataset.",
    "alternatives": [
      {
        "label": "Direct GROUP BY aggregation",
        "efficiency": "More efficient",
        "code": "SELECT c.city, SUM(i.qty * i.sale_price) AS revenue FROM order_items i JOIN orders o ON o.order_id = i.order_id JOIN customers c ON c.customer_id = o.customer_id WHERE o.status = 'completed' GROUP BY c.city ORDER BY revenue DESC;",
        "explanation": "Aggregates rows directly in one hash/sort pass with minimal intermediate memory."
      },
      {
        "label": "CTE-staged aggregation",
        "efficiency": "Medium efficient",
        "code": "WITH grouped_data AS (\n  SELECT c.city, SUM(i.qty * i.sale_price) AS revenue FROM order_items i JOIN orders o ON o.order_id = i.order_id JOIN customers c ON c.customer_id = o.customer_id WHERE o.status = 'completed' GROUP BY c.city ORDER BY revenue DESC\n)\nSELECT * FROM grouped_data;",
        "explanation": "Easier to extend with follow-up filters, though it introduces an extra CTE layer."
      }
    ]
  },
  "sql-bonus-08": {
    "summary": "Returns 2 row(s) on the real retail_practice_pack dataset.",
    "alternatives": [
      {
        "label": "Structured CTE query",
        "efficiency": "More efficient",
        "code": "WITH c AS (SELECT customer_id, COUNT(*) AS cnt FROM orders WHERE status = 'completed' GROUP BY customer_id) SELECT CASE WHEN cnt >= 2 THEN 'repeat' ELSE 'one_time' END AS buyer_type, COUNT(*) AS customers FROM c GROUP BY 1 ORDER BY 1;",
        "explanation": "Breaks logic into clear steps and lets PostgreSQL reuse or inline the query plan cleanly."
      },
      {
        "label": "Inline derived-table form",
        "efficiency": "Medium efficient",
        "code": "SELECT *\nFROM (\n  WITH c AS (SELECT customer_id, COUNT(*) AS cnt FROM orders WHERE status = 'completed' GROUP BY customer_id) SELECT CASE WHEN cnt >= 2 THEN 'repeat' ELSE 'one_time' END AS buyer_type, COUNT(*) AS customers FROM c GROUP BY 1 ORDER BY 1\n) AS t;",
        "explanation": "Produces the same result via a derived subquery, with an extra wrapper scan layer."
      }
    ]
  },
  "sql-bonus-09": {
    "summary": "Returns 3 row(s) on the real retail_practice_pack dataset.",
    "alternatives": [
      {
        "label": "Single-pass window query",
        "efficiency": "More efficient",
        "code": "WITH t AS (SELECT p.category, p.product_name, SUM(i.qty * i.sale_price) AS revenue FROM order_items i JOIN orders o ON o.order_id = i.order_id JOIN products p ON p.product_id = i.product_id WHERE o.status = 'completed' GROUP BY p.category, p.product_name), r AS (SELECT *, DENSE_RANK() OVER (PARTITION BY category ORDER BY revenue DESC) AS rnk FROM t) SELECT category, product_name, revenue FROM r WHERE rnk = 1 ORDER BY category;",
        "explanation": "Computes rankings or running values in one pass without self-joining the table."
      },
      {
        "label": "Materialized CTE + outer select",
        "efficiency": "Less efficient (estimate)",
        "code": "WITH windowed AS (\n  WITH t AS (SELECT p.category, p.product_name, SUM(i.qty * i.sale_price) AS revenue FROM order_items i JOIN orders o ON o.order_id = i.order_id JOIN products p ON p.product_id = i.product_id WHERE o.status = 'completed' GROUP BY p.category, p.product_name), r AS (SELECT *, DENSE_RANK() OVER (PARTITION BY category ORDER BY revenue DESC) AS rnk FROM t) SELECT category, product_name, revenue FROM r WHERE rnk = 1 ORDER BY category\n)\nSELECT * FROM windowed;",
        "explanation": "Reads cleanly for debugging, but adds an extra projection pass over the window output."
      }
    ]
  },
  "sql-bonus-10": {
    "summary": "Returns 3 row(s) on the real retail_practice_pack dataset.",
    "alternatives": [
      {
        "label": "Direct GROUP BY aggregation",
        "efficiency": "More efficient",
        "code": "SELECT p.product_name, p.category, SUM(i.qty * (i.sale_price - p.unit_cost)) AS total_profit FROM order_items i JOIN orders o ON o.order_id = i.order_id JOIN products p ON p.product_id = i.product_id WHERE o.status = 'completed' AND i.discount_pct = 30 GROUP BY p.product_name, p.category HAVING SUM(i.qty * (i.sale_price - p.unit_cost)) < 0 ORDER BY total_profit;",
        "explanation": "Aggregates rows directly in one hash/sort pass with minimal intermediate memory."
      },
      {
        "label": "CTE-staged aggregation",
        "efficiency": "Medium efficient",
        "code": "WITH grouped_data AS (\n  SELECT p.product_name, p.category, SUM(i.qty * (i.sale_price - p.unit_cost)) AS total_profit FROM order_items i JOIN orders o ON o.order_id = i.order_id JOIN products p ON p.product_id = i.product_id WHERE o.status = 'completed' AND i.discount_pct = 30 GROUP BY p.product_name, p.category HAVING SUM(i.qty * (i.sale_price - p.unit_cost)) < 0 ORDER BY total_profit\n)\nSELECT * FROM grouped_data;",
        "explanation": "Easier to extend with follow-up filters, though it introduces an extra CTE layer."
      }
    ]
  }
};
