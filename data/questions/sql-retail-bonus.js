/** Retail Practice Pack (10) + New Bonus SQL (10). Verified on real CSVs. NO solutions here. */
export const SQL_RETAIL_BONUS_QUESTIONS = [
  {
    "id": "sql-retail-01",
    "topicId": "sql-retail",
    "sourceLabel": "Retail Pack \u00b7 R1",
    "title": "Count completed orders for each channel",
    "difficulty": "Easy",
    "checkOrder": false,
    "usesRetailDb": true,
    "prompt": "Count completed orders for each channel.",
    "notes": [
      "Runs against the full retail_practice_pack PostgreSQL database (1,200 orders, 1,943 items).",
      "Row values are checked against PostgreSQL output."
    ],
    "tables": [
      {
        "name": "customers (200 rows, first 5)",
        "columns": [
          "customer_id",
          "customer_name",
          "city"
        ],
        "rows": [
          [
            1,
            "Customer 1",
            "Bengaluru"
          ],
          [
            2,
            "Customer 2",
            "Delhi"
          ],
          [
            3,
            "Customer 3",
            "Pune"
          ],
          [
            4,
            "Customer 4",
            "Mumbai"
          ],
          [
            5,
            "Customer 5",
            "Mumbai"
          ]
        ]
      },
      {
        "name": "products (all 10 rows)",
        "columns": [
          "product_id",
          "product_name",
          "category",
          "list_price",
          "unit_cost"
        ],
        "rows": [
          [
            1,
            "Phone",
            "Electronics",
            15000,
            12500
          ],
          [
            2,
            "Laptop",
            "Electronics",
            45000,
            40000
          ],
          [
            3,
            "Earbuds",
            "Electronics",
            2000,
            1200
          ],
          [
            4,
            "T-Shirt",
            "Fashion",
            600,
            300
          ],
          [
            5,
            "Jeans",
            "Fashion",
            1500,
            800
          ],
          [
            6,
            "Shoes",
            "Fashion",
            2500,
            1500
          ],
          [
            7,
            "Mixer",
            "Home",
            3500,
            2600
          ],
          [
            8,
            "Bedsheet",
            "Home",
            900,
            500
          ],
          [
            9,
            "Cookware",
            "Home",
            1800,
            1200
          ],
          [
            10,
            "Water Bottle",
            "Home",
            400,
            200
          ]
        ]
      },
      {
        "name": "orders (1,200 rows, first 5)",
        "columns": [
          "order_id",
          "customer_id",
          "order_date",
          "channel",
          "status"
        ],
        "rows": [
          [
            1,
            30,
            "2026-03-04",
            "app",
            "completed"
          ],
          [
            2,
            133,
            "2026-03-24",
            "app",
            "completed"
          ],
          [
            3,
            92,
            "2026-03-27",
            "app",
            "completed"
          ],
          [
            4,
            8,
            "2026-01-15",
            "app",
            "completed"
          ],
          [
            5,
            94,
            "2026-06-28",
            "app",
            "completed"
          ]
        ]
      },
      {
        "name": "order_items (1,943 rows, first 5)",
        "columns": [
          "item_id",
          "order_id",
          "product_id",
          "qty",
          "sale_price",
          "discount_pct"
        ],
        "rows": [
          [
            1,
            1,
            8,
            2,
            810.0,
            10
          ],
          [
            2,
            1,
            2,
            3,
            45000.0,
            0
          ],
          [
            3,
            2,
            6,
            3,
            2500.0,
            0
          ],
          [
            4,
            2,
            1,
            2,
            12000.0,
            20
          ],
          [
            5,
            2,
            2,
            3,
            45000.0,
            0
          ]
        ]
      }
    ],
    "expectedResult": {
      "fields": [
        "channel",
        "orders"
      ],
      "rows": [
        [
          "app",
          751
        ],
        [
          "web",
          364
        ]
      ]
    },
    "starterSql": "SELECT \nFROM orders\nLIMIT 10;",
    "hints": [
      "Idea: Filter, then GROUP BY.",
      "Check: Verify column names in the preview tables (customers, products, orders, order_items, returns)."
    ],
    "workedExample": {
      "title": "Quick Schema Tip",
      "steps": [
        "Revenue per item line = i.qty * i.sale_price.",
        "Profit per item line = i.qty * (i.sale_price - p.unit_cost).",
        "Always filter WHERE o.status = 'completed' when asked for completed orders."
      ]
    }
  },
  {
    "id": "sql-retail-02",
    "topicId": "sql-retail",
    "sourceLabel": "Retail Pack \u00b7 R2",
    "title": "Revenue of completed orders for each category, highest first",
    "difficulty": "Easy",
    "checkOrder": true,
    "usesRetailDb": true,
    "prompt": "Revenue of completed orders for each category, highest first.",
    "notes": [
      "Runs against the full retail_practice_pack PostgreSQL database (1,200 orders, 1,943 items).",
      "Row order IS checked when the question asks for sorting."
    ],
    "tables": [
      {
        "name": "customers (200 rows, first 5)",
        "columns": [
          "customer_id",
          "customer_name",
          "city"
        ],
        "rows": [
          [
            1,
            "Customer 1",
            "Bengaluru"
          ],
          [
            2,
            "Customer 2",
            "Delhi"
          ],
          [
            3,
            "Customer 3",
            "Pune"
          ],
          [
            4,
            "Customer 4",
            "Mumbai"
          ],
          [
            5,
            "Customer 5",
            "Mumbai"
          ]
        ]
      },
      {
        "name": "products (all 10 rows)",
        "columns": [
          "product_id",
          "product_name",
          "category",
          "list_price",
          "unit_cost"
        ],
        "rows": [
          [
            1,
            "Phone",
            "Electronics",
            15000,
            12500
          ],
          [
            2,
            "Laptop",
            "Electronics",
            45000,
            40000
          ],
          [
            3,
            "Earbuds",
            "Electronics",
            2000,
            1200
          ],
          [
            4,
            "T-Shirt",
            "Fashion",
            600,
            300
          ],
          [
            5,
            "Jeans",
            "Fashion",
            1500,
            800
          ],
          [
            6,
            "Shoes",
            "Fashion",
            2500,
            1500
          ],
          [
            7,
            "Mixer",
            "Home",
            3500,
            2600
          ],
          [
            8,
            "Bedsheet",
            "Home",
            900,
            500
          ],
          [
            9,
            "Cookware",
            "Home",
            1800,
            1200
          ],
          [
            10,
            "Water Bottle",
            "Home",
            400,
            200
          ]
        ]
      },
      {
        "name": "orders (1,200 rows, first 5)",
        "columns": [
          "order_id",
          "customer_id",
          "order_date",
          "channel",
          "status"
        ],
        "rows": [
          [
            1,
            30,
            "2026-03-04",
            "app",
            "completed"
          ],
          [
            2,
            133,
            "2026-03-24",
            "app",
            "completed"
          ],
          [
            3,
            92,
            "2026-03-27",
            "app",
            "completed"
          ],
          [
            4,
            8,
            "2026-01-15",
            "app",
            "completed"
          ],
          [
            5,
            94,
            "2026-06-28",
            "app",
            "completed"
          ]
        ]
      },
      {
        "name": "order_items (1,943 rows, first 5)",
        "columns": [
          "item_id",
          "order_id",
          "product_id",
          "qty",
          "sale_price",
          "discount_pct"
        ],
        "rows": [
          [
            1,
            1,
            8,
            2,
            810.0,
            10
          ],
          [
            2,
            1,
            2,
            3,
            45000.0,
            0
          ],
          [
            3,
            2,
            6,
            3,
            2500.0,
            0
          ],
          [
            4,
            2,
            1,
            2,
            12000.0,
            20
          ],
          [
            5,
            2,
            2,
            3,
            45000.0,
            0
          ]
        ]
      }
    ],
    "expectedResult": {
      "fields": [
        "category",
        "revenue"
      ],
      "rows": [
        [
          "Electronics",
          19158500.0
        ],
        [
          "Home",
          2356810.0
        ],
        [
          "Fashion",
          1556660.0
        ]
      ]
    },
    "starterSql": "SELECT \nFROM orders\nLIMIT 10;",
    "hints": [
      "Idea: Join items, orders and products.",
      "Check: Verify column names in the preview tables (customers, products, orders, order_items, returns)."
    ],
    "workedExample": {
      "title": "Quick Schema Tip",
      "steps": [
        "Revenue per item line = i.qty * i.sale_price.",
        "Profit per item line = i.qty * (i.sale_price - p.unit_cost).",
        "Always filter WHERE o.status = 'completed' when asked for completed orders."
      ]
    }
  },
  {
    "id": "sql-retail-03",
    "topicId": "sql-retail",
    "sourceLabel": "Retail Pack \u00b7 R3",
    "title": "List customers who never ordered",
    "difficulty": "Easy",
    "checkOrder": true,
    "usesRetailDb": true,
    "prompt": "List customers who never ordered.",
    "notes": [
      "Runs against the full retail_practice_pack PostgreSQL database (1,200 orders, 1,943 items).",
      "Row values are checked against PostgreSQL output."
    ],
    "tables": [
      {
        "name": "customers (200 rows, first 5)",
        "columns": [
          "customer_id",
          "customer_name",
          "city"
        ],
        "rows": [
          [
            1,
            "Customer 1",
            "Bengaluru"
          ],
          [
            2,
            "Customer 2",
            "Delhi"
          ],
          [
            3,
            "Customer 3",
            "Pune"
          ],
          [
            4,
            "Customer 4",
            "Mumbai"
          ],
          [
            5,
            "Customer 5",
            "Mumbai"
          ]
        ]
      },
      {
        "name": "products (all 10 rows)",
        "columns": [
          "product_id",
          "product_name",
          "category",
          "list_price",
          "unit_cost"
        ],
        "rows": [
          [
            1,
            "Phone",
            "Electronics",
            15000,
            12500
          ],
          [
            2,
            "Laptop",
            "Electronics",
            45000,
            40000
          ],
          [
            3,
            "Earbuds",
            "Electronics",
            2000,
            1200
          ],
          [
            4,
            "T-Shirt",
            "Fashion",
            600,
            300
          ],
          [
            5,
            "Jeans",
            "Fashion",
            1500,
            800
          ],
          [
            6,
            "Shoes",
            "Fashion",
            2500,
            1500
          ],
          [
            7,
            "Mixer",
            "Home",
            3500,
            2600
          ],
          [
            8,
            "Bedsheet",
            "Home",
            900,
            500
          ],
          [
            9,
            "Cookware",
            "Home",
            1800,
            1200
          ],
          [
            10,
            "Water Bottle",
            "Home",
            400,
            200
          ]
        ]
      },
      {
        "name": "orders (1,200 rows, first 5)",
        "columns": [
          "order_id",
          "customer_id",
          "order_date",
          "channel",
          "status"
        ],
        "rows": [
          [
            1,
            30,
            "2026-03-04",
            "app",
            "completed"
          ],
          [
            2,
            133,
            "2026-03-24",
            "app",
            "completed"
          ],
          [
            3,
            92,
            "2026-03-27",
            "app",
            "completed"
          ],
          [
            4,
            8,
            "2026-01-15",
            "app",
            "completed"
          ],
          [
            5,
            94,
            "2026-06-28",
            "app",
            "completed"
          ]
        ]
      },
      {
        "name": "order_items (1,943 rows, first 5)",
        "columns": [
          "item_id",
          "order_id",
          "product_id",
          "qty",
          "sale_price",
          "discount_pct"
        ],
        "rows": [
          [
            1,
            1,
            8,
            2,
            810.0,
            10
          ],
          [
            2,
            1,
            2,
            3,
            45000.0,
            0
          ],
          [
            3,
            2,
            6,
            3,
            2500.0,
            0
          ],
          [
            4,
            2,
            1,
            2,
            12000.0,
            20
          ],
          [
            5,
            2,
            2,
            3,
            45000.0,
            0
          ]
        ]
      }
    ],
    "expectedResult": {
      "fields": [
        "customer_id",
        "customer_name"
      ],
      "rows": [
        [
          191,
          "Customer 191"
        ],
        [
          192,
          "Customer 192"
        ],
        [
          193,
          "Customer 193"
        ],
        [
          194,
          "Customer 194"
        ],
        [
          195,
          "Customer 195"
        ],
        [
          196,
          "Customer 196"
        ],
        [
          197,
          "Customer 197"
        ],
        [
          198,
          "Customer 198"
        ],
        [
          199,
          "Customer 199"
        ],
        [
          200,
          "Customer 200"
        ]
      ]
    },
    "starterSql": "SELECT \nFROM orders\nLIMIT 10;",
    "hints": [
      "Idea: LEFT JOIN or NOT EXISTS.",
      "Check: Verify column names in the preview tables (customers, products, orders, order_items, returns)."
    ],
    "workedExample": {
      "title": "Quick Schema Tip",
      "steps": [
        "Revenue per item line = i.qty * i.sale_price.",
        "Profit per item line = i.qty * (i.sale_price - p.unit_cost).",
        "Always filter WHERE o.status = 'completed' when asked for completed orders."
      ]
    }
  },
  {
    "id": "sql-retail-04",
    "topicId": "sql-retail",
    "sourceLabel": "Retail Pack \u00b7 R4",
    "title": "Label each product High (list price 5000 or more), Mid (1000 to ",
    "difficulty": "Easy",
    "checkOrder": false,
    "usesRetailDb": true,
    "prompt": "Label each product High (list price 5000 or more), Mid (1000 to 4999) or Low.",
    "notes": [
      "Runs against the full retail_practice_pack PostgreSQL database (1,200 orders, 1,943 items).",
      "Row values are checked against PostgreSQL output."
    ],
    "tables": [
      {
        "name": "customers (200 rows, first 5)",
        "columns": [
          "customer_id",
          "customer_name",
          "city"
        ],
        "rows": [
          [
            1,
            "Customer 1",
            "Bengaluru"
          ],
          [
            2,
            "Customer 2",
            "Delhi"
          ],
          [
            3,
            "Customer 3",
            "Pune"
          ],
          [
            4,
            "Customer 4",
            "Mumbai"
          ],
          [
            5,
            "Customer 5",
            "Mumbai"
          ]
        ]
      },
      {
        "name": "products (all 10 rows)",
        "columns": [
          "product_id",
          "product_name",
          "category",
          "list_price",
          "unit_cost"
        ],
        "rows": [
          [
            1,
            "Phone",
            "Electronics",
            15000,
            12500
          ],
          [
            2,
            "Laptop",
            "Electronics",
            45000,
            40000
          ],
          [
            3,
            "Earbuds",
            "Electronics",
            2000,
            1200
          ],
          [
            4,
            "T-Shirt",
            "Fashion",
            600,
            300
          ],
          [
            5,
            "Jeans",
            "Fashion",
            1500,
            800
          ],
          [
            6,
            "Shoes",
            "Fashion",
            2500,
            1500
          ],
          [
            7,
            "Mixer",
            "Home",
            3500,
            2600
          ],
          [
            8,
            "Bedsheet",
            "Home",
            900,
            500
          ],
          [
            9,
            "Cookware",
            "Home",
            1800,
            1200
          ],
          [
            10,
            "Water Bottle",
            "Home",
            400,
            200
          ]
        ]
      },
      {
        "name": "orders (1,200 rows, first 5)",
        "columns": [
          "order_id",
          "customer_id",
          "order_date",
          "channel",
          "status"
        ],
        "rows": [
          [
            1,
            30,
            "2026-03-04",
            "app",
            "completed"
          ],
          [
            2,
            133,
            "2026-03-24",
            "app",
            "completed"
          ],
          [
            3,
            92,
            "2026-03-27",
            "app",
            "completed"
          ],
          [
            4,
            8,
            "2026-01-15",
            "app",
            "completed"
          ],
          [
            5,
            94,
            "2026-06-28",
            "app",
            "completed"
          ]
        ]
      },
      {
        "name": "order_items (1,943 rows, first 5)",
        "columns": [
          "item_id",
          "order_id",
          "product_id",
          "qty",
          "sale_price",
          "discount_pct"
        ],
        "rows": [
          [
            1,
            1,
            8,
            2,
            810.0,
            10
          ],
          [
            2,
            1,
            2,
            3,
            45000.0,
            0
          ],
          [
            3,
            2,
            6,
            3,
            2500.0,
            0
          ],
          [
            4,
            2,
            1,
            2,
            12000.0,
            20
          ],
          [
            5,
            2,
            2,
            3,
            45000.0,
            0
          ]
        ]
      }
    ],
    "expectedResult": {
      "fields": [
        "product_name",
        "band"
      ],
      "rows": [
        [
          "Phone",
          "High"
        ],
        [
          "Laptop",
          "High"
        ],
        [
          "Earbuds",
          "Mid"
        ],
        [
          "T-Shirt",
          "Low"
        ],
        [
          "Jeans",
          "Mid"
        ],
        [
          "Shoes",
          "Mid"
        ],
        [
          "Mixer",
          "Mid"
        ],
        [
          "Bedsheet",
          "Low"
        ],
        [
          "Cookware",
          "Mid"
        ],
        [
          "Water Bottle",
          "Low"
        ]
      ]
    },
    "starterSql": "SELECT \nFROM orders\nLIMIT 10;",
    "hints": [
      "Idea: Use CASE.",
      "Check: Verify column names in the preview tables (customers, products, orders, order_items, returns)."
    ],
    "workedExample": {
      "title": "Quick Schema Tip",
      "steps": [
        "Revenue per item line = i.qty * i.sale_price.",
        "Profit per item line = i.qty * (i.sale_price - p.unit_cost).",
        "Always filter WHERE o.status = 'completed' when asked for completed orders."
      ]
    }
  },
  {
    "id": "sql-retail-05",
    "topicId": "sql-retail",
    "sourceLabel": "Retail Pack \u00b7 R5",
    "title": "Cities with more than 200 completed orders",
    "difficulty": "Medium",
    "checkOrder": false,
    "usesRetailDb": true,
    "prompt": "Cities with more than 200 completed orders.",
    "notes": [
      "Runs against the full retail_practice_pack PostgreSQL database (1,200 orders, 1,943 items).",
      "Row values are checked against PostgreSQL output."
    ],
    "tables": [
      {
        "name": "customers (200 rows, first 5)",
        "columns": [
          "customer_id",
          "customer_name",
          "city"
        ],
        "rows": [
          [
            1,
            "Customer 1",
            "Bengaluru"
          ],
          [
            2,
            "Customer 2",
            "Delhi"
          ],
          [
            3,
            "Customer 3",
            "Pune"
          ],
          [
            4,
            "Customer 4",
            "Mumbai"
          ],
          [
            5,
            "Customer 5",
            "Mumbai"
          ]
        ]
      },
      {
        "name": "products (all 10 rows)",
        "columns": [
          "product_id",
          "product_name",
          "category",
          "list_price",
          "unit_cost"
        ],
        "rows": [
          [
            1,
            "Phone",
            "Electronics",
            15000,
            12500
          ],
          [
            2,
            "Laptop",
            "Electronics",
            45000,
            40000
          ],
          [
            3,
            "Earbuds",
            "Electronics",
            2000,
            1200
          ],
          [
            4,
            "T-Shirt",
            "Fashion",
            600,
            300
          ],
          [
            5,
            "Jeans",
            "Fashion",
            1500,
            800
          ],
          [
            6,
            "Shoes",
            "Fashion",
            2500,
            1500
          ],
          [
            7,
            "Mixer",
            "Home",
            3500,
            2600
          ],
          [
            8,
            "Bedsheet",
            "Home",
            900,
            500
          ],
          [
            9,
            "Cookware",
            "Home",
            1800,
            1200
          ],
          [
            10,
            "Water Bottle",
            "Home",
            400,
            200
          ]
        ]
      },
      {
        "name": "orders (1,200 rows, first 5)",
        "columns": [
          "order_id",
          "customer_id",
          "order_date",
          "channel",
          "status"
        ],
        "rows": [
          [
            1,
            30,
            "2026-03-04",
            "app",
            "completed"
          ],
          [
            2,
            133,
            "2026-03-24",
            "app",
            "completed"
          ],
          [
            3,
            92,
            "2026-03-27",
            "app",
            "completed"
          ],
          [
            4,
            8,
            "2026-01-15",
            "app",
            "completed"
          ],
          [
            5,
            94,
            "2026-06-28",
            "app",
            "completed"
          ]
        ]
      },
      {
        "name": "order_items (1,943 rows, first 5)",
        "columns": [
          "item_id",
          "order_id",
          "product_id",
          "qty",
          "sale_price",
          "discount_pct"
        ],
        "rows": [
          [
            1,
            1,
            8,
            2,
            810.0,
            10
          ],
          [
            2,
            1,
            2,
            3,
            45000.0,
            0
          ],
          [
            3,
            2,
            6,
            3,
            2500.0,
            0
          ],
          [
            4,
            2,
            1,
            2,
            12000.0,
            20
          ],
          [
            5,
            2,
            2,
            3,
            45000.0,
            0
          ]
        ]
      }
    ],
    "expectedResult": {
      "fields": [
        "city",
        "orders"
      ],
      "rows": [
        [
          "Mumbai",
          256
        ],
        [
          "Kolkata",
          240
        ],
        [
          "Pune",
          234
        ]
      ]
    },
    "starterSql": "SELECT \nFROM orders\nLIMIT 10;",
    "hints": [
      "Idea: Use HAVING.",
      "Check: Verify column names in the preview tables (customers, products, orders, order_items, returns)."
    ],
    "workedExample": {
      "title": "Quick Schema Tip",
      "steps": [
        "Revenue per item line = i.qty * i.sale_price.",
        "Profit per item line = i.qty * (i.sale_price - p.unit_cost).",
        "Always filter WHERE o.status = 'completed' when asked for completed orders."
      ]
    }
  },
  {
    "id": "sql-retail-06",
    "topicId": "sql-retail",
    "sourceLabel": "Retail Pack \u00b7 R6",
    "title": "Profit margin % for each discount level (completed orders)",
    "difficulty": "Medium",
    "checkOrder": false,
    "usesRetailDb": true,
    "prompt": "Profit margin % for each discount level (completed orders).",
    "notes": [
      "Runs against the full retail_practice_pack PostgreSQL database (1,200 orders, 1,943 items).",
      "Row values are checked against PostgreSQL output."
    ],
    "tables": [
      {
        "name": "customers (200 rows, first 5)",
        "columns": [
          "customer_id",
          "customer_name",
          "city"
        ],
        "rows": [
          [
            1,
            "Customer 1",
            "Bengaluru"
          ],
          [
            2,
            "Customer 2",
            "Delhi"
          ],
          [
            3,
            "Customer 3",
            "Pune"
          ],
          [
            4,
            "Customer 4",
            "Mumbai"
          ],
          [
            5,
            "Customer 5",
            "Mumbai"
          ]
        ]
      },
      {
        "name": "products (all 10 rows)",
        "columns": [
          "product_id",
          "product_name",
          "category",
          "list_price",
          "unit_cost"
        ],
        "rows": [
          [
            1,
            "Phone",
            "Electronics",
            15000,
            12500
          ],
          [
            2,
            "Laptop",
            "Electronics",
            45000,
            40000
          ],
          [
            3,
            "Earbuds",
            "Electronics",
            2000,
            1200
          ],
          [
            4,
            "T-Shirt",
            "Fashion",
            600,
            300
          ],
          [
            5,
            "Jeans",
            "Fashion",
            1500,
            800
          ],
          [
            6,
            "Shoes",
            "Fashion",
            2500,
            1500
          ],
          [
            7,
            "Mixer",
            "Home",
            3500,
            2600
          ],
          [
            8,
            "Bedsheet",
            "Home",
            900,
            500
          ],
          [
            9,
            "Cookware",
            "Home",
            1800,
            1200
          ],
          [
            10,
            "Water Bottle",
            "Home",
            400,
            200
          ]
        ]
      },
      {
        "name": "orders (1,200 rows, first 5)",
        "columns": [
          "order_id",
          "customer_id",
          "order_date",
          "channel",
          "status"
        ],
        "rows": [
          [
            1,
            30,
            "2026-03-04",
            "app",
            "completed"
          ],
          [
            2,
            133,
            "2026-03-24",
            "app",
            "completed"
          ],
          [
            3,
            92,
            "2026-03-27",
            "app",
            "completed"
          ],
          [
            4,
            8,
            "2026-01-15",
            "app",
            "completed"
          ],
          [
            5,
            94,
            "2026-06-28",
            "app",
            "completed"
          ]
        ]
      },
      {
        "name": "order_items (1,943 rows, first 5)",
        "columns": [
          "item_id",
          "order_id",
          "product_id",
          "qty",
          "sale_price",
          "discount_pct"
        ],
        "rows": [
          [
            1,
            1,
            8,
            2,
            810.0,
            10
          ],
          [
            2,
            1,
            2,
            3,
            45000.0,
            0
          ],
          [
            3,
            2,
            6,
            3,
            2500.0,
            0
          ],
          [
            4,
            2,
            1,
            2,
            12000.0,
            20
          ],
          [
            5,
            2,
            2,
            3,
            45000.0,
            0
          ]
        ]
      }
    ],
    "expectedResult": {
      "fields": [
        "discount_pct",
        "margin_pct"
      ],
      "rows": [
        [
          0,
          17.36
        ],
        [
          10,
          9.22
        ],
        [
          20,
          -4.18
        ],
        [
          30,
          -17.48
        ]
      ]
    },
    "starterSql": "SELECT \nFROM orders\nLIMIT 10;",
    "hints": [
      "Idea: Total profit divided by total revenue.",
      "Check: Verify column names in the preview tables (customers, products, orders, order_items, returns)."
    ],
    "workedExample": {
      "title": "Quick Schema Tip",
      "steps": [
        "Revenue per item line = i.qty * i.sale_price.",
        "Profit per item line = i.qty * (i.sale_price - p.unit_cost).",
        "Always filter WHERE o.status = 'completed' when asked for completed orders."
      ]
    }
  },
  {
    "id": "sql-retail-07",
    "topicId": "sql-retail",
    "sourceLabel": "Retail Pack \u00b7 R7",
    "title": "Return rate % by category (returned lines / completed lines)",
    "difficulty": "Medium",
    "checkOrder": false,
    "usesRetailDb": true,
    "prompt": "Return rate % by category (returned lines / completed lines).",
    "notes": [
      "Runs against the full retail_practice_pack PostgreSQL database (1,200 orders, 1,943 items).",
      "Row values are checked against PostgreSQL output."
    ],
    "tables": [
      {
        "name": "customers (200 rows, first 5)",
        "columns": [
          "customer_id",
          "customer_name",
          "city"
        ],
        "rows": [
          [
            1,
            "Customer 1",
            "Bengaluru"
          ],
          [
            2,
            "Customer 2",
            "Delhi"
          ],
          [
            3,
            "Customer 3",
            "Pune"
          ],
          [
            4,
            "Customer 4",
            "Mumbai"
          ],
          [
            5,
            "Customer 5",
            "Mumbai"
          ]
        ]
      },
      {
        "name": "products (all 10 rows)",
        "columns": [
          "product_id",
          "product_name",
          "category",
          "list_price",
          "unit_cost"
        ],
        "rows": [
          [
            1,
            "Phone",
            "Electronics",
            15000,
            12500
          ],
          [
            2,
            "Laptop",
            "Electronics",
            45000,
            40000
          ],
          [
            3,
            "Earbuds",
            "Electronics",
            2000,
            1200
          ],
          [
            4,
            "T-Shirt",
            "Fashion",
            600,
            300
          ],
          [
            5,
            "Jeans",
            "Fashion",
            1500,
            800
          ],
          [
            6,
            "Shoes",
            "Fashion",
            2500,
            1500
          ],
          [
            7,
            "Mixer",
            "Home",
            3500,
            2600
          ],
          [
            8,
            "Bedsheet",
            "Home",
            900,
            500
          ],
          [
            9,
            "Cookware",
            "Home",
            1800,
            1200
          ],
          [
            10,
            "Water Bottle",
            "Home",
            400,
            200
          ]
        ]
      },
      {
        "name": "orders (1,200 rows, first 5)",
        "columns": [
          "order_id",
          "customer_id",
          "order_date",
          "channel",
          "status"
        ],
        "rows": [
          [
            1,
            30,
            "2026-03-04",
            "app",
            "completed"
          ],
          [
            2,
            133,
            "2026-03-24",
            "app",
            "completed"
          ],
          [
            3,
            92,
            "2026-03-27",
            "app",
            "completed"
          ],
          [
            4,
            8,
            "2026-01-15",
            "app",
            "completed"
          ],
          [
            5,
            94,
            "2026-06-28",
            "app",
            "completed"
          ]
        ]
      },
      {
        "name": "order_items (1,943 rows, first 5)",
        "columns": [
          "item_id",
          "order_id",
          "product_id",
          "qty",
          "sale_price",
          "discount_pct"
        ],
        "rows": [
          [
            1,
            1,
            8,
            2,
            810.0,
            10
          ],
          [
            2,
            1,
            2,
            3,
            45000.0,
            0
          ],
          [
            3,
            2,
            6,
            3,
            2500.0,
            0
          ],
          [
            4,
            2,
            1,
            2,
            12000.0,
            20
          ],
          [
            5,
            2,
            2,
            3,
            45000.0,
            0
          ]
        ]
      },
      {
        "name": "returns (142 rows, first 5)",
        "columns": [
          "return_id",
          "item_id",
          "reason"
        ],
        "rows": [
          [
            1,
            15,
            "size"
          ],
          [
            2,
            18,
            "damaged"
          ],
          [
            3,
            30,
            "size"
          ],
          [
            4,
            44,
            "damaged"
          ],
          [
            5,
            53,
            "damaged"
          ]
        ]
      }
    ],
    "expectedResult": {
      "fields": [
        "category",
        "return_pct"
      ],
      "rows": [
        [
          "Fashion",
          19.89
        ],
        [
          "Home",
          2.87
        ],
        [
          "Electronics",
          2.81
        ]
      ]
    },
    "starterSql": "SELECT \nFROM orders\nLIMIT 10;",
    "hints": [
      "Idea: LEFT JOIN returns.",
      "Check: Verify column names in the preview tables (customers, products, orders, order_items, returns)."
    ],
    "workedExample": {
      "title": "Quick Schema Tip",
      "steps": [
        "Revenue per item line = i.qty * i.sale_price.",
        "Profit per item line = i.qty * (i.sale_price - p.unit_cost).",
        "Always filter WHERE o.status = 'completed' when asked for completed orders."
      ]
    }
  },
  {
    "id": "sql-retail-08",
    "topicId": "sql-retail",
    "sourceLabel": "Retail Pack \u00b7 R8",
    "title": "Products priced above the average list price of their own catego",
    "difficulty": "Medium",
    "checkOrder": false,
    "usesRetailDb": true,
    "prompt": "Products priced above the average list price of their own category.",
    "notes": [
      "Runs against the full retail_practice_pack PostgreSQL database (1,200 orders, 1,943 items).",
      "Row values are checked against PostgreSQL output."
    ],
    "tables": [
      {
        "name": "customers (200 rows, first 5)",
        "columns": [
          "customer_id",
          "customer_name",
          "city"
        ],
        "rows": [
          [
            1,
            "Customer 1",
            "Bengaluru"
          ],
          [
            2,
            "Customer 2",
            "Delhi"
          ],
          [
            3,
            "Customer 3",
            "Pune"
          ],
          [
            4,
            "Customer 4",
            "Mumbai"
          ],
          [
            5,
            "Customer 5",
            "Mumbai"
          ]
        ]
      },
      {
        "name": "products (all 10 rows)",
        "columns": [
          "product_id",
          "product_name",
          "category",
          "list_price",
          "unit_cost"
        ],
        "rows": [
          [
            1,
            "Phone",
            "Electronics",
            15000,
            12500
          ],
          [
            2,
            "Laptop",
            "Electronics",
            45000,
            40000
          ],
          [
            3,
            "Earbuds",
            "Electronics",
            2000,
            1200
          ],
          [
            4,
            "T-Shirt",
            "Fashion",
            600,
            300
          ],
          [
            5,
            "Jeans",
            "Fashion",
            1500,
            800
          ],
          [
            6,
            "Shoes",
            "Fashion",
            2500,
            1500
          ],
          [
            7,
            "Mixer",
            "Home",
            3500,
            2600
          ],
          [
            8,
            "Bedsheet",
            "Home",
            900,
            500
          ],
          [
            9,
            "Cookware",
            "Home",
            1800,
            1200
          ],
          [
            10,
            "Water Bottle",
            "Home",
            400,
            200
          ]
        ]
      },
      {
        "name": "orders (1,200 rows, first 5)",
        "columns": [
          "order_id",
          "customer_id",
          "order_date",
          "channel",
          "status"
        ],
        "rows": [
          [
            1,
            30,
            "2026-03-04",
            "app",
            "completed"
          ],
          [
            2,
            133,
            "2026-03-24",
            "app",
            "completed"
          ],
          [
            3,
            92,
            "2026-03-27",
            "app",
            "completed"
          ],
          [
            4,
            8,
            "2026-01-15",
            "app",
            "completed"
          ],
          [
            5,
            94,
            "2026-06-28",
            "app",
            "completed"
          ]
        ]
      },
      {
        "name": "order_items (1,943 rows, first 5)",
        "columns": [
          "item_id",
          "order_id",
          "product_id",
          "qty",
          "sale_price",
          "discount_pct"
        ],
        "rows": [
          [
            1,
            1,
            8,
            2,
            810.0,
            10
          ],
          [
            2,
            1,
            2,
            3,
            45000.0,
            0
          ],
          [
            3,
            2,
            6,
            3,
            2500.0,
            0
          ],
          [
            4,
            2,
            1,
            2,
            12000.0,
            20
          ],
          [
            5,
            2,
            2,
            3,
            45000.0,
            0
          ]
        ]
      }
    ],
    "expectedResult": {
      "fields": [
        "product_name",
        "category"
      ],
      "rows": [
        [
          "Cookware",
          "Home"
        ],
        [
          "Laptop",
          "Electronics"
        ],
        [
          "Mixer",
          "Home"
        ],
        [
          "Shoes",
          "Fashion"
        ]
      ]
    },
    "starterSql": "SELECT \nFROM orders\nLIMIT 10;",
    "hints": [
      "Idea: Correlated subquery.",
      "Check: Verify column names in the preview tables (customers, products, orders, order_items, returns)."
    ],
    "workedExample": {
      "title": "Quick Schema Tip",
      "steps": [
        "Revenue per item line = i.qty * i.sale_price.",
        "Profit per item line = i.qty * (i.sale_price - p.unit_cost).",
        "Always filter WHERE o.status = 'completed' when asked for completed orders."
      ]
    }
  },
  {
    "id": "sql-retail-09",
    "topicId": "sql-retail",
    "sourceLabel": "Retail Pack \u00b7 R9",
    "title": "Top 10 customers by completed revenue, with rank",
    "difficulty": "Hard",
    "checkOrder": true,
    "usesRetailDb": true,
    "prompt": "Top 10 customers by completed revenue, with rank.",
    "notes": [
      "Runs against the full retail_practice_pack PostgreSQL database (1,200 orders, 1,943 items).",
      "Row order IS checked when the question asks for sorting."
    ],
    "tables": [
      {
        "name": "customers (200 rows, first 5)",
        "columns": [
          "customer_id",
          "customer_name",
          "city"
        ],
        "rows": [
          [
            1,
            "Customer 1",
            "Bengaluru"
          ],
          [
            2,
            "Customer 2",
            "Delhi"
          ],
          [
            3,
            "Customer 3",
            "Pune"
          ],
          [
            4,
            "Customer 4",
            "Mumbai"
          ],
          [
            5,
            "Customer 5",
            "Mumbai"
          ]
        ]
      },
      {
        "name": "products (all 10 rows)",
        "columns": [
          "product_id",
          "product_name",
          "category",
          "list_price",
          "unit_cost"
        ],
        "rows": [
          [
            1,
            "Phone",
            "Electronics",
            15000,
            12500
          ],
          [
            2,
            "Laptop",
            "Electronics",
            45000,
            40000
          ],
          [
            3,
            "Earbuds",
            "Electronics",
            2000,
            1200
          ],
          [
            4,
            "T-Shirt",
            "Fashion",
            600,
            300
          ],
          [
            5,
            "Jeans",
            "Fashion",
            1500,
            800
          ],
          [
            6,
            "Shoes",
            "Fashion",
            2500,
            1500
          ],
          [
            7,
            "Mixer",
            "Home",
            3500,
            2600
          ],
          [
            8,
            "Bedsheet",
            "Home",
            900,
            500
          ],
          [
            9,
            "Cookware",
            "Home",
            1800,
            1200
          ],
          [
            10,
            "Water Bottle",
            "Home",
            400,
            200
          ]
        ]
      },
      {
        "name": "orders (1,200 rows, first 5)",
        "columns": [
          "order_id",
          "customer_id",
          "order_date",
          "channel",
          "status"
        ],
        "rows": [
          [
            1,
            30,
            "2026-03-04",
            "app",
            "completed"
          ],
          [
            2,
            133,
            "2026-03-24",
            "app",
            "completed"
          ],
          [
            3,
            92,
            "2026-03-27",
            "app",
            "completed"
          ],
          [
            4,
            8,
            "2026-01-15",
            "app",
            "completed"
          ],
          [
            5,
            94,
            "2026-06-28",
            "app",
            "completed"
          ]
        ]
      },
      {
        "name": "order_items (1,943 rows, first 5)",
        "columns": [
          "item_id",
          "order_id",
          "product_id",
          "qty",
          "sale_price",
          "discount_pct"
        ],
        "rows": [
          [
            1,
            1,
            8,
            2,
            810.0,
            10
          ],
          [
            2,
            1,
            2,
            3,
            45000.0,
            0
          ],
          [
            3,
            2,
            6,
            3,
            2500.0,
            0
          ],
          [
            4,
            2,
            1,
            2,
            12000.0,
            20
          ],
          [
            5,
            2,
            2,
            3,
            45000.0,
            0
          ]
        ]
      }
    ],
    "expectedResult": {
      "fields": [
        "customer_id",
        "revenue",
        "rnk"
      ],
      "rows": [
        [
          188,
          468050.0,
          1
        ],
        [
          101,
          442530.0,
          2
        ],
        [
          82,
          425200.0,
          3
        ],
        [
          42,
          404420.0,
          4
        ],
        [
          62,
          404020.0,
          5
        ],
        [
          5,
          391090.0,
          6
        ],
        [
          38,
          348950.0,
          7
        ],
        [
          12,
          340770.0,
          8
        ],
        [
          19,
          319600.0,
          9
        ],
        [
          170,
          297410.0,
          10
        ]
      ]
    },
    "starterSql": "SELECT \nFROM orders\nLIMIT 10;",
    "hints": [
      "Idea: Aggregate first, then DENSE_RANK.",
      "Check: Verify column names in the preview tables (customers, products, orders, order_items, returns)."
    ],
    "workedExample": {
      "title": "Quick Schema Tip",
      "steps": [
        "Revenue per item line = i.qty * i.sale_price.",
        "Profit per item line = i.qty * (i.sale_price - p.unit_cost).",
        "Always filter WHERE o.status = 'completed' when asked for completed orders."
      ]
    }
  },
  {
    "id": "sql-retail-10",
    "topicId": "sql-retail",
    "sourceLabel": "Retail Pack \u00b7 R10",
    "title": "Split buying customers into 4 spend groups and show total revenu",
    "difficulty": "Hard",
    "checkOrder": false,
    "usesRetailDb": true,
    "prompt": "Split buying customers into 4 spend groups and show total revenue per group.",
    "notes": [
      "Runs against the full retail_practice_pack PostgreSQL database (1,200 orders, 1,943 items).",
      "Row values are checked against PostgreSQL output."
    ],
    "tables": [
      {
        "name": "customers (200 rows, first 5)",
        "columns": [
          "customer_id",
          "customer_name",
          "city"
        ],
        "rows": [
          [
            1,
            "Customer 1",
            "Bengaluru"
          ],
          [
            2,
            "Customer 2",
            "Delhi"
          ],
          [
            3,
            "Customer 3",
            "Pune"
          ],
          [
            4,
            "Customer 4",
            "Mumbai"
          ],
          [
            5,
            "Customer 5",
            "Mumbai"
          ]
        ]
      },
      {
        "name": "products (all 10 rows)",
        "columns": [
          "product_id",
          "product_name",
          "category",
          "list_price",
          "unit_cost"
        ],
        "rows": [
          [
            1,
            "Phone",
            "Electronics",
            15000,
            12500
          ],
          [
            2,
            "Laptop",
            "Electronics",
            45000,
            40000
          ],
          [
            3,
            "Earbuds",
            "Electronics",
            2000,
            1200
          ],
          [
            4,
            "T-Shirt",
            "Fashion",
            600,
            300
          ],
          [
            5,
            "Jeans",
            "Fashion",
            1500,
            800
          ],
          [
            6,
            "Shoes",
            "Fashion",
            2500,
            1500
          ],
          [
            7,
            "Mixer",
            "Home",
            3500,
            2600
          ],
          [
            8,
            "Bedsheet",
            "Home",
            900,
            500
          ],
          [
            9,
            "Cookware",
            "Home",
            1800,
            1200
          ],
          [
            10,
            "Water Bottle",
            "Home",
            400,
            200
          ]
        ]
      },
      {
        "name": "orders (1,200 rows, first 5)",
        "columns": [
          "order_id",
          "customer_id",
          "order_date",
          "channel",
          "status"
        ],
        "rows": [
          [
            1,
            30,
            "2026-03-04",
            "app",
            "completed"
          ],
          [
            2,
            133,
            "2026-03-24",
            "app",
            "completed"
          ],
          [
            3,
            92,
            "2026-03-27",
            "app",
            "completed"
          ],
          [
            4,
            8,
            "2026-01-15",
            "app",
            "completed"
          ],
          [
            5,
            94,
            "2026-06-28",
            "app",
            "completed"
          ]
        ]
      },
      {
        "name": "order_items (1,943 rows, first 5)",
        "columns": [
          "item_id",
          "order_id",
          "product_id",
          "qty",
          "sale_price",
          "discount_pct"
        ],
        "rows": [
          [
            1,
            1,
            8,
            2,
            810.0,
            10
          ],
          [
            2,
            1,
            2,
            3,
            45000.0,
            0
          ],
          [
            3,
            2,
            6,
            3,
            2500.0,
            0
          ],
          [
            4,
            2,
            1,
            2,
            12000.0,
            20
          ],
          [
            5,
            2,
            2,
            3,
            45000.0,
            0
          ]
        ]
      }
    ],
    "expectedResult": {
      "fields": [
        "grp",
        "customers",
        "revenue"
      ],
      "rows": [
        [
          1,
          48,
          12080690.0
        ],
        [
          2,
          48,
          6362920.0
        ],
        [
          3,
          47,
          3441430.0
        ],
        [
          4,
          47,
          1186930.0
        ]
      ]
    },
    "starterSql": "SELECT \nFROM orders\nLIMIT 10;",
    "hints": [
      "Idea: Use NTILE(4).",
      "Check: Verify column names in the preview tables (customers, products, orders, order_items, returns)."
    ],
    "workedExample": {
      "title": "Quick Schema Tip",
      "steps": [
        "Revenue per item line = i.qty * i.sale_price.",
        "Profit per item line = i.qty * (i.sale_price - p.unit_cost).",
        "Always filter WHERE o.status = 'completed' when asked for completed orders."
      ]
    }
  },
  {
    "id": "sql-bonus-01",
    "topicId": "sql-bonus",
    "sourceLabel": "Bonus SQL \u00b7 01",
    "title": "Total cancelled orders by channel",
    "difficulty": "Easy",
    "checkOrder": true,
    "usesRetailDb": true,
    "prompt": "Count cancelled orders for each channel in the orders table, ordered by channel.",
    "notes": [
      "Runs against the full retail_practice_pack PostgreSQL database (1,200 orders, 1,943 items)."
    ],
    "tables": [
      {
        "name": "customers (200 rows, first 5)",
        "columns": [
          "customer_id",
          "customer_name",
          "city"
        ],
        "rows": [
          [
            1,
            "Customer 1",
            "Bengaluru"
          ],
          [
            2,
            "Customer 2",
            "Delhi"
          ],
          [
            3,
            "Customer 3",
            "Pune"
          ],
          [
            4,
            "Customer 4",
            "Mumbai"
          ],
          [
            5,
            "Customer 5",
            "Mumbai"
          ]
        ]
      },
      {
        "name": "products (all 10 rows)",
        "columns": [
          "product_id",
          "product_name",
          "category",
          "list_price",
          "unit_cost"
        ],
        "rows": [
          [
            1,
            "Phone",
            "Electronics",
            15000,
            12500
          ],
          [
            2,
            "Laptop",
            "Electronics",
            45000,
            40000
          ],
          [
            3,
            "Earbuds",
            "Electronics",
            2000,
            1200
          ],
          [
            4,
            "T-Shirt",
            "Fashion",
            600,
            300
          ],
          [
            5,
            "Jeans",
            "Fashion",
            1500,
            800
          ],
          [
            6,
            "Shoes",
            "Fashion",
            2500,
            1500
          ],
          [
            7,
            "Mixer",
            "Home",
            3500,
            2600
          ],
          [
            8,
            "Bedsheet",
            "Home",
            900,
            500
          ],
          [
            9,
            "Cookware",
            "Home",
            1800,
            1200
          ],
          [
            10,
            "Water Bottle",
            "Home",
            400,
            200
          ]
        ]
      },
      {
        "name": "orders (1,200 rows, first 5)",
        "columns": [
          "order_id",
          "customer_id",
          "order_date",
          "channel",
          "status"
        ],
        "rows": [
          [
            1,
            30,
            "2026-03-04",
            "app",
            "completed"
          ],
          [
            2,
            133,
            "2026-03-24",
            "app",
            "completed"
          ],
          [
            3,
            92,
            "2026-03-27",
            "app",
            "completed"
          ],
          [
            4,
            8,
            "2026-01-15",
            "app",
            "completed"
          ],
          [
            5,
            94,
            "2026-06-28",
            "app",
            "completed"
          ]
        ]
      },
      {
        "name": "order_items (1,943 rows, first 5)",
        "columns": [
          "item_id",
          "order_id",
          "product_id",
          "qty",
          "sale_price",
          "discount_pct"
        ],
        "rows": [
          [
            1,
            1,
            8,
            2,
            810.0,
            10
          ],
          [
            2,
            1,
            2,
            3,
            45000.0,
            0
          ],
          [
            3,
            2,
            6,
            3,
            2500.0,
            0
          ],
          [
            4,
            2,
            1,
            2,
            12000.0,
            20
          ],
          [
            5,
            2,
            2,
            3,
            45000.0,
            0
          ]
        ]
      },
      {
        "name": "returns (142 rows, first 5)",
        "columns": [
          "return_id",
          "item_id",
          "reason"
        ],
        "rows": [
          [
            1,
            15,
            "size"
          ],
          [
            2,
            18,
            "damaged"
          ],
          [
            3,
            30,
            "size"
          ],
          [
            4,
            44,
            "damaged"
          ],
          [
            5,
            53,
            "damaged"
          ]
        ]
      }
    ],
    "expectedResult": {
      "fields": [
        "channel",
        "cancelled_orders"
      ],
      "rows": [
        [
          "app",
          52
        ],
        [
          "web",
          33
        ]
      ]
    },
    "starterSql": "SELECT \nFROM orders;",
    "hints": [
      "Idea: Filter status = 'cancelled', then GROUP BY channel.",
      "Clause: Use COUNT(*) and ORDER BY channel."
    ],
    "workedExample": {
      "title": "Smaller Worked Example (Retail schema)",
      "steps": [
        "orders links to customers on customer_id.",
        "order_items links to orders on order_id and to products on product_id.",
        "returns links to order_items on item_id."
      ]
    }
  },
  {
    "id": "sql-bonus-02",
    "topicId": "sql-bonus",
    "sourceLabel": "Bonus SQL \u00b7 02",
    "title": "Top 3 products by total units sold (completed)",
    "difficulty": "Easy",
    "checkOrder": false,
    "usesRetailDb": true,
    "prompt": "Find the 3 products with the highest total quantity sold across completed orders. Return product_name and total_qty.",
    "notes": [
      "Runs against the full retail_practice_pack PostgreSQL database (1,200 orders, 1,943 items)."
    ],
    "tables": [
      {
        "name": "customers (200 rows, first 5)",
        "columns": [
          "customer_id",
          "customer_name",
          "city"
        ],
        "rows": [
          [
            1,
            "Customer 1",
            "Bengaluru"
          ],
          [
            2,
            "Customer 2",
            "Delhi"
          ],
          [
            3,
            "Customer 3",
            "Pune"
          ],
          [
            4,
            "Customer 4",
            "Mumbai"
          ],
          [
            5,
            "Customer 5",
            "Mumbai"
          ]
        ]
      },
      {
        "name": "products (all 10 rows)",
        "columns": [
          "product_id",
          "product_name",
          "category",
          "list_price",
          "unit_cost"
        ],
        "rows": [
          [
            1,
            "Phone",
            "Electronics",
            15000,
            12500
          ],
          [
            2,
            "Laptop",
            "Electronics",
            45000,
            40000
          ],
          [
            3,
            "Earbuds",
            "Electronics",
            2000,
            1200
          ],
          [
            4,
            "T-Shirt",
            "Fashion",
            600,
            300
          ],
          [
            5,
            "Jeans",
            "Fashion",
            1500,
            800
          ],
          [
            6,
            "Shoes",
            "Fashion",
            2500,
            1500
          ],
          [
            7,
            "Mixer",
            "Home",
            3500,
            2600
          ],
          [
            8,
            "Bedsheet",
            "Home",
            900,
            500
          ],
          [
            9,
            "Cookware",
            "Home",
            1800,
            1200
          ],
          [
            10,
            "Water Bottle",
            "Home",
            400,
            200
          ]
        ]
      },
      {
        "name": "orders (1,200 rows, first 5)",
        "columns": [
          "order_id",
          "customer_id",
          "order_date",
          "channel",
          "status"
        ],
        "rows": [
          [
            1,
            30,
            "2026-03-04",
            "app",
            "completed"
          ],
          [
            2,
            133,
            "2026-03-24",
            "app",
            "completed"
          ],
          [
            3,
            92,
            "2026-03-27",
            "app",
            "completed"
          ],
          [
            4,
            8,
            "2026-01-15",
            "app",
            "completed"
          ],
          [
            5,
            94,
            "2026-06-28",
            "app",
            "completed"
          ]
        ]
      },
      {
        "name": "order_items (1,943 rows, first 5)",
        "columns": [
          "item_id",
          "order_id",
          "product_id",
          "qty",
          "sale_price",
          "discount_pct"
        ],
        "rows": [
          [
            1,
            1,
            8,
            2,
            810.0,
            10
          ],
          [
            2,
            1,
            2,
            3,
            45000.0,
            0
          ],
          [
            3,
            2,
            6,
            3,
            2500.0,
            0
          ],
          [
            4,
            2,
            1,
            2,
            12000.0,
            20
          ],
          [
            5,
            2,
            2,
            3,
            45000.0,
            0
          ]
        ]
      },
      {
        "name": "returns (142 rows, first 5)",
        "columns": [
          "return_id",
          "item_id",
          "reason"
        ],
        "rows": [
          [
            1,
            15,
            "size"
          ],
          [
            2,
            18,
            "damaged"
          ],
          [
            3,
            30,
            "size"
          ],
          [
            4,
            44,
            "damaged"
          ],
          [
            5,
            53,
            "damaged"
          ]
        ]
      }
    ],
    "expectedResult": {
      "fields": [
        "product_name",
        "total_qty"
      ],
      "rows": [
        [
          "Mixer",
          418
        ],
        [
          "Earbuds",
          386
        ],
        [
          "Bedsheet",
          379
        ]
      ]
    },
    "starterSql": "SELECT \nFROM orders;",
    "hints": [
      "Idea: Join order_items, orders, and products; keep completed orders.",
      "Clause: GROUP BY product_name, ORDER BY total_qty DESC, LIMIT 3."
    ],
    "workedExample": {
      "title": "Smaller Worked Example (Retail schema)",
      "steps": [
        "orders links to customers on customer_id.",
        "order_items links to orders on order_id and to products on product_id.",
        "returns links to order_items on item_id."
      ]
    }
  },
  {
    "id": "sql-bonus-03",
    "topicId": "sql-bonus",
    "sourceLabel": "Bonus SQL \u00b7 03",
    "title": "Customers who placed zero completed orders",
    "difficulty": "Easy",
    "checkOrder": true,
    "usesRetailDb": true,
    "prompt": "Count how many customers have zero completed orders (either never ordered or only cancelled). Return one column: count_customers.",
    "notes": [
      "Runs against the full retail_practice_pack PostgreSQL database (1,200 orders, 1,943 items)."
    ],
    "tables": [
      {
        "name": "customers (200 rows, first 5)",
        "columns": [
          "customer_id",
          "customer_name",
          "city"
        ],
        "rows": [
          [
            1,
            "Customer 1",
            "Bengaluru"
          ],
          [
            2,
            "Customer 2",
            "Delhi"
          ],
          [
            3,
            "Customer 3",
            "Pune"
          ],
          [
            4,
            "Customer 4",
            "Mumbai"
          ],
          [
            5,
            "Customer 5",
            "Mumbai"
          ]
        ]
      },
      {
        "name": "products (all 10 rows)",
        "columns": [
          "product_id",
          "product_name",
          "category",
          "list_price",
          "unit_cost"
        ],
        "rows": [
          [
            1,
            "Phone",
            "Electronics",
            15000,
            12500
          ],
          [
            2,
            "Laptop",
            "Electronics",
            45000,
            40000
          ],
          [
            3,
            "Earbuds",
            "Electronics",
            2000,
            1200
          ],
          [
            4,
            "T-Shirt",
            "Fashion",
            600,
            300
          ],
          [
            5,
            "Jeans",
            "Fashion",
            1500,
            800
          ],
          [
            6,
            "Shoes",
            "Fashion",
            2500,
            1500
          ],
          [
            7,
            "Mixer",
            "Home",
            3500,
            2600
          ],
          [
            8,
            "Bedsheet",
            "Home",
            900,
            500
          ],
          [
            9,
            "Cookware",
            "Home",
            1800,
            1200
          ],
          [
            10,
            "Water Bottle",
            "Home",
            400,
            200
          ]
        ]
      },
      {
        "name": "orders (1,200 rows, first 5)",
        "columns": [
          "order_id",
          "customer_id",
          "order_date",
          "channel",
          "status"
        ],
        "rows": [
          [
            1,
            30,
            "2026-03-04",
            "app",
            "completed"
          ],
          [
            2,
            133,
            "2026-03-24",
            "app",
            "completed"
          ],
          [
            3,
            92,
            "2026-03-27",
            "app",
            "completed"
          ],
          [
            4,
            8,
            "2026-01-15",
            "app",
            "completed"
          ],
          [
            5,
            94,
            "2026-06-28",
            "app",
            "completed"
          ]
        ]
      },
      {
        "name": "order_items (1,943 rows, first 5)",
        "columns": [
          "item_id",
          "order_id",
          "product_id",
          "qty",
          "sale_price",
          "discount_pct"
        ],
        "rows": [
          [
            1,
            1,
            8,
            2,
            810.0,
            10
          ],
          [
            2,
            1,
            2,
            3,
            45000.0,
            0
          ],
          [
            3,
            2,
            6,
            3,
            2500.0,
            0
          ],
          [
            4,
            2,
            1,
            2,
            12000.0,
            20
          ],
          [
            5,
            2,
            2,
            3,
            45000.0,
            0
          ]
        ]
      },
      {
        "name": "returns (142 rows, first 5)",
        "columns": [
          "return_id",
          "item_id",
          "reason"
        ],
        "rows": [
          [
            1,
            15,
            "size"
          ],
          [
            2,
            18,
            "damaged"
          ],
          [
            3,
            30,
            "size"
          ],
          [
            4,
            44,
            "damaged"
          ],
          [
            5,
            53,
            "damaged"
          ]
        ]
      }
    ],
    "expectedResult": {
      "fields": [
        "count_customers"
      ],
      "rows": [
        [
          10
        ]
      ]
    },
    "starterSql": "SELECT \nFROM orders;",
    "hints": [
      "Idea: Use NOT EXISTS checking status = 'completed'.",
      "Clause: Remember customers who only cancelled still count here!"
    ],
    "workedExample": {
      "title": "Smaller Worked Example (Retail schema)",
      "steps": [
        "orders links to customers on customer_id.",
        "order_items links to orders on order_id and to products on product_id.",
        "returns links to order_items on item_id."
      ]
    }
  },
  {
    "id": "sql-bonus-04",
    "topicId": "sql-bonus",
    "sourceLabel": "Bonus SQL \u00b7 04",
    "title": "Monthly completed revenue trend",
    "difficulty": "Medium",
    "checkOrder": true,
    "usesRetailDb": true,
    "prompt": "Return completed order revenue by month (YYYY-MM) ordered chronologically.",
    "notes": [
      "Runs against the full retail_practice_pack PostgreSQL database (1,200 orders, 1,943 items)."
    ],
    "tables": [
      {
        "name": "customers (200 rows, first 5)",
        "columns": [
          "customer_id",
          "customer_name",
          "city"
        ],
        "rows": [
          [
            1,
            "Customer 1",
            "Bengaluru"
          ],
          [
            2,
            "Customer 2",
            "Delhi"
          ],
          [
            3,
            "Customer 3",
            "Pune"
          ],
          [
            4,
            "Customer 4",
            "Mumbai"
          ],
          [
            5,
            "Customer 5",
            "Mumbai"
          ]
        ]
      },
      {
        "name": "products (all 10 rows)",
        "columns": [
          "product_id",
          "product_name",
          "category",
          "list_price",
          "unit_cost"
        ],
        "rows": [
          [
            1,
            "Phone",
            "Electronics",
            15000,
            12500
          ],
          [
            2,
            "Laptop",
            "Electronics",
            45000,
            40000
          ],
          [
            3,
            "Earbuds",
            "Electronics",
            2000,
            1200
          ],
          [
            4,
            "T-Shirt",
            "Fashion",
            600,
            300
          ],
          [
            5,
            "Jeans",
            "Fashion",
            1500,
            800
          ],
          [
            6,
            "Shoes",
            "Fashion",
            2500,
            1500
          ],
          [
            7,
            "Mixer",
            "Home",
            3500,
            2600
          ],
          [
            8,
            "Bedsheet",
            "Home",
            900,
            500
          ],
          [
            9,
            "Cookware",
            "Home",
            1800,
            1200
          ],
          [
            10,
            "Water Bottle",
            "Home",
            400,
            200
          ]
        ]
      },
      {
        "name": "orders (1,200 rows, first 5)",
        "columns": [
          "order_id",
          "customer_id",
          "order_date",
          "channel",
          "status"
        ],
        "rows": [
          [
            1,
            30,
            "2026-03-04",
            "app",
            "completed"
          ],
          [
            2,
            133,
            "2026-03-24",
            "app",
            "completed"
          ],
          [
            3,
            92,
            "2026-03-27",
            "app",
            "completed"
          ],
          [
            4,
            8,
            "2026-01-15",
            "app",
            "completed"
          ],
          [
            5,
            94,
            "2026-06-28",
            "app",
            "completed"
          ]
        ]
      },
      {
        "name": "order_items (1,943 rows, first 5)",
        "columns": [
          "item_id",
          "order_id",
          "product_id",
          "qty",
          "sale_price",
          "discount_pct"
        ],
        "rows": [
          [
            1,
            1,
            8,
            2,
            810.0,
            10
          ],
          [
            2,
            1,
            2,
            3,
            45000.0,
            0
          ],
          [
            3,
            2,
            6,
            3,
            2500.0,
            0
          ],
          [
            4,
            2,
            1,
            2,
            12000.0,
            20
          ],
          [
            5,
            2,
            2,
            3,
            45000.0,
            0
          ]
        ]
      },
      {
        "name": "returns (142 rows, first 5)",
        "columns": [
          "return_id",
          "item_id",
          "reason"
        ],
        "rows": [
          [
            1,
            15,
            "size"
          ],
          [
            2,
            18,
            "damaged"
          ],
          [
            3,
            30,
            "size"
          ],
          [
            4,
            44,
            "damaged"
          ],
          [
            5,
            53,
            "damaged"
          ]
        ]
      }
    ],
    "expectedResult": {
      "fields": [
        "month",
        "revenue"
      ],
      "rows": [
        [
          "2026-01",
          2514380.0
        ],
        [
          "2026-02",
          2076420.0
        ],
        [
          "2026-03",
          2473950.0
        ],
        [
          "2026-04",
          2623960.0
        ],
        [
          "2026-05",
          1917190.0
        ],
        [
          "2026-06",
          2675970.0
        ],
        [
          "2026-07",
          1982310.0
        ],
        [
          "2026-08",
          2106840.0
        ],
        [
          "2026-09",
          1509260.0
        ],
        [
          "2026-10",
          1177910.0
        ],
        [
          "2026-11",
          2013780.0
        ]
      ]
    },
    "starterSql": "SELECT \nFROM orders;",
    "hints": [
      "Idea: Format order_date to YYYY-MM (in Postgres: TO_CHAR(o.order_date, 'YYYY-MM')).",
      "Clause: Join order_items and orders, filter completed, SUM(qty * sale_price)."
    ],
    "workedExample": {
      "title": "Smaller Worked Example (Retail schema)",
      "steps": [
        "orders links to customers on customer_id.",
        "order_items links to orders on order_id and to products on product_id.",
        "returns links to order_items on item_id."
      ]
    }
  },
  {
    "id": "sql-bonus-05",
    "topicId": "sql-bonus",
    "sourceLabel": "Bonus SQL \u00b7 05",
    "title": "Return count by reason, highest first",
    "difficulty": "Medium",
    "checkOrder": true,
    "usesRetailDb": true,
    "prompt": "Count returns for each reason in the returns table, sorted highest count first, then reason.",
    "notes": [
      "Runs against the full retail_practice_pack PostgreSQL database (1,200 orders, 1,943 items)."
    ],
    "tables": [
      {
        "name": "customers (200 rows, first 5)",
        "columns": [
          "customer_id",
          "customer_name",
          "city"
        ],
        "rows": [
          [
            1,
            "Customer 1",
            "Bengaluru"
          ],
          [
            2,
            "Customer 2",
            "Delhi"
          ],
          [
            3,
            "Customer 3",
            "Pune"
          ],
          [
            4,
            "Customer 4",
            "Mumbai"
          ],
          [
            5,
            "Customer 5",
            "Mumbai"
          ]
        ]
      },
      {
        "name": "products (all 10 rows)",
        "columns": [
          "product_id",
          "product_name",
          "category",
          "list_price",
          "unit_cost"
        ],
        "rows": [
          [
            1,
            "Phone",
            "Electronics",
            15000,
            12500
          ],
          [
            2,
            "Laptop",
            "Electronics",
            45000,
            40000
          ],
          [
            3,
            "Earbuds",
            "Electronics",
            2000,
            1200
          ],
          [
            4,
            "T-Shirt",
            "Fashion",
            600,
            300
          ],
          [
            5,
            "Jeans",
            "Fashion",
            1500,
            800
          ],
          [
            6,
            "Shoes",
            "Fashion",
            2500,
            1500
          ],
          [
            7,
            "Mixer",
            "Home",
            3500,
            2600
          ],
          [
            8,
            "Bedsheet",
            "Home",
            900,
            500
          ],
          [
            9,
            "Cookware",
            "Home",
            1800,
            1200
          ],
          [
            10,
            "Water Bottle",
            "Home",
            400,
            200
          ]
        ]
      },
      {
        "name": "orders (1,200 rows, first 5)",
        "columns": [
          "order_id",
          "customer_id",
          "order_date",
          "channel",
          "status"
        ],
        "rows": [
          [
            1,
            30,
            "2026-03-04",
            "app",
            "completed"
          ],
          [
            2,
            133,
            "2026-03-24",
            "app",
            "completed"
          ],
          [
            3,
            92,
            "2026-03-27",
            "app",
            "completed"
          ],
          [
            4,
            8,
            "2026-01-15",
            "app",
            "completed"
          ],
          [
            5,
            94,
            "2026-06-28",
            "app",
            "completed"
          ]
        ]
      },
      {
        "name": "order_items (1,943 rows, first 5)",
        "columns": [
          "item_id",
          "order_id",
          "product_id",
          "qty",
          "sale_price",
          "discount_pct"
        ],
        "rows": [
          [
            1,
            1,
            8,
            2,
            810.0,
            10
          ],
          [
            2,
            1,
            2,
            3,
            45000.0,
            0
          ],
          [
            3,
            2,
            6,
            3,
            2500.0,
            0
          ],
          [
            4,
            2,
            1,
            2,
            12000.0,
            20
          ],
          [
            5,
            2,
            2,
            3,
            45000.0,
            0
          ]
        ]
      },
      {
        "name": "returns (142 rows, first 5)",
        "columns": [
          "return_id",
          "item_id",
          "reason"
        ],
        "rows": [
          [
            1,
            15,
            "size"
          ],
          [
            2,
            18,
            "damaged"
          ],
          [
            3,
            30,
            "size"
          ],
          [
            4,
            44,
            "damaged"
          ],
          [
            5,
            53,
            "damaged"
          ]
        ]
      }
    ],
    "expectedResult": {
      "fields": [
        "reason",
        "return_count"
      ],
      "rows": [
        [
          "size",
          51
        ],
        [
          "not as described",
          46
        ],
        [
          "damaged",
          45
        ]
      ]
    },
    "starterSql": "SELECT \nFROM orders;",
    "hints": [
      "Idea: Group directly on returns.reason.",
      "Clause: Use COUNT(*) and ORDER BY return_count DESC, reason."
    ],
    "workedExample": {
      "title": "Smaller Worked Example (Retail schema)",
      "steps": [
        "orders links to customers on customer_id.",
        "order_items links to orders on order_id and to products on product_id.",
        "returns links to order_items on item_id."
      ]
    }
  },
  {
    "id": "sql-bonus-06",
    "topicId": "sql-bonus",
    "sourceLabel": "Bonus SQL \u00b7 06",
    "title": "Cancellation rate % by channel",
    "difficulty": "Medium",
    "checkOrder": false,
    "usesRetailDb": true,
    "prompt": "Calculate cancellation percentage (rounded to 2 decimals) for each channel across all orders.",
    "notes": [
      "Runs against the full retail_practice_pack PostgreSQL database (1,200 orders, 1,943 items)."
    ],
    "tables": [
      {
        "name": "customers (200 rows, first 5)",
        "columns": [
          "customer_id",
          "customer_name",
          "city"
        ],
        "rows": [
          [
            1,
            "Customer 1",
            "Bengaluru"
          ],
          [
            2,
            "Customer 2",
            "Delhi"
          ],
          [
            3,
            "Customer 3",
            "Pune"
          ],
          [
            4,
            "Customer 4",
            "Mumbai"
          ],
          [
            5,
            "Customer 5",
            "Mumbai"
          ]
        ]
      },
      {
        "name": "products (all 10 rows)",
        "columns": [
          "product_id",
          "product_name",
          "category",
          "list_price",
          "unit_cost"
        ],
        "rows": [
          [
            1,
            "Phone",
            "Electronics",
            15000,
            12500
          ],
          [
            2,
            "Laptop",
            "Electronics",
            45000,
            40000
          ],
          [
            3,
            "Earbuds",
            "Electronics",
            2000,
            1200
          ],
          [
            4,
            "T-Shirt",
            "Fashion",
            600,
            300
          ],
          [
            5,
            "Jeans",
            "Fashion",
            1500,
            800
          ],
          [
            6,
            "Shoes",
            "Fashion",
            2500,
            1500
          ],
          [
            7,
            "Mixer",
            "Home",
            3500,
            2600
          ],
          [
            8,
            "Bedsheet",
            "Home",
            900,
            500
          ],
          [
            9,
            "Cookware",
            "Home",
            1800,
            1200
          ],
          [
            10,
            "Water Bottle",
            "Home",
            400,
            200
          ]
        ]
      },
      {
        "name": "orders (1,200 rows, first 5)",
        "columns": [
          "order_id",
          "customer_id",
          "order_date",
          "channel",
          "status"
        ],
        "rows": [
          [
            1,
            30,
            "2026-03-04",
            "app",
            "completed"
          ],
          [
            2,
            133,
            "2026-03-24",
            "app",
            "completed"
          ],
          [
            3,
            92,
            "2026-03-27",
            "app",
            "completed"
          ],
          [
            4,
            8,
            "2026-01-15",
            "app",
            "completed"
          ],
          [
            5,
            94,
            "2026-06-28",
            "app",
            "completed"
          ]
        ]
      },
      {
        "name": "order_items (1,943 rows, first 5)",
        "columns": [
          "item_id",
          "order_id",
          "product_id",
          "qty",
          "sale_price",
          "discount_pct"
        ],
        "rows": [
          [
            1,
            1,
            8,
            2,
            810.0,
            10
          ],
          [
            2,
            1,
            2,
            3,
            45000.0,
            0
          ],
          [
            3,
            2,
            6,
            3,
            2500.0,
            0
          ],
          [
            4,
            2,
            1,
            2,
            12000.0,
            20
          ],
          [
            5,
            2,
            2,
            3,
            45000.0,
            0
          ]
        ]
      },
      {
        "name": "returns (142 rows, first 5)",
        "columns": [
          "return_id",
          "item_id",
          "reason"
        ],
        "rows": [
          [
            1,
            15,
            "size"
          ],
          [
            2,
            18,
            "damaged"
          ],
          [
            3,
            30,
            "size"
          ],
          [
            4,
            44,
            "damaged"
          ],
          [
            5,
            53,
            "damaged"
          ]
        ]
      }
    ],
    "expectedResult": {
      "fields": [
        "channel",
        "cancel_pct"
      ],
      "rows": [
        [
          "app",
          6.48
        ],
        [
          "web",
          8.31
        ]
      ]
    },
    "starterSql": "SELECT \nFROM orders;",
    "hints": [
      "Idea: Count cancelled orders divided by total orders \u00d7 100.0.",
      "Clause: Use conditional aggregation (FILTER or CASE WHEN) per channel."
    ],
    "workedExample": {
      "title": "Smaller Worked Example (Retail schema)",
      "steps": [
        "orders links to customers on customer_id.",
        "order_items links to orders on order_id and to products on product_id.",
        "returns links to order_items on item_id."
      ]
    }
  },
  {
    "id": "sql-bonus-07",
    "topicId": "sql-bonus",
    "sourceLabel": "Bonus SQL \u00b7 07",
    "title": "Completed revenue by city, highest first",
    "difficulty": "Medium",
    "checkOrder": true,
    "usesRetailDb": true,
    "prompt": "Show total completed revenue per customer city, sorted highest first.",
    "notes": [
      "Runs against the full retail_practice_pack PostgreSQL database (1,200 orders, 1,943 items)."
    ],
    "tables": [
      {
        "name": "customers (200 rows, first 5)",
        "columns": [
          "customer_id",
          "customer_name",
          "city"
        ],
        "rows": [
          [
            1,
            "Customer 1",
            "Bengaluru"
          ],
          [
            2,
            "Customer 2",
            "Delhi"
          ],
          [
            3,
            "Customer 3",
            "Pune"
          ],
          [
            4,
            "Customer 4",
            "Mumbai"
          ],
          [
            5,
            "Customer 5",
            "Mumbai"
          ]
        ]
      },
      {
        "name": "products (all 10 rows)",
        "columns": [
          "product_id",
          "product_name",
          "category",
          "list_price",
          "unit_cost"
        ],
        "rows": [
          [
            1,
            "Phone",
            "Electronics",
            15000,
            12500
          ],
          [
            2,
            "Laptop",
            "Electronics",
            45000,
            40000
          ],
          [
            3,
            "Earbuds",
            "Electronics",
            2000,
            1200
          ],
          [
            4,
            "T-Shirt",
            "Fashion",
            600,
            300
          ],
          [
            5,
            "Jeans",
            "Fashion",
            1500,
            800
          ],
          [
            6,
            "Shoes",
            "Fashion",
            2500,
            1500
          ],
          [
            7,
            "Mixer",
            "Home",
            3500,
            2600
          ],
          [
            8,
            "Bedsheet",
            "Home",
            900,
            500
          ],
          [
            9,
            "Cookware",
            "Home",
            1800,
            1200
          ],
          [
            10,
            "Water Bottle",
            "Home",
            400,
            200
          ]
        ]
      },
      {
        "name": "orders (1,200 rows, first 5)",
        "columns": [
          "order_id",
          "customer_id",
          "order_date",
          "channel",
          "status"
        ],
        "rows": [
          [
            1,
            30,
            "2026-03-04",
            "app",
            "completed"
          ],
          [
            2,
            133,
            "2026-03-24",
            "app",
            "completed"
          ],
          [
            3,
            92,
            "2026-03-27",
            "app",
            "completed"
          ],
          [
            4,
            8,
            "2026-01-15",
            "app",
            "completed"
          ],
          [
            5,
            94,
            "2026-06-28",
            "app",
            "completed"
          ]
        ]
      },
      {
        "name": "order_items (1,943 rows, first 5)",
        "columns": [
          "item_id",
          "order_id",
          "product_id",
          "qty",
          "sale_price",
          "discount_pct"
        ],
        "rows": [
          [
            1,
            1,
            8,
            2,
            810.0,
            10
          ],
          [
            2,
            1,
            2,
            3,
            45000.0,
            0
          ],
          [
            3,
            2,
            6,
            3,
            2500.0,
            0
          ],
          [
            4,
            2,
            1,
            2,
            12000.0,
            20
          ],
          [
            5,
            2,
            2,
            3,
            45000.0,
            0
          ]
        ]
      },
      {
        "name": "returns (142 rows, first 5)",
        "columns": [
          "return_id",
          "item_id",
          "reason"
        ],
        "rows": [
          [
            1,
            15,
            "size"
          ],
          [
            2,
            18,
            "damaged"
          ],
          [
            3,
            30,
            "size"
          ],
          [
            4,
            44,
            "damaged"
          ],
          [
            5,
            53,
            "damaged"
          ]
        ]
      }
    ],
    "expectedResult": {
      "fields": [
        "city",
        "revenue"
      ],
      "rows": [
        [
          "Pune",
          4976060.0
        ],
        [
          "Kolkata",
          4789930.0
        ],
        [
          "Mumbai",
          4657810.0
        ],
        [
          "Bengaluru",
          4607010.0
        ],
        [
          "Delhi",
          4041160.0
        ]
      ]
    },
    "starterSql": "SELECT \nFROM orders;",
    "hints": [
      "Idea: Join order_items \u2192 orders \u2192 customers.",
      "Clause: Filter status = 'completed', GROUP BY c.city, ORDER BY revenue DESC."
    ],
    "workedExample": {
      "title": "Smaller Worked Example (Retail schema)",
      "steps": [
        "orders links to customers on customer_id.",
        "order_items links to orders on order_id and to products on product_id.",
        "returns links to order_items on item_id."
      ]
    }
  },
  {
    "id": "sql-bonus-08",
    "topicId": "sql-bonus",
    "sourceLabel": "Bonus SQL \u00b7 08",
    "title": "Repeat buyers share (2+ completed orders)",
    "difficulty": "Medium",
    "checkOrder": false,
    "usesRetailDb": true,
    "prompt": "Count customers with 1 completed order vs 2+ completed orders. Return buyer_type ('one_time' or 'repeat') and customers.",
    "notes": [
      "Runs against the full retail_practice_pack PostgreSQL database (1,200 orders, 1,943 items)."
    ],
    "tables": [
      {
        "name": "customers (200 rows, first 5)",
        "columns": [
          "customer_id",
          "customer_name",
          "city"
        ],
        "rows": [
          [
            1,
            "Customer 1",
            "Bengaluru"
          ],
          [
            2,
            "Customer 2",
            "Delhi"
          ],
          [
            3,
            "Customer 3",
            "Pune"
          ],
          [
            4,
            "Customer 4",
            "Mumbai"
          ],
          [
            5,
            "Customer 5",
            "Mumbai"
          ]
        ]
      },
      {
        "name": "products (all 10 rows)",
        "columns": [
          "product_id",
          "product_name",
          "category",
          "list_price",
          "unit_cost"
        ],
        "rows": [
          [
            1,
            "Phone",
            "Electronics",
            15000,
            12500
          ],
          [
            2,
            "Laptop",
            "Electronics",
            45000,
            40000
          ],
          [
            3,
            "Earbuds",
            "Electronics",
            2000,
            1200
          ],
          [
            4,
            "T-Shirt",
            "Fashion",
            600,
            300
          ],
          [
            5,
            "Jeans",
            "Fashion",
            1500,
            800
          ],
          [
            6,
            "Shoes",
            "Fashion",
            2500,
            1500
          ],
          [
            7,
            "Mixer",
            "Home",
            3500,
            2600
          ],
          [
            8,
            "Bedsheet",
            "Home",
            900,
            500
          ],
          [
            9,
            "Cookware",
            "Home",
            1800,
            1200
          ],
          [
            10,
            "Water Bottle",
            "Home",
            400,
            200
          ]
        ]
      },
      {
        "name": "orders (1,200 rows, first 5)",
        "columns": [
          "order_id",
          "customer_id",
          "order_date",
          "channel",
          "status"
        ],
        "rows": [
          [
            1,
            30,
            "2026-03-04",
            "app",
            "completed"
          ],
          [
            2,
            133,
            "2026-03-24",
            "app",
            "completed"
          ],
          [
            3,
            92,
            "2026-03-27",
            "app",
            "completed"
          ],
          [
            4,
            8,
            "2026-01-15",
            "app",
            "completed"
          ],
          [
            5,
            94,
            "2026-06-28",
            "app",
            "completed"
          ]
        ]
      },
      {
        "name": "order_items (1,943 rows, first 5)",
        "columns": [
          "item_id",
          "order_id",
          "product_id",
          "qty",
          "sale_price",
          "discount_pct"
        ],
        "rows": [
          [
            1,
            1,
            8,
            2,
            810.0,
            10
          ],
          [
            2,
            1,
            2,
            3,
            45000.0,
            0
          ],
          [
            3,
            2,
            6,
            3,
            2500.0,
            0
          ],
          [
            4,
            2,
            1,
            2,
            12000.0,
            20
          ],
          [
            5,
            2,
            2,
            3,
            45000.0,
            0
          ]
        ]
      },
      {
        "name": "returns (142 rows, first 5)",
        "columns": [
          "return_id",
          "item_id",
          "reason"
        ],
        "rows": [
          [
            1,
            15,
            "size"
          ],
          [
            2,
            18,
            "damaged"
          ],
          [
            3,
            30,
            "size"
          ],
          [
            4,
            44,
            "damaged"
          ],
          [
            5,
            53,
            "damaged"
          ]
        ]
      }
    ],
    "expectedResult": {
      "fields": [
        "buyer_type",
        "customers"
      ],
      "rows": [
        [
          "one_time",
          2
        ],
        [
          "repeat",
          188
        ]
      ]
    },
    "starterSql": "SELECT \nFROM orders;",
    "hints": [
      "Idea: First group completed orders by customer_id to get order count per buyer.",
      "Clause: Classify with CASE WHEN cnt >= 2 THEN 'repeat' ELSE 'one_time' END."
    ],
    "workedExample": {
      "title": "Smaller Worked Example (Retail schema)",
      "steps": [
        "orders links to customers on customer_id.",
        "order_items links to orders on order_id and to products on product_id.",
        "returns links to order_items on item_id."
      ]
    }
  },
  {
    "id": "sql-bonus-09",
    "topicId": "sql-bonus",
    "sourceLabel": "Bonus SQL \u00b7 09",
    "title": "Best-selling product by revenue in each category",
    "difficulty": "Hard",
    "checkOrder": false,
    "usesRetailDb": true,
    "prompt": "For each category, return category, product_name, and completed revenue for its #1 revenue product.",
    "notes": [
      "Runs against the full retail_practice_pack PostgreSQL database (1,200 orders, 1,943 items)."
    ],
    "tables": [
      {
        "name": "customers (200 rows, first 5)",
        "columns": [
          "customer_id",
          "customer_name",
          "city"
        ],
        "rows": [
          [
            1,
            "Customer 1",
            "Bengaluru"
          ],
          [
            2,
            "Customer 2",
            "Delhi"
          ],
          [
            3,
            "Customer 3",
            "Pune"
          ],
          [
            4,
            "Customer 4",
            "Mumbai"
          ],
          [
            5,
            "Customer 5",
            "Mumbai"
          ]
        ]
      },
      {
        "name": "products (all 10 rows)",
        "columns": [
          "product_id",
          "product_name",
          "category",
          "list_price",
          "unit_cost"
        ],
        "rows": [
          [
            1,
            "Phone",
            "Electronics",
            15000,
            12500
          ],
          [
            2,
            "Laptop",
            "Electronics",
            45000,
            40000
          ],
          [
            3,
            "Earbuds",
            "Electronics",
            2000,
            1200
          ],
          [
            4,
            "T-Shirt",
            "Fashion",
            600,
            300
          ],
          [
            5,
            "Jeans",
            "Fashion",
            1500,
            800
          ],
          [
            6,
            "Shoes",
            "Fashion",
            2500,
            1500
          ],
          [
            7,
            "Mixer",
            "Home",
            3500,
            2600
          ],
          [
            8,
            "Bedsheet",
            "Home",
            900,
            500
          ],
          [
            9,
            "Cookware",
            "Home",
            1800,
            1200
          ],
          [
            10,
            "Water Bottle",
            "Home",
            400,
            200
          ]
        ]
      },
      {
        "name": "orders (1,200 rows, first 5)",
        "columns": [
          "order_id",
          "customer_id",
          "order_date",
          "channel",
          "status"
        ],
        "rows": [
          [
            1,
            30,
            "2026-03-04",
            "app",
            "completed"
          ],
          [
            2,
            133,
            "2026-03-24",
            "app",
            "completed"
          ],
          [
            3,
            92,
            "2026-03-27",
            "app",
            "completed"
          ],
          [
            4,
            8,
            "2026-01-15",
            "app",
            "completed"
          ],
          [
            5,
            94,
            "2026-06-28",
            "app",
            "completed"
          ]
        ]
      },
      {
        "name": "order_items (1,943 rows, first 5)",
        "columns": [
          "item_id",
          "order_id",
          "product_id",
          "qty",
          "sale_price",
          "discount_pct"
        ],
        "rows": [
          [
            1,
            1,
            8,
            2,
            810.0,
            10
          ],
          [
            2,
            1,
            2,
            3,
            45000.0,
            0
          ],
          [
            3,
            2,
            6,
            3,
            2500.0,
            0
          ],
          [
            4,
            2,
            1,
            2,
            12000.0,
            20
          ],
          [
            5,
            2,
            2,
            3,
            45000.0,
            0
          ]
        ]
      },
      {
        "name": "returns (142 rows, first 5)",
        "columns": [
          "return_id",
          "item_id",
          "reason"
        ],
        "rows": [
          [
            1,
            15,
            "size"
          ],
          [
            2,
            18,
            "damaged"
          ],
          [
            3,
            30,
            "size"
          ],
          [
            4,
            44,
            "damaged"
          ],
          [
            5,
            53,
            "damaged"
          ]
        ]
      }
    ],
    "expectedResult": {
      "fields": [
        "category",
        "product_name",
        "revenue"
      ],
      "rows": [
        [
          "Electronics",
          "Laptop",
          13572000.0
        ],
        [
          "Fashion",
          "Shoes",
          863000.0
        ],
        [
          "Home",
          "Mixer",
          1343300.0
        ]
      ]
    },
    "starterSql": "SELECT \nFROM orders;",
    "hints": [
      "Idea: Aggregate revenue by category and product first, then rank within category.",
      "Clause: Use DENSE_RANK() OVER (PARTITION BY category ORDER BY revenue DESC) = 1."
    ],
    "workedExample": {
      "title": "Smaller Worked Example (Retail schema)",
      "steps": [
        "orders links to customers on customer_id.",
        "order_items links to orders on order_id and to products on product_id.",
        "returns links to order_items on item_id."
      ]
    }
  },
  {
    "id": "sql-bonus-10",
    "topicId": "sql-bonus",
    "sourceLabel": "Bonus SQL \u00b7 10",
    "title": "Discounted orders losing money (negative profit)",
    "difficulty": "Hard",
    "checkOrder": false,
    "usesRetailDb": true,
    "prompt": "Find each product where completed profit at discount_pct = 30 is negative. Return product_name, category, and total_profit.",
    "notes": [
      "Runs against the full retail_practice_pack PostgreSQL database (1,200 orders, 1,943 items)."
    ],
    "tables": [
      {
        "name": "customers (200 rows, first 5)",
        "columns": [
          "customer_id",
          "customer_name",
          "city"
        ],
        "rows": [
          [
            1,
            "Customer 1",
            "Bengaluru"
          ],
          [
            2,
            "Customer 2",
            "Delhi"
          ],
          [
            3,
            "Customer 3",
            "Pune"
          ],
          [
            4,
            "Customer 4",
            "Mumbai"
          ],
          [
            5,
            "Customer 5",
            "Mumbai"
          ]
        ]
      },
      {
        "name": "products (all 10 rows)",
        "columns": [
          "product_id",
          "product_name",
          "category",
          "list_price",
          "unit_cost"
        ],
        "rows": [
          [
            1,
            "Phone",
            "Electronics",
            15000,
            12500
          ],
          [
            2,
            "Laptop",
            "Electronics",
            45000,
            40000
          ],
          [
            3,
            "Earbuds",
            "Electronics",
            2000,
            1200
          ],
          [
            4,
            "T-Shirt",
            "Fashion",
            600,
            300
          ],
          [
            5,
            "Jeans",
            "Fashion",
            1500,
            800
          ],
          [
            6,
            "Shoes",
            "Fashion",
            2500,
            1500
          ],
          [
            7,
            "Mixer",
            "Home",
            3500,
            2600
          ],
          [
            8,
            "Bedsheet",
            "Home",
            900,
            500
          ],
          [
            9,
            "Cookware",
            "Home",
            1800,
            1200
          ],
          [
            10,
            "Water Bottle",
            "Home",
            400,
            200
          ]
        ]
      },
      {
        "name": "orders (1,200 rows, first 5)",
        "columns": [
          "order_id",
          "customer_id",
          "order_date",
          "channel",
          "status"
        ],
        "rows": [
          [
            1,
            30,
            "2026-03-04",
            "app",
            "completed"
          ],
          [
            2,
            133,
            "2026-03-24",
            "app",
            "completed"
          ],
          [
            3,
            92,
            "2026-03-27",
            "app",
            "completed"
          ],
          [
            4,
            8,
            "2026-01-15",
            "app",
            "completed"
          ],
          [
            5,
            94,
            "2026-06-28",
            "app",
            "completed"
          ]
        ]
      },
      {
        "name": "order_items (1,943 rows, first 5)",
        "columns": [
          "item_id",
          "order_id",
          "product_id",
          "qty",
          "sale_price",
          "discount_pct"
        ],
        "rows": [
          [
            1,
            1,
            8,
            2,
            810.0,
            10
          ],
          [
            2,
            1,
            2,
            3,
            45000.0,
            0
          ],
          [
            3,
            2,
            6,
            3,
            2500.0,
            0
          ],
          [
            4,
            2,
            1,
            2,
            12000.0,
            20
          ],
          [
            5,
            2,
            2,
            3,
            45000.0,
            0
          ]
        ]
      },
      {
        "name": "returns (142 rows, first 5)",
        "columns": [
          "return_id",
          "item_id",
          "reason"
        ],
        "rows": [
          [
            1,
            15,
            "size"
          ],
          [
            2,
            18,
            "damaged"
          ],
          [
            3,
            30,
            "size"
          ],
          [
            4,
            44,
            "damaged"
          ],
          [
            5,
            53,
            "damaged"
          ]
        ]
      }
    ],
    "expectedResult": {
      "fields": [
        "product_name",
        "category",
        "total_profit"
      ],
      "rows": [
        [
          "Laptop",
          "Electronics",
          -153000.0
        ],
        [
          "Phone",
          "Electronics",
          -38000.0
        ],
        [
          "Mixer",
          "Home",
          -3600.0
        ]
      ]
    },
    "starterSql": "SELECT \nFROM orders;",
    "hints": [
      "Idea: Profit = qty * (sale_price - unit_cost). Filter discount_pct = 30 and status = 'completed'.",
      "Clause: Use HAVING SUM(i.qty * (i.sale_price - p.unit_cost)) < 0."
    ],
    "workedExample": {
      "title": "Smaller Worked Example (Retail schema)",
      "steps": [
        "orders links to customers on customer_id.",
        "order_items links to orders on order_id and to products on product_id.",
        "returns links to order_items on item_id."
      ]
    }
  }
];
