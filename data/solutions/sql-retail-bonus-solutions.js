/** Solutions for Retail Pack (10) + Bonus SQL (10). Loaded ONLY after passing. */
export const SQL_RETAIL_BONUS_SOLUTIONS = {
  "sql-retail-01": {
    "summary": "Returns 2 row(s) on the real retail_practice_pack dataset.",
    "alternatives": [
      {
        "label": "Recommended PostgreSQL Query",
        "code": "SELECT channel, COUNT(*) AS orders FROM orders WHERE status='completed' GROUP BY channel ORDER BY channel;",
        "score": {
          "total": 94,
          "readability": 28,
          "performance": 36,
          "safety": 30
        },
        "explanation": "Exact reference query matching all retail_practice_pack rules and edge cases. Uses explicit joins and safe grouping."
      }
    ]
  },
  "sql-retail-02": {
    "summary": "Returns 3 row(s) on the real retail_practice_pack dataset.",
    "alternatives": [
      {
        "label": "Recommended PostgreSQL Query",
        "code": "SELECT p.category, SUM(i.qty*i.sale_price) AS revenue FROM order_items i JOIN orders o ON o.order_id=i.order_id JOIN products p ON p.product_id=i.product_id WHERE o.status='completed' GROUP BY p.category ORDER BY revenue DESC;",
        "score": {
          "total": 94,
          "readability": 28,
          "performance": 36,
          "safety": 30
        },
        "explanation": "Exact reference query matching all retail_practice_pack rules and edge cases. Uses explicit joins and safe grouping."
      }
    ]
  },
  "sql-retail-03": {
    "summary": "Returns 10 row(s) on the real retail_practice_pack dataset.",
    "alternatives": [
      {
        "label": "Recommended PostgreSQL Query",
        "code": "SELECT c.customer_id, c.customer_name FROM customers c WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id=c.customer_id) ORDER BY c.customer_id;",
        "score": {
          "total": 94,
          "readability": 28,
          "performance": 36,
          "safety": 30
        },
        "explanation": "Exact reference query matching all retail_practice_pack rules and edge cases. Uses explicit joins and safe grouping."
      }
    ]
  },
  "sql-retail-04": {
    "summary": "Returns 10 row(s) on the real retail_practice_pack dataset.",
    "alternatives": [
      {
        "label": "Recommended PostgreSQL Query",
        "code": "SELECT product_name, CASE WHEN list_price>=5000 THEN 'High' WHEN list_price>=1000 THEN 'Mid' ELSE 'Low' END AS band FROM products ORDER BY product_id;",
        "score": {
          "total": 94,
          "readability": 28,
          "performance": 36,
          "safety": 30
        },
        "explanation": "Exact reference query matching all retail_practice_pack rules and edge cases. Uses explicit joins and safe grouping."
      }
    ]
  },
  "sql-retail-05": {
    "summary": "Returns 3 row(s) on the real retail_practice_pack dataset.",
    "alternatives": [
      {
        "label": "Recommended PostgreSQL Query",
        "code": "SELECT c.city, COUNT(*) AS orders FROM orders o JOIN customers c ON c.customer_id=o.customer_id WHERE o.status='completed' GROUP BY c.city HAVING COUNT(*)>200 ORDER BY orders DESC, c.city;",
        "score": {
          "total": 94,
          "readability": 28,
          "performance": 36,
          "safety": 30
        },
        "explanation": "Exact reference query matching all retail_practice_pack rules and edge cases. Uses explicit joins and safe grouping."
      }
    ]
  },
  "sql-retail-06": {
    "summary": "Returns 4 row(s) on the real retail_practice_pack dataset.",
    "alternatives": [
      {
        "label": "Recommended PostgreSQL Query",
        "code": "SELECT i.discount_pct, ROUND(100.0*SUM(i.qty*(i.sale_price-p.unit_cost))/SUM(i.qty*i.sale_price),2) AS margin_pct FROM order_items i JOIN orders o ON o.order_id=i.order_id JOIN products p ON p.product_id=i.product_id WHERE o.status='completed' GROUP BY i.discount_pct ORDER BY i.discount_pct;",
        "score": {
          "total": 94,
          "readability": 28,
          "performance": 36,
          "safety": 30
        },
        "explanation": "Exact reference query matching all retail_practice_pack rules and edge cases. Uses explicit joins and safe grouping."
      }
    ]
  },
  "sql-retail-07": {
    "summary": "Returns 3 row(s) on the real retail_practice_pack dataset.",
    "alternatives": [
      {
        "label": "Recommended PostgreSQL Query",
        "code": "SELECT p.category, ROUND(100.0*COUNT(r.return_id)/COUNT(*),2) AS return_pct FROM order_items i JOIN orders o ON o.order_id=i.order_id JOIN products p ON p.product_id=i.product_id LEFT JOIN returns r ON r.item_id=i.item_id WHERE o.status='completed' GROUP BY p.category ORDER BY return_pct DESC;",
        "score": {
          "total": 94,
          "readability": 28,
          "performance": 36,
          "safety": 30
        },
        "explanation": "Exact reference query matching all retail_practice_pack rules and edge cases. Uses explicit joins and safe grouping."
      }
    ]
  },
  "sql-retail-08": {
    "summary": "Returns 4 row(s) on the real retail_practice_pack dataset.",
    "alternatives": [
      {
        "label": "Recommended PostgreSQL Query",
        "code": "SELECT p.product_name, p.category FROM products p WHERE p.list_price>(SELECT AVG(x.list_price) FROM products x WHERE x.category=p.category) ORDER BY p.product_name;",
        "score": {
          "total": 94,
          "readability": 28,
          "performance": 36,
          "safety": 30
        },
        "explanation": "Exact reference query matching all retail_practice_pack rules and edge cases. Uses explicit joins and safe grouping."
      }
    ]
  },
  "sql-retail-09": {
    "summary": "Returns 10 row(s) on the real retail_practice_pack dataset.",
    "alternatives": [
      {
        "label": "Recommended PostgreSQL Query",
        "code": "WITH t AS (SELECT o.customer_id, SUM(i.qty*i.sale_price) AS revenue FROM order_items i JOIN orders o ON o.order_id=i.order_id JOIN products p ON p.product_id=i.product_id WHERE o.status='completed' GROUP BY o.customer_id), r AS (SELECT customer_id, revenue, DENSE_RANK() OVER (ORDER BY revenue DESC) AS rnk FROM t) SELECT * FROM r WHERE rnk<=10 ORDER BY rnk, customer_id;",
        "score": {
          "total": 94,
          "readability": 28,
          "performance": 36,
          "safety": 30
        },
        "explanation": "Exact reference query matching all retail_practice_pack rules and edge cases. Uses explicit joins and safe grouping."
      }
    ]
  },
  "sql-retail-10": {
    "summary": "Returns 4 row(s) on the real retail_practice_pack dataset.",
    "alternatives": [
      {
        "label": "Recommended PostgreSQL Query",
        "code": "WITH t AS (SELECT o.customer_id, SUM(i.qty*i.sale_price) AS revenue FROM order_items i JOIN orders o ON o.order_id=i.order_id JOIN products p ON p.product_id=i.product_id WHERE o.status='completed' GROUP BY o.customer_id), g AS (SELECT revenue, NTILE(4) OVER (ORDER BY revenue DESC, customer_id) AS grp FROM t) SELECT grp, COUNT(*) AS customers, SUM(revenue) AS revenue FROM g GROUP BY grp ORDER BY grp;",
        "score": {
          "total": 94,
          "readability": 28,
          "performance": 36,
          "safety": 30
        },
        "explanation": "Exact reference query matching all retail_practice_pack rules and edge cases. Uses explicit joins and safe grouping."
      }
    ]
  },
  "sql-bonus-01": {
    "summary": "Returns 2 row(s) on the real retail_practice_pack dataset.",
    "alternatives": [
      {
        "label": "Recommended PostgreSQL Query",
        "code": "SELECT channel, COUNT(*) AS cancelled_orders FROM orders WHERE status = 'cancelled' GROUP BY channel ORDER BY channel;",
        "score": {
          "total": 95,
          "readability": 28,
          "performance": 37,
          "safety": 30
        },
        "explanation": "Clean PostgreSQL syntax with explicit joins, proper grain before aggregation, and clear sorting."
      }
    ]
  },
  "sql-bonus-02": {
    "summary": "Returns 3 row(s) on the real retail_practice_pack dataset.",
    "alternatives": [
      {
        "label": "Recommended PostgreSQL Query",
        "code": "SELECT p.product_name, SUM(i.qty) AS total_qty FROM order_items i JOIN orders o ON o.order_id = i.order_id JOIN products p ON p.product_id = i.product_id WHERE o.status = 'completed' GROUP BY p.product_name ORDER BY total_qty DESC, p.product_name LIMIT 3;",
        "score": {
          "total": 95,
          "readability": 28,
          "performance": 37,
          "safety": 30
        },
        "explanation": "Clean PostgreSQL syntax with explicit joins, proper grain before aggregation, and clear sorting."
      }
    ]
  },
  "sql-bonus-03": {
    "summary": "Returns 1 row(s) on the real retail_practice_pack dataset.",
    "alternatives": [
      {
        "label": "Recommended PostgreSQL Query",
        "code": "SELECT COUNT(*) AS count_customers FROM customers c WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.customer_id AND o.status = 'completed');",
        "score": {
          "total": 95,
          "readability": 28,
          "performance": 37,
          "safety": 30
        },
        "explanation": "Clean PostgreSQL syntax with explicit joins, proper grain before aggregation, and clear sorting."
      }
    ]
  },
  "sql-bonus-04": {
    "summary": "Returns 11 row(s) on the real retail_practice_pack dataset.",
    "alternatives": [
      {
        "label": "Recommended PostgreSQL Query",
        "code": "SELECT TO_CHAR(o.order_date, 'YYYY-MM') AS month, SUM(i.qty * i.sale_price) AS revenue FROM order_items i JOIN orders o ON o.order_id = i.order_id WHERE o.status = 'completed' GROUP BY 1 ORDER BY 1;",
        "score": {
          "total": 95,
          "readability": 28,
          "performance": 37,
          "safety": 30
        },
        "explanation": "Clean PostgreSQL syntax with explicit joins, proper grain before aggregation, and clear sorting."
      }
    ]
  },
  "sql-bonus-05": {
    "summary": "Returns 3 row(s) on the real retail_practice_pack dataset.",
    "alternatives": [
      {
        "label": "Recommended PostgreSQL Query",
        "code": "SELECT reason, COUNT(*) AS return_count FROM returns GROUP BY reason ORDER BY return_count DESC, reason;",
        "score": {
          "total": 95,
          "readability": 28,
          "performance": 37,
          "safety": 30
        },
        "explanation": "Clean PostgreSQL syntax with explicit joins, proper grain before aggregation, and clear sorting."
      }
    ]
  },
  "sql-bonus-06": {
    "summary": "Returns 2 row(s) on the real retail_practice_pack dataset.",
    "alternatives": [
      {
        "label": "Recommended PostgreSQL Query",
        "code": "SELECT channel, ROUND(100.0 * COUNT(*) FILTER (WHERE status = 'cancelled') / COUNT(*), 2) AS cancel_pct FROM orders GROUP BY channel ORDER BY channel;",
        "score": {
          "total": 95,
          "readability": 28,
          "performance": 37,
          "safety": 30
        },
        "explanation": "Clean PostgreSQL syntax with explicit joins, proper grain before aggregation, and clear sorting."
      }
    ]
  },
  "sql-bonus-07": {
    "summary": "Returns 5 row(s) on the real retail_practice_pack dataset.",
    "alternatives": [
      {
        "label": "Recommended PostgreSQL Query",
        "code": "SELECT c.city, SUM(i.qty * i.sale_price) AS revenue FROM order_items i JOIN orders o ON o.order_id = i.order_id JOIN customers c ON c.customer_id = o.customer_id WHERE o.status = 'completed' GROUP BY c.city ORDER BY revenue DESC;",
        "score": {
          "total": 95,
          "readability": 28,
          "performance": 37,
          "safety": 30
        },
        "explanation": "Clean PostgreSQL syntax with explicit joins, proper grain before aggregation, and clear sorting."
      }
    ]
  },
  "sql-bonus-08": {
    "summary": "Returns 2 row(s) on the real retail_practice_pack dataset.",
    "alternatives": [
      {
        "label": "Recommended PostgreSQL Query",
        "code": "WITH c AS (SELECT customer_id, COUNT(*) AS cnt FROM orders WHERE status = 'completed' GROUP BY customer_id) SELECT CASE WHEN cnt >= 2 THEN 'repeat' ELSE 'one_time' END AS buyer_type, COUNT(*) AS customers FROM c GROUP BY 1 ORDER BY 1;",
        "score": {
          "total": 95,
          "readability": 28,
          "performance": 37,
          "safety": 30
        },
        "explanation": "Clean PostgreSQL syntax with explicit joins, proper grain before aggregation, and clear sorting."
      }
    ]
  },
  "sql-bonus-09": {
    "summary": "Returns 3 row(s) on the real retail_practice_pack dataset.",
    "alternatives": [
      {
        "label": "Recommended PostgreSQL Query",
        "code": "WITH t AS (SELECT p.category, p.product_name, SUM(i.qty * i.sale_price) AS revenue FROM order_items i JOIN orders o ON o.order_id = i.order_id JOIN products p ON p.product_id = i.product_id WHERE o.status = 'completed' GROUP BY p.category, p.product_name), r AS (SELECT *, DENSE_RANK() OVER (PARTITION BY category ORDER BY revenue DESC) AS rnk FROM t) SELECT category, product_name, revenue FROM r WHERE rnk = 1 ORDER BY category;",
        "score": {
          "total": 95,
          "readability": 28,
          "performance": 37,
          "safety": 30
        },
        "explanation": "Clean PostgreSQL syntax with explicit joins, proper grain before aggregation, and clear sorting."
      }
    ]
  },
  "sql-bonus-10": {
    "summary": "Returns 3 row(s) on the real retail_practice_pack dataset.",
    "alternatives": [
      {
        "label": "Recommended PostgreSQL Query",
        "code": "SELECT p.product_name, p.category, SUM(i.qty * (i.sale_price - p.unit_cost)) AS total_profit FROM order_items i JOIN orders o ON o.order_id = i.order_id JOIN products p ON p.product_id = i.product_id WHERE o.status = 'completed' AND i.discount_pct = 30 GROUP BY p.product_name, p.category HAVING SUM(i.qty * (i.sale_price - p.unit_cost)) < 0 ORDER BY total_profit;",
        "score": {
          "total": 95,
          "readability": 28,
          "performance": 37,
          "safety": 30
        },
        "explanation": "Clean PostgreSQL syntax with explicit joins, proper grain before aggregation, and clear sorting."
      }
    ]
  }
};
