/** SQL PDF Questions Q36–Q70 (rest of Section 5 + Sections 6–8). NO solutions here. */
export const SQL_PDF_2_QUESTIONS = [
  {
    "id": "sql-q36",
    "topicId": "sql-dates",
    "sourceLabel": "SQL PDF \u00b7 Q36",
    "title": "Next purchase & elapsed hours",
    "difficulty": "Medium",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "For Feb 2026 purchases, return purchase_id, customer_id, purchased_at, next_purchase_at, and gap_hours. Find the next purchase across ALL data (including March!). Tie-break: purchase_id.",
    "notes": [
      "Apply LEAD() BEFORE filtering to February so purchase 2 sees March purchase 3!"
    ],
    "tables": [
      {
        "name": "purchase_events",
        "columns": [
          "purchase_id",
          "customer_id",
          "purchased_at"
        ],
        "rows": [
          [
            1,
            1,
            "2026-02-20 10:00:00"
          ],
          [
            2,
            1,
            "2026-02-20 10:00:00"
          ],
          [
            3,
            1,
            "2026-03-01 10:00:00"
          ],
          [
            4,
            2,
            "2026-02-10 08:00:00"
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE purchase_events (purchase_id INT PRIMARY KEY, customer_id INT, purchased_at TIMESTAMP);\nINSERT INTO purchase_events VALUES\n (1,1,'2026-02-20 10:00:00'),\n (2,1,'2026-02-20 10:00:00'),\n (3,1,'2026-03-01 10:00:00'),\n (4,2,'2026-02-10 08:00:00');\n",
    "expectedResult": {
      "fields": [
        "purchase_id",
        "customer_id",
        "purchased_at",
        "next_purchase_at",
        "gap_hours"
      ],
      "rows": [
        [
          1,
          1,
          "2026-02-20 10:00:00",
          "2026-02-20 10:00:00",
          0.0
        ],
        [
          2,
          1,
          "2026-02-20 10:00:00",
          "2026-03-01 10:00:00",
          216.0
        ],
        [
          4,
          2,
          "2026-02-10 08:00:00",
          null,
          null
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "Use LEAD(purchased_at) OVER (PARTITION BY customer_id ORDER BY purchased_at, purchase_id) in a CTE first.",
      "Hours = EXTRACT(EPOCH FROM (next_purchase_at - purchased_at)) / 3600.0."
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "Filtering Feb first hides March purchase 3 and wrongly returns NULL next_purchase_at for row 2."
      ]
    },
    "hiddenSetupSql": "\nCREATE TABLE purchase_events (purchase_id INT PRIMARY KEY, customer_id INT, purchased_at TIMESTAMP);\nINSERT INTO purchase_events VALUES\n (1,2,'2026-02-20 10:00:00'),\n (2,1,'2026-02-20 10:00:00'),\n (3,1,'2026-03-01 10:00:00'),\n (4,3,'2026-02-10 08:00:00');"
  },
  {
    "id": "sql-q37",
    "topicId": "sql-dates",
    "sourceLabel": "SQL PDF \u00b7 Q37",
    "title": "Missing reporting quarters (2026)",
    "difficulty": "Medium",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "Return all missing 2026 reporting quarters (store_id, quarter_no) for every store in store_master, including store 2 with NO reports.",
    "notes": [
      "Ignore 2025 reports! Store 1 misses Q2, Q4; Store 2 misses Q1\u2013Q4."
    ],
    "tables": [
      {
        "name": "store_master",
        "columns": [
          "store_id"
        ],
        "rows": [
          [
            1
          ],
          [
            2
          ]
        ]
      },
      {
        "name": "quarterly_reports",
        "columns": [
          "store_id",
          "report_year",
          "quarter_no",
          "revenue"
        ],
        "rows": [
          [
            1,
            2026,
            1,
            100
          ],
          [
            1,
            2026,
            3,
            200
          ],
          [
            1,
            2025,
            2,
            50
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE store_master (store_id INT PRIMARY KEY);\nINSERT INTO store_master VALUES (1),(2);\nCREATE TABLE quarterly_reports (store_id INT, report_year INT, quarter_no INT, revenue NUMERIC);\nINSERT INTO quarterly_reports VALUES (1,2026,1,100),(1,2026,3,200),(1,2025,2,50);\n",
    "expectedResult": {
      "fields": [
        "store_id",
        "quarter_no"
      ],
      "rows": [
        [
          1,
          2
        ],
        [
          1,
          4
        ],
        [
          2,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          3
        ],
        [
          2,
          4
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "CROSS JOIN store_master with quarters (1,2,3,4).",
      "Use WHERE NOT EXISTS checking report_year = 2026."
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "Generate all 8 expected (store, quarter) pairs, then remove the 2 present in 2026 \u2192 6 missing."
      ]
    },
    "hiddenSetupSql": "\nCREATE TABLE store_master (store_id INT PRIMARY KEY);\nINSERT INTO store_master VALUES (1),(2);\nCREATE TABLE quarterly_reports (store_id INT, report_year INT, quarter_no INT, revenue NUMERIC);\nINSERT INTO quarterly_reports VALUES (1,2026,2,120),(1,2026,4,231),(1,2025,2,60);"
  },
  {
    "id": "sql-q38",
    "topicId": "sql-dates",
    "sourceLabel": "SQL PDF \u00b7 Q38",
    "title": "At least 3 consecutive active days",
    "difficulty": "Hard",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "Return every maximal streak of >= 3 consecutive calendar days per user: user_id, start_date, end_date, streak_days. Multiple events on one day count as 1 active day.",
    "notes": [
      "User 1 has two events on Feb 1 \u2014 deduplicate dates BEFORE numbering!"
    ],
    "tables": [
      {
        "name": "daily_activity",
        "columns": [
          "event_id",
          "user_id",
          "active_at"
        ],
        "rows": [
          [
            1,
            1,
            "2026-02-01 09:00:00"
          ],
          [
            2,
            1,
            "2026-02-01 18:00:00"
          ],
          [
            3,
            1,
            "2026-02-02 10:00:00"
          ],
          [
            4,
            1,
            "2026-02-03 11:00:00"
          ],
          [
            5,
            1,
            "2026-02-05 10:00:00"
          ],
          [
            6,
            1,
            "2026-02-06 10:00:00"
          ],
          [
            7,
            2,
            "2026-02-01 10:00:00"
          ],
          [
            8,
            2,
            "2026-02-02 10:00:00"
          ],
          [
            9,
            2,
            "2026-02-04 10:00:00"
          ],
          [
            10,
            2,
            "2026-02-05 10:00:00"
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE daily_activity (event_id INT PRIMARY KEY, user_id INT, active_at TIMESTAMP);\nINSERT INTO daily_activity VALUES\n (1,1,'2026-02-01 09:00:00'),(2,1,'2026-02-01 18:00:00'),(3,1,'2026-02-02 10:00:00'),(4,1,'2026-02-03 11:00:00'),\n (5,1,'2026-02-05 10:00:00'),(6,1,'2026-02-06 10:00:00'),\n (7,2,'2026-02-01 10:00:00'),(8,2,'2026-02-02 10:00:00'),(9,2,'2026-02-04 10:00:00'),(10,2,'2026-02-05 10:00:00');\n",
    "expectedResult": {
      "fields": [
        "user_id",
        "start_date",
        "end_date",
        "streak_days"
      ],
      "rows": [
        [
          1,
          "2026-02-01",
          "2026-02-03",
          3
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "Deduplicate (user_id, active_at::date) first.",
      "Gaps-and-islands trick: on consecutive dates, day - ROW_NUMBER()::integer stays constant!"
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "Feb 1 - 1 = Jan 31, Feb 2 - 2 = Jan 31, Feb 3 - 3 = Jan 31 \u2192 same island (3 days)."
      ]
    },
    "hiddenSetupSql": "\nCREATE TABLE daily_activity (event_id INT PRIMARY KEY, user_id INT, active_at TIMESTAMP);\nINSERT INTO daily_activity VALUES\n (1,2,'2026-02-01 09:00:00'),(2,2,'2026-02-01 18:00:00'),(3,2,'2026-02-02 10:00:00'),(4,1,'2026-02-03 11:00:00'),\n (5,1,'2026-02-05 10:00:00'),(6,1,'2026-02-06 10:00:00'),\n (7,2,'2026-02-01 10:00:00'),(8,2,'2026-02-02 10:00:00'),(9,3,'2026-02-04 10:00:00'),(10,3,'2026-02-05 10:00:00');"
  },
  {
    "id": "sql-q39",
    "topicId": "sql-dates",
    "sourceLabel": "SQL PDF \u00b7 Q39",
    "title": "Longest activity streak per user",
    "difficulty": "Hard",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "Using the same daily_activity table, return each active user's longest consecutive-day streak: user_id, start_date, end_date, streak_days. Tie-break: earliest start_date.",
    "notes": [
      "User 2 has two 2-day streaks (Feb 1\u20132 and Feb 4\u20135) \u2192 pick earliest (Feb 1\u20132)."
    ],
    "tables": [
      {
        "name": "daily_activity",
        "columns": [
          "event_id",
          "user_id",
          "active_at"
        ],
        "rows": [
          [
            1,
            1,
            "2026-02-01 09:00:00"
          ],
          [
            2,
            1,
            "2026-02-01 18:00:00"
          ],
          [
            3,
            1,
            "2026-02-02 10:00:00"
          ],
          [
            4,
            1,
            "2026-02-03 11:00:00"
          ],
          [
            5,
            1,
            "2026-02-05 10:00:00"
          ],
          [
            6,
            1,
            "2026-02-06 10:00:00"
          ],
          [
            7,
            2,
            "2026-02-01 10:00:00"
          ],
          [
            8,
            2,
            "2026-02-02 10:00:00"
          ],
          [
            9,
            2,
            "2026-02-04 10:00:00"
          ],
          [
            10,
            2,
            "2026-02-05 10:00:00"
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE daily_activity (event_id INT PRIMARY KEY, user_id INT, active_at TIMESTAMP);\nINSERT INTO daily_activity VALUES\n (1,1,'2026-02-01 09:00:00'),(2,1,'2026-02-01 18:00:00'),(3,1,'2026-02-02 10:00:00'),(4,1,'2026-02-03 11:00:00'),\n (5,1,'2026-02-05 10:00:00'),(6,1,'2026-02-06 10:00:00'),\n (7,2,'2026-02-01 10:00:00'),(8,2,'2026-02-02 10:00:00'),(9,2,'2026-02-04 10:00:00'),(10,2,'2026-02-05 10:00:00');\n",
    "expectedResult": {
      "fields": [
        "user_id",
        "start_date",
        "end_date",
        "streak_days"
      ],
      "rows": [
        [
          1,
          "2026-02-01",
          "2026-02-03",
          3
        ],
        [
          2,
          "2026-02-01",
          "2026-02-02",
          2
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "Build all streaks first (just like Q38), without filtering >= 3.",
      "Rank streaks with ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY streak_days DESC, start_date) = 1."
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "Build maximal streaks first, then pick top 1 per user with earliest start_date tie-breaker."
      ]
    },
    "hiddenSetupSql": "\nCREATE TABLE daily_activity (event_id INT PRIMARY KEY, user_id INT, active_at TIMESTAMP);\nINSERT INTO daily_activity VALUES\n (1,2,'2026-02-01 09:00:00'),(2,2,'2026-02-01 18:00:00'),(3,2,'2026-02-02 10:00:00'),(4,1,'2026-02-03 11:00:00'),\n (5,2,'2026-02-05 10:00:00'),(6,1,'2026-02-06 10:00:00'),\n (7,2,'2026-02-01 10:00:00'),(8,3,'2026-02-02 10:00:00'),(9,3,'2026-02-04 10:00:00'),(10,3,'2026-02-05 10:00:00');"
  },
  {
    "id": "sql-q40",
    "topicId": "sql-dates",
    "sourceLabel": "SQL PDF \u00b7 Q40",
    "title": "Session assignment (30-minute rule)",
    "difficulty": "Hard",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "Assign sequential session_number per user (user_id, event_id, event_at, session_number). Start a new session for the first event OR gap strictly > 30 minutes. Exactly 30 minutes stays in the same session. Midnight is NOT a boundary.",
    "notes": [
      "23:45 \u2192 00:15 is EXACTLY 30 min (same session 1!). 00:15 \u2192 00:46 is 31 min (session 2!)."
    ],
    "tables": [
      {
        "name": "interaction_events",
        "columns": [
          "event_id",
          "user_id",
          "event_at"
        ],
        "rows": [
          [
            1,
            1,
            "2026-02-01 23:45:00"
          ],
          [
            2,
            1,
            "2026-02-02 00:15:00"
          ],
          [
            3,
            1,
            "2026-02-02 00:46:00"
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE interaction_events (event_id INT PRIMARY KEY, user_id INT, event_at TIMESTAMP);\nINSERT INTO interaction_events VALUES\n (1,1,'2026-02-01 23:45:00'),\n (2,1,'2026-02-02 00:15:00'),\n (3,1,'2026-02-02 00:46:00');\n",
    "expectedResult": {
      "fields": [
        "user_id",
        "event_id",
        "event_at",
        "session_number"
      ],
      "rows": [
        [
          1,
          1,
          "2026-02-01 23:45:00",
          1
        ],
        [
          1,
          2,
          "2026-02-02 00:15:00",
          1
        ],
        [
          1,
          3,
          "2026-02-02 00:46:00",
          2
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "Use LAG(event_at) to flag starts_session = 1 when prev_at IS NULL OR event_at - prev_at > INTERVAL '30 minutes'.",
      "Running SUM(starts_session) gives session_number."
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "Flags [1, 0, 1] \u2192 running SUM [1, 1, 2]."
      ]
    },
    "hiddenSetupSql": "\nCREATE TABLE interaction_events (event_id INT PRIMARY KEY, user_id INT, event_at TIMESTAMP);\nINSERT INTO interaction_events VALUES\n (1,2,'2026-02-01 23:45:00'),\n (2,2,'2026-02-02 00:15:00'),\n (3,2,'2026-02-02 00:46:00');"
  },
  {
    "id": "sql-q41",
    "topicId": "sql-dates",
    "sourceLabel": "SQL PDF \u00b7 Q41",
    "title": "Office span vs productive minutes",
    "difficulty": "Medium",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "For each employee and date, return employee_id, work_date, office_minutes (first in to last out), productive_minutes (sum of in-to-out pairs), and break_minutes.",
    "notes": [
      "09:00\u201317:00 = 480 min span; 180 + 240 = 420 min productive; 60 min break."
    ],
    "tables": [
      {
        "name": "door_events",
        "columns": [
          "event_id",
          "employee_id",
          "event_at",
          "direction"
        ],
        "rows": [
          [
            1,
            1,
            "2026-02-01 09:00:00",
            "in"
          ],
          [
            2,
            1,
            "2026-02-01 12:00:00",
            "out"
          ],
          [
            3,
            1,
            "2026-02-01 13:00:00",
            "in"
          ],
          [
            4,
            1,
            "2026-02-01 17:00:00",
            "out"
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE door_events (event_id INT PRIMARY KEY, employee_id INT, event_at TIMESTAMP, direction TEXT);\nINSERT INTO door_events VALUES\n (1,1,'2026-02-01 09:00:00','in'),\n (2,1,'2026-02-01 12:00:00','out'),\n (3,1,'2026-02-01 13:00:00','in'),\n (4,1,'2026-02-01 17:00:00','out');\n",
    "expectedResult": {
      "fields": [
        "employee_id",
        "work_date",
        "office_minutes",
        "productive_minutes",
        "break_minutes"
      ],
      "rows": [
        [
          1,
          "2026-02-01",
          480.0,
          420.0,
          60.0
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "Pair each swipe with LEAD(event_at) and LEAD(direction).",
      "Sum duration only where direction = 'in' AND next_direction = 'out'."
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "office_minutes = MAX - MIN. break_minutes = office_minutes - productive_minutes."
      ]
    },
    "hiddenSetupSql": "\nCREATE TABLE door_events (event_id INT PRIMARY KEY, employee_id INT, event_at TIMESTAMP, direction TEXT);\nINSERT INTO door_events VALUES\n (1,1,'2026-02-01 09:00:00','in'),\n (2,2,'2026-02-01 12:00:00','out'),\n (3,2,'2026-02-01 13:00:00','in'),\n (4,1,'2026-02-01 17:00:00','out');"
  },
  {
    "id": "sql-q42",
    "topicId": "sql-dates",
    "sourceLabel": "SQL PDF \u00b7 Q42",
    "title": "Delivery deadlines across month boundary",
    "difficulty": "Medium",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "Parcels are due 72 hours after placed_at. As of 2026-03-05 12:00:00, return order_id, due_at, is_late (boolean), hours_late (0 if on-time/early). Use snapshot for NULL delivered_at.",
    "notes": [
      "Exact 72h delivery (order 1) is ON TIME (is_late = false, hours_late = 0)."
    ],
    "tables": [
      {
        "name": "parcel_orders",
        "columns": [
          "order_id",
          "placed_at",
          "delivered_at"
        ],
        "rows": [
          [
            1,
            "2026-02-27 12:00:00",
            "2026-03-02 12:00:00"
          ],
          [
            2,
            "2026-03-01 12:00:00",
            "2026-03-05 00:00:00"
          ],
          [
            3,
            "2026-03-01 12:00:00",
            null
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE parcel_orders (order_id INT PRIMARY KEY, placed_at TIMESTAMP, delivered_at TIMESTAMP);\nINSERT INTO parcel_orders VALUES\n (1,'2026-02-27 12:00:00','2026-03-02 12:00:00'),\n (2,'2026-03-01 12:00:00','2026-03-05 00:00:00'),\n (3,'2026-03-01 12:00:00',NULL);\n",
    "expectedResult": {
      "fields": [
        "order_id",
        "due_at",
        "is_late",
        "hours_late"
      ],
      "rows": [
        [
          1,
          "2026-03-02 12:00:00",
          false,
          0.0
        ],
        [
          2,
          "2026-03-04 12:00:00",
          true,
          12.0
        ],
        [
          3,
          "2026-03-04 12:00:00",
          true,
          24.0
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "Use placed_at + INTERVAL '72 hours' and COALESCE(delivered_at, snapshot).",
      "Use GREATEST(0, EXTRACT(EPOCH FROM (assessed_at - due_at))/3600.0)."
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "Feb 27 + 72h naturally crosses into Mar 2 (non-leap year 2026 has 28 days in Feb)."
      ]
    },
    "hiddenSetupSql": "\nCREATE TABLE parcel_orders (order_id INT PRIMARY KEY, placed_at TIMESTAMP, delivered_at TIMESTAMP);\nINSERT INTO parcel_orders VALUES\n (1,'2026-02-27 12:00:00','2026-03-02 12:00:00'),\n (2,'2026-03-01 12:00:00','2026-03-05 00:00:00'),\n (3,'2026-03-01 12:00:00',NULL);"
  },
  {
    "id": "sql-q43",
    "topicId": "sql-dates",
    "sourceLabel": "SQL PDF \u00b7 Q43",
    "title": "First purchase within 30 days of signup",
    "difficulty": "Medium",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "For every user in registrations, return user_id and first_purchase_at for the first completed order in [signed_up_at, signed_up_at + 30 days). Keep non-converters as NULL.",
    "notes": [
      "Order at signup (user 1) COUNTS. Order at EXACTLY +30 days (user 2) is EXCLUDED!"
    ],
    "tables": [
      {
        "name": "registrations",
        "columns": [
          "user_id",
          "signed_up_at"
        ],
        "rows": [
          [
            1,
            "2026-01-01 00:00:00"
          ],
          [
            2,
            "2026-01-01 00:00:00"
          ],
          [
            3,
            "2026-01-01 00:00:00"
          ]
        ]
      },
      {
        "name": "checkout_orders",
        "columns": [
          "order_id",
          "user_id",
          "ordered_at",
          "status"
        ],
        "rows": [
          [
            1,
            1,
            "2026-01-01 00:00:00",
            "completed"
          ],
          [
            2,
            2,
            "2026-01-31 00:00:00",
            "completed"
          ],
          [
            3,
            3,
            "2026-01-10 00:00:00",
            "cancelled"
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE registrations (user_id INT PRIMARY KEY, signed_up_at TIMESTAMP);\nINSERT INTO registrations VALUES (1,'2026-01-01 00:00:00'),(2,'2026-01-01 00:00:00'),(3,'2026-01-01 00:00:00');\nCREATE TABLE checkout_orders (order_id INT PRIMARY KEY, user_id INT, ordered_at TIMESTAMP, status TEXT);\nINSERT INTO checkout_orders VALUES (1,1,'2026-01-01 00:00:00','completed'),(2,2,'2026-01-31 00:00:00','completed'),(3,3,'2026-01-10 00:00:00','cancelled');\n",
    "expectedResult": {
      "fields": [
        "user_id",
        "first_purchase_at"
      ],
      "rows": [
        [
          1,
          "2026-01-01 00:00:00"
        ],
        [
          2,
          null
        ],
        [
          3,
          null
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "Put status and date conditions INSIDE the LEFT JOIN ON clause.",
      "Use MIN(o.ordered_at) grouped by u.user_id."
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "Half-open range >= signup AND < signup + 30 days excludes exact 30-day boundary."
      ]
    },
    "hiddenSetupSql": "\nCREATE TABLE registrations (user_id INT PRIMARY KEY, signed_up_at TIMESTAMP);\nINSERT INTO registrations VALUES (1,'2026-01-01 00:00:00'),(2,'2026-01-01 00:00:00'),(3,'2026-01-01 00:00:00');\nCREATE TABLE checkout_orders (order_id INT PRIMARY KEY, user_id INT, ordered_at TIMESTAMP, status TEXT);\nINSERT INTO checkout_orders VALUES (1,2,'2026-01-01 00:00:00','completed'),(2,3,'2026-01-31 00:00:00','completed'),(3,3,'2026-01-10 00:00:00','cancelled');"
  },
  {
    "id": "sql-q44",
    "topicId": "sql-behaviour",
    "sourceLabel": "SQL PDF \u00b7 Q44",
    "title": "First-order offer cohorts & repeat purchase",
    "difficulty": "Hard",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "Using completed orders before 2026-03-01, group buyers by whether their FIRST order used an offer. Return first_order_offer, cohort_users, repeat_users, avg_hours_to_second.",
    "notes": [
      "Buyer 1 (first=Dec 10, second=Feb 20 = 1728h, offer=1). Buyer 2 (first=Jan 5, second=Jan 6 = 24h, offer=1). Buyer 3 (no 2nd completed, offer=0)."
    ],
    "tables": [
      {
        "name": "buyer_orders",
        "columns": [
          "order_id",
          "buyer_id",
          "ordered_at",
          "status",
          "amount",
          "offer_used"
        ],
        "rows": [
          [
            1,
            1,
            "2025-12-10 10:00:00",
            "completed",
            100,
            1
          ],
          [
            2,
            2,
            "2026-01-05 10:00:00",
            "completed",
            200,
            1
          ],
          [
            3,
            2,
            "2026-01-06 10:00:00",
            "completed",
            150,
            0
          ],
          [
            4,
            2,
            "2026-02-10 10:00:00",
            "completed",
            180,
            0
          ],
          [
            5,
            3,
            "2026-01-15 10:00:00",
            "completed",
            300,
            0
          ],
          [
            6,
            1,
            "2026-02-20 10:00:00",
            "completed",
            250,
            0
          ],
          [
            7,
            3,
            "2026-02-25 10:00:00",
            "cancelled",
            100,
            0
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE buyer_orders (order_id INT PRIMARY KEY, buyer_id INT, ordered_at TIMESTAMP, status TEXT, amount NUMERIC, offer_used INT);\nINSERT INTO buyer_orders VALUES\n (1,1,'2025-12-10 10:00:00','completed',100,1),\n (2,2,'2026-01-05 10:00:00','completed',200,1),\n (3,2,'2026-01-06 10:00:00','completed',150,0),\n (4,2,'2026-02-10 10:00:00','completed',180,0),\n (5,3,'2026-01-15 10:00:00','completed',300,0),\n (6,1,'2026-02-20 10:00:00','completed',250,0),\n (7,3,'2026-02-25 10:00:00','cancelled',100,0);\n",
    "expectedResult": {
      "fields": [
        "first_order_offer",
        "cohort_users",
        "repeat_users",
        "avg_hours_to_second"
      ],
      "rows": [
        [
          0,
          1,
          0,
          null
        ],
        [
          1,
          2,
          2,
          876.0
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "Use ROW_NUMBER() = 1 to pick each buyer's first order, and LEAD(ordered_at) to grab their second.",
      "COUNT(next_at) counts repeaters; AVG ignores NULLs."
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "(1728 + 24) / 2 = 876.0 hours avg to 2nd order for offer=1 cohort."
      ]
    },
    "hiddenSetupSql": "\nCREATE TABLE buyer_orders (order_id INT PRIMARY KEY, buyer_id INT, ordered_at TIMESTAMP, status TEXT, amount NUMERIC, offer_used INT);\nINSERT INTO buyer_orders VALUES\n (1,2,'2025-12-10 10:00:00','completed',120,2),\n (2,3,'2026-01-05 10:00:00','completed',237,2),\n (3,3,'2026-01-06 10:00:00','completed',178,0),\n (4,3,'2026-02-10 10:00:00','completed',209,0),\n (5,4,'2026-01-15 10:00:00','completed',349,0),\n (6,2,'2026-02-20 10:00:00','completed',290,0),\n (7,4,'2026-02-25 10:00:00','cancelled',121,0);"
  },
  {
    "id": "sql-q45",
    "topicId": "sql-behaviour",
    "sourceLabel": "SQL PDF \u00b7 Q45",
    "title": "Next-month retention for Jan 2026 cohort",
    "difficulty": "Medium",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "Find buyers whose FIRST completed purchase (across ALL history!) was in Jan 2026. Return cohort_users, retained_users (completed Feb 2026 order), and retention_pct.",
    "notes": [
      "Buyer 1 first bought in Dec 2025 \u2192 NOT in Jan cohort! Cohort is buyers 2 & 3 only."
    ],
    "tables": [
      {
        "name": "buyer_orders",
        "columns": [
          "order_id",
          "buyer_id",
          "ordered_at",
          "status",
          "amount",
          "offer_used"
        ],
        "rows": [
          [
            1,
            1,
            "2025-12-10 10:00:00",
            "completed",
            100,
            1
          ],
          [
            2,
            2,
            "2026-01-05 10:00:00",
            "completed",
            200,
            1
          ],
          [
            3,
            2,
            "2026-01-06 10:00:00",
            "completed",
            150,
            0
          ],
          [
            4,
            2,
            "2026-02-10 10:00:00",
            "completed",
            180,
            0
          ],
          [
            5,
            3,
            "2026-01-15 10:00:00",
            "completed",
            300,
            0
          ],
          [
            6,
            1,
            "2026-02-20 10:00:00",
            "completed",
            250,
            0
          ],
          [
            7,
            3,
            "2026-02-25 10:00:00",
            "cancelled",
            100,
            0
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE buyer_orders (order_id INT PRIMARY KEY, buyer_id INT, ordered_at TIMESTAMP, status TEXT, amount NUMERIC, offer_used INT);\nINSERT INTO buyer_orders VALUES\n (1,1,'2025-12-10 10:00:00','completed',100,1),\n (2,2,'2026-01-05 10:00:00','completed',200,1),\n (3,2,'2026-01-06 10:00:00','completed',150,0),\n (4,2,'2026-02-10 10:00:00','completed',180,0),\n (5,3,'2026-01-15 10:00:00','completed',300,0),\n (6,1,'2026-02-20 10:00:00','completed',250,0),\n (7,3,'2026-02-25 10:00:00','cancelled',100,0);\n",
    "expectedResult": {
      "fields": [
        "cohort_users",
        "retained_users",
        "retention_pct"
      ],
      "rows": [
        [
          2,
          1,
          50.0
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "Calculate MIN(ordered_at) across ALL completed history first, THEN filter to Jan 2026.",
      "Use EXISTS to check for any completed Feb 2026 order."
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "Cohort = {2, 3}. Only buyer 2 completed an order in Feb \u2192 1/2 = 50%."
      ]
    },
    "hiddenSetupSql": "\nCREATE TABLE buyer_orders (order_id INT PRIMARY KEY, buyer_id INT, ordered_at TIMESTAMP, status TEXT, amount NUMERIC, offer_used INT);\nINSERT INTO buyer_orders VALUES\n (1,1,'2025-12-10 10:00:00','completed',117,1),\n (2,2,'2026-01-05 10:00:00','completed',233,2),\n (3,2,'2026-01-06 10:00:00','completed',179,0),\n (4,2,'2026-02-10 10:00:00','completed',209,0),\n (5,3,'2026-01-15 10:00:00','completed',348,0),\n (6,1,'2026-02-20 10:00:00','completed',293,0),\n (7,4,'2026-02-25 10:00:00','cancelled',120,0);"
  },
  {
    "id": "sql-q46",
    "topicId": "sql-behaviour",
    "sourceLabel": "SQL PDF \u00b7 Q46",
    "title": "New, retained & reactivated monthly buyers",
    "difficulty": "Hard",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "For Jan\u2013Feb 2026, classify distinct buyers as new (first completed month), retained (active prior month), or reactivated (returned after a gap). Return month_start, new_buyers, retained_buyers, reactivated.",
    "notes": [
      "Buyer 1 bought Dec 2025, skipped Jan 2026, bought Feb 2026 \u2192 REACTIVATED in Feb!"
    ],
    "tables": [
      {
        "name": "buyer_orders",
        "columns": [
          "order_id",
          "buyer_id",
          "ordered_at",
          "status",
          "amount",
          "offer_used"
        ],
        "rows": [
          [
            1,
            1,
            "2025-12-10 10:00:00",
            "completed",
            100,
            1
          ],
          [
            2,
            2,
            "2026-01-05 10:00:00",
            "completed",
            200,
            1
          ],
          [
            3,
            2,
            "2026-01-06 10:00:00",
            "completed",
            150,
            0
          ],
          [
            4,
            2,
            "2026-02-10 10:00:00",
            "completed",
            180,
            0
          ],
          [
            5,
            3,
            "2026-01-15 10:00:00",
            "completed",
            300,
            0
          ],
          [
            6,
            1,
            "2026-02-20 10:00:00",
            "completed",
            250,
            0
          ],
          [
            7,
            3,
            "2026-02-25 10:00:00",
            "cancelled",
            100,
            0
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE buyer_orders (order_id INT PRIMARY KEY, buyer_id INT, ordered_at TIMESTAMP, status TEXT, amount NUMERIC, offer_used INT);\nINSERT INTO buyer_orders VALUES\n (1,1,'2025-12-10 10:00:00','completed',100,1),\n (2,2,'2026-01-05 10:00:00','completed',200,1),\n (3,2,'2026-01-06 10:00:00','completed',150,0),\n (4,2,'2026-02-10 10:00:00','completed',180,0),\n (5,3,'2026-01-15 10:00:00','completed',300,0),\n (6,1,'2026-02-20 10:00:00','completed',250,0),\n (7,3,'2026-02-25 10:00:00','cancelled',100,0);\n",
    "expectedResult": {
      "fields": [
        "month_start",
        "new_buyers",
        "retained_buyers",
        "reactivated"
      ],
      "rows": [
        [
          "2026-01-01",
          2,
          0,
          0
        ],
        [
          "2026-02-01",
          0,
          1,
          1
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "Deduplicate (buyer_id, DATE_TRUNC('month', ordered_at)::date) first.",
      "Compare month_start to MIN(month_start) and LAG(month_start)."
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "Jan: buyers 2,3 are new. Feb: buyer 2 is retained (active Jan), buyer 1 is reactivated (gap!)."
      ]
    },
    "hiddenSetupSql": "\nCREATE TABLE buyer_orders (order_id INT PRIMARY KEY, buyer_id INT, ordered_at TIMESTAMP, status TEXT, amount NUMERIC, offer_used INT);\nINSERT INTO buyer_orders VALUES\n (1,2,'2025-12-10 10:00:00','completed',118,2),\n (2,3,'2026-01-05 10:00:00','completed',235,1),\n (3,3,'2026-01-06 10:00:00','completed',174,0),\n (4,2,'2026-02-10 10:00:00','completed',211,0),\n (5,3,'2026-01-15 10:00:00','completed',346,0),\n (6,2,'2026-02-20 10:00:00','completed',295,0),\n (7,4,'2026-02-25 10:00:00','cancelled',118,0);"
  },
  {
    "id": "sql-q47",
    "topicId": "sql-behaviour",
    "sourceLabel": "SQL PDF \u00b7 Q47",
    "title": "Ordered 24-hour conversion funnel",
    "difficulty": "Hard",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "Anchor users at first view on 2026-02-10. Cart must be strictly after view, purchase strictly after cart; both <= anchor + 24h. Return view_users, cart_users, purchase_users, view_to_cart_pct, cart_to_purchase_pct.",
    "notes": [
      "User 1 purchase is EXACTLY +24h (counts!). User 2 purchase is +24h 01s (excluded!)."
    ],
    "tables": [
      {
        "name": "journey_events",
        "columns": [
          "event_id",
          "user_id",
          "event_at",
          "event_type"
        ],
        "rows": [
          [
            1,
            1,
            "2026-02-10 10:00:00",
            "view"
          ],
          [
            2,
            1,
            "2026-02-10 11:00:00",
            "cart"
          ],
          [
            3,
            1,
            "2026-02-11 10:00:00",
            "purchase"
          ],
          [
            4,
            2,
            "2026-02-10 10:00:00",
            "view"
          ],
          [
            5,
            2,
            "2026-02-10 12:00:00",
            "cart"
          ],
          [
            6,
            2,
            "2026-02-11 10:00:01",
            "purchase"
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE journey_events (event_id INT PRIMARY KEY, user_id INT, event_at TIMESTAMP, event_type TEXT);\nINSERT INTO journey_events VALUES\n (1,1,'2026-02-10 10:00:00','view'),\n (2,1,'2026-02-10 11:00:00','cart'),\n (3,1,'2026-02-11 10:00:00','purchase'),\n (4,2,'2026-02-10 10:00:00','view'),\n (5,2,'2026-02-10 12:00:00','cart'),\n (6,2,'2026-02-11 10:00:01','purchase');\n",
    "expectedResult": {
      "fields": [
        "view_users",
        "cart_users",
        "purchase_users",
        "view_to_cart_pct",
        "cart_to_purchase_pct"
      ],
      "rows": [
        [
          2,
          2,
          1,
          100.0,
          50.0
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "Keep one row per user at each stage (views \u2192 carts \u2192 purchases) using MIN(event_at).",
      "Both carts and purchases check <= view_at + INTERVAL '24 hours'."
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "Always measure the 24h deadline from the original VIEW anchor, not from the cart time."
      ]
    },
    "hiddenSetupSql": "\nCREATE TABLE journey_events (event_id INT PRIMARY KEY, user_id INT, event_at TIMESTAMP, event_type TEXT);\nINSERT INTO journey_events VALUES\n (1,2,'2026-02-10 10:00:00','view'),\n (2,2,'2026-02-10 11:00:00','cart'),\n (3,2,'2026-02-11 10:00:00','purchase'),\n (4,2,'2026-02-10 10:00:00','view'),\n (5,2,'2026-02-10 12:00:00','cart'),\n (6,3,'2026-02-11 10:00:01','purchase');"
  },
  {
    "id": "sql-q48",
    "topicId": "sql-behaviour",
    "sourceLabel": "SQL PDF \u00b7 Q48",
    "title": "Membership status at purchase time",
    "difficulty": "Medium",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "Classify completed Jan\u2013Feb 2026 orders as member or non_member AT PURCHASE TIME ([valid_from, valid_to)). Return member_status, orders, offer_orders, offer_usage_pct.",
    "notes": [
      "Buyer 2 was a member in Jan (order 2,3) but NOT Feb 10 (order 4)!"
    ],
    "tables": [
      {
        "name": "buyer_orders",
        "columns": [
          "order_id",
          "buyer_id",
          "ordered_at",
          "status",
          "amount",
          "offer_used"
        ],
        "rows": [
          [
            1,
            1,
            "2025-12-10 10:00:00",
            "completed",
            100,
            1
          ],
          [
            2,
            2,
            "2026-01-05 10:00:00",
            "completed",
            200,
            1
          ],
          [
            3,
            2,
            "2026-01-06 10:00:00",
            "completed",
            150,
            0
          ],
          [
            4,
            2,
            "2026-02-10 10:00:00",
            "completed",
            180,
            0
          ],
          [
            5,
            3,
            "2026-01-15 10:00:00",
            "completed",
            300,
            0
          ],
          [
            6,
            1,
            "2026-02-20 10:00:00",
            "completed",
            250,
            0
          ],
          [
            7,
            3,
            "2026-02-25 10:00:00",
            "cancelled",
            100,
            0
          ]
        ]
      },
      {
        "name": "buyer_memberships",
        "columns": [
          "membership_id",
          "buyer_id",
          "valid_from",
          "valid_to"
        ],
        "rows": [
          [
            1,
            2,
            "2026-01-01 00:00:00",
            "2026-02-01 00:00:00"
          ],
          [
            2,
            1,
            "2026-02-01 00:00:00",
            null
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE buyer_orders (order_id INT PRIMARY KEY, buyer_id INT, ordered_at TIMESTAMP, status TEXT, amount NUMERIC, offer_used INT);\nINSERT INTO buyer_orders VALUES\n (1,1,'2025-12-10 10:00:00','completed',100,1),\n (2,2,'2026-01-05 10:00:00','completed',200,1),\n (3,2,'2026-01-06 10:00:00','completed',150,0),\n (4,2,'2026-02-10 10:00:00','completed',180,0),\n (5,3,'2026-01-15 10:00:00','completed',300,0),\n (6,1,'2026-02-20 10:00:00','completed',250,0),\n (7,3,'2026-02-25 10:00:00','cancelled',100,0);\n\nCREATE TABLE buyer_memberships (membership_id INT PRIMARY KEY, buyer_id INT, valid_from TIMESTAMP, valid_to TIMESTAMP);\nINSERT INTO buyer_memberships VALUES (1,2,'2026-01-01 00:00:00','2026-02-01 00:00:00'),(2,1,'2026-02-01 00:00:00',NULL);\n",
    "expectedResult": {
      "fields": [
        "member_status",
        "orders",
        "offer_orders",
        "offer_usage_pct"
      ],
      "rows": [
        [
          "member",
          3,
          1,
          33.333333
        ],
        [
          "non_member",
          2,
          0,
          0.0
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "Use EXISTS checking o.ordered_at >= m.valid_from AND (o.ordered_at < m.valid_to OR m.valid_to IS NULL).",
      "Do not use current membership \u2014 check historical order timestamp!"
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "Member orders: 2 (offer=1), 3 (offer=0), 6 (offer=0) \u2192 1/3 = 33.33%. Non-member: 4, 5 \u2192 0/2 = 0%."
      ]
    },
    "hiddenSetupSql": "\nCREATE TABLE buyer_orders (order_id INT PRIMARY KEY, buyer_id INT, ordered_at TIMESTAMP, status TEXT, amount NUMERIC, offer_used INT);\nINSERT INTO buyer_orders VALUES\n (1,1,'2025-12-10 10:00:00','completed',121,2),\n (2,3,'2026-01-05 10:00:00','completed',236,2),\n (3,3,'2026-01-06 10:00:00','completed',173,0),\n (4,2,'2026-02-10 10:00:00','completed',214,0),\n (5,4,'2026-01-15 10:00:00','completed',349,0),\n (6,1,'2026-02-20 10:00:00','completed',292,0),\n (7,4,'2026-02-25 10:00:00','cancelled',121,0);\n\nCREATE TABLE buyer_memberships (membership_id INT PRIMARY KEY, buyer_id INT, valid_from TIMESTAMP, valid_to TIMESTAMP);\nINSERT INTO buyer_memberships VALUES (1,3,'2026-01-01 00:00:00','2026-02-01 00:00:00'),(2,2,'2026-02-01 00:00:00',NULL);"
  },
  {
    "id": "sql-q49",
    "topicId": "sql-behaviour",
    "sourceLabel": "SQL PDF \u00b7 Q49",
    "title": "Previously active, now dormant buyers",
    "difficulty": "Medium",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "As of 2026-03-01 00:00:00, find buyer_id with a completed purchase BEFORE the preceding 90-day window AND NO completed purchase inside it. Exclude never-purchased buyers (like 4).",
    "notes": [
      "Only buyer 1 qualifies!"
    ],
    "tables": [
      {
        "name": "buyer_master",
        "columns": [
          "buyer_id"
        ],
        "rows": [
          [
            1
          ],
          [
            2
          ],
          [
            3
          ],
          [
            4
          ]
        ]
      },
      {
        "name": "buyer_orders",
        "columns": [
          "order_id",
          "buyer_id",
          "ordered_at",
          "status"
        ],
        "rows": [
          [
            1,
            1,
            "2025-10-01 10:00:00",
            "completed"
          ],
          [
            2,
            2,
            "2025-10-01 10:00:00",
            "completed"
          ],
          [
            3,
            2,
            "2026-01-15 10:00:00",
            "completed"
          ],
          [
            4,
            3,
            "2026-01-15 10:00:00",
            "completed"
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE buyer_master (buyer_id INT PRIMARY KEY);\nINSERT INTO buyer_master VALUES (1),(2),(3),(4);\nCREATE TABLE buyer_orders (order_id INT PRIMARY KEY, buyer_id INT, ordered_at TIMESTAMP, status TEXT, amount NUMERIC, offer_used INT);\nINSERT INTO buyer_orders VALUES\n (1,1,'2025-10-01 10:00:00','completed',100,0),\n (2,2,'2025-10-01 10:00:00','completed',100,0),\n (3,2,'2026-01-15 10:00:00','completed',100,0),\n (4,3,'2026-01-15 10:00:00','completed',100,0);\n",
    "expectedResult": {
      "fields": [
        "buyer_id"
      ],
      "rows": [
        [
          1
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "Combine EXISTS (before snapshot - 90 days) AND NOT EXISTS (inside the 90-day window).",
      "Always ignore orders at or after the snapshot."
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "Buyer 4 has no history \u2192 excluded by EXISTS. Buyer 2 bought in Jan \u2192 excluded by NOT EXISTS."
      ]
    },
    "hiddenSetupSql": "\nCREATE TABLE buyer_master (buyer_id INT PRIMARY KEY);\nINSERT INTO buyer_master VALUES (1),(2),(3),(4);\nCREATE TABLE buyer_orders (order_id INT PRIMARY KEY, buyer_id INT, ordered_at TIMESTAMP, status TEXT, amount NUMERIC, offer_used INT);\nINSERT INTO buyer_orders VALUES\n (1,2,'2025-10-01 10:00:00','completed',117,0),\n (2,3,'2025-10-01 10:00:00','completed',121,0),\n (3,3,'2026-01-15 10:00:00','completed',116,0),\n (4,4,'2026-01-15 10:00:00','completed',116,0);"
  },
  {
    "id": "sql-q50",
    "topicId": "sql-behaviour",
    "sourceLabel": "SQL PDF \u00b7 Q50",
    "title": "Both required categories vs only one",
    "difficulty": "Medium",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "Among buyers who bought Tea or Bakery, return customer_id, segment (both / tea_only / bakery_only), and has_other_category (1 or 0). Ignore customer 3 (Coffee only).",
    "notes": [
      "Customer 2 bought Tea and Coffee \u2192 tea_only with has_other_category = 1."
    ],
    "tables": [
      {
        "name": "product_catalogue",
        "columns": [
          "product_id",
          "category"
        ],
        "rows": [
          [
            1,
            "Tea"
          ],
          [
            2,
            "Bakery"
          ],
          [
            3,
            "Coffee"
          ]
        ]
      },
      {
        "name": "customer_purchases",
        "columns": [
          "purchase_id",
          "customer_id",
          "product_id"
        ],
        "rows": [
          [
            1,
            1,
            1
          ],
          [
            2,
            1,
            2
          ],
          [
            3,
            2,
            1
          ],
          [
            4,
            2,
            3
          ],
          [
            5,
            3,
            3
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE product_catalogue (product_id INT PRIMARY KEY, category TEXT);\nINSERT INTO product_catalogue VALUES (1,'Tea'),(2,'Bakery'),(3,'Coffee');\nCREATE TABLE customer_purchases (purchase_id INT PRIMARY KEY, customer_id INT, product_id INT);\nINSERT INTO customer_purchases VALUES (1,1,1),(2,1,2),(3,2,1),(4,2,3),(5,3,3);\n",
    "expectedResult": {
      "fields": [
        "customer_id",
        "segment",
        "has_other_category"
      ],
      "rows": [
        [
          1,
          "both",
          0
        ],
        [
          2,
          "tea_only",
          1
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "Build 0/1 flags per customer using MAX(CASE WHEN ... THEN 1 ELSE 0 END).",
      "Filter WHERE tea = 1 OR bakery = 1."
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "MAX(CASE...) ignores duplicate purchases of the same category cleanly."
      ]
    },
    "hiddenSetupSql": "\nCREATE TABLE product_catalogue (product_id INT PRIMARY KEY, category TEXT);\nINSERT INTO product_catalogue VALUES (1,'Tea'),(2,'Bakery'),(3,'Coffee');\nCREATE TABLE customer_purchases (purchase_id INT PRIMARY KEY, customer_id INT, product_id INT);\nINSERT INTO customer_purchases VALUES (1,1,1),(2,2,2),(3,3,2),(4,3,4),(5,4,4);"
  },
  {
    "id": "sql-q51",
    "topicId": "sql-behaviour",
    "sourceLabel": "SQL PDF \u00b7 Q51",
    "title": "Purchased EVERY required product (Relational Division)",
    "difficulty": "Hard",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "Return customer_id of customers who purchased EVERY product in required_products at least once. Other products are allowed. Do NOT hardcode product IDs!",
    "notes": [
      "Customer 2 bought product 10 TWICE (missing 20) \u2192 must NOT pass!"
    ],
    "tables": [
      {
        "name": "customers",
        "columns": [
          "customer_id"
        ],
        "rows": [
          [
            1
          ],
          [
            2
          ],
          [
            3
          ]
        ]
      },
      {
        "name": "required_products",
        "columns": [
          "product_id"
        ],
        "rows": [
          [
            10
          ],
          [
            20
          ]
        ]
      },
      {
        "name": "completed_items",
        "columns": [
          "item_id",
          "customer_id",
          "product_id"
        ],
        "rows": [
          [
            1,
            1,
            10
          ],
          [
            2,
            1,
            20
          ],
          [
            3,
            1,
            99
          ],
          [
            4,
            2,
            10
          ],
          [
            5,
            2,
            10
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE customers (customer_id INT PRIMARY KEY);\nINSERT INTO customers VALUES (1),(2),(3);\nCREATE TABLE required_products (product_id INT PRIMARY KEY);\nINSERT INTO required_products VALUES (10),(20);\nCREATE TABLE completed_items (item_id INT PRIMARY KEY, customer_id INT, product_id INT);\nINSERT INTO completed_items VALUES (1,1,10),(2,1,20),(3,1,99),(4,2,10),(5,2,10);\n",
    "expectedResult": {
      "fields": [
        "customer_id"
      ],
      "rows": [
        [
          1
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "Double NOT EXISTS: \"there is NO required product that this customer failed to buy\".",
      "Alternative: COUNT(DISTINCT i.product_id) = (SELECT COUNT(*) FROM required_products)."
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "Only customer 1 bought both 10 and 20."
      ]
    },
    "hiddenSetupSql": "\nCREATE TABLE customers (customer_id INT PRIMARY KEY);\nINSERT INTO customers VALUES (1),(2),(3);\nCREATE TABLE required_products (product_id INT PRIMARY KEY);\nINSERT INTO required_products VALUES (10),(20);\nCREATE TABLE completed_items (item_id INT PRIMARY KEY, customer_id INT, product_id INT);\nINSERT INTO completed_items VALUES (1,2,15),(2,2,25),(3,2,118),(4,2,17),(5,3,14);"
  },
  {
    "id": "sql-q52",
    "topicId": "sql-behaviour",
    "sourceLabel": "SQL PDF \u00b7 Q52",
    "title": "Products frequently bought together (3+ baskets)",
    "difficulty": "Medium",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "Return product pairs (product_a, product_b, basket_count) appearing together in at least 3 distinct baskets. No self-pairs or mirrored pairs (product_a < product_b).",
    "notes": [
      "Basket 1 has product 1 on two lines \u2014 deduplicate (basket_id, product_id) first!"
    ],
    "tables": [
      {
        "name": "basket_lines",
        "columns": [
          "line_id",
          "basket_id",
          "product_id",
          "quantity"
        ],
        "rows": [
          [
            1,
            1,
            1,
            1
          ],
          [
            2,
            1,
            1,
            2
          ],
          [
            3,
            1,
            2,
            1
          ],
          [
            4,
            2,
            1,
            1
          ],
          [
            5,
            2,
            2,
            1
          ],
          [
            6,
            3,
            1,
            1
          ],
          [
            7,
            3,
            2,
            1
          ],
          [
            8,
            4,
            1,
            1
          ],
          [
            9,
            4,
            3,
            1
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE basket_lines (line_id INT PRIMARY KEY, basket_id INT, product_id INT, quantity INT);\nINSERT INTO basket_lines VALUES (1,1,1,1),(2,1,1,2),(3,1,2,1),(4,2,1,1),(5,2,2,1),(6,3,1,1),(7,3,2,1),(8,4,1,1),(9,4,3,1);\n",
    "expectedResult": {
      "fields": [
        "product_a",
        "product_b",
        "basket_count"
      ],
      "rows": [
        [
          1,
          2,
          3
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "SELECT DISTINCT basket_id, product_id in a CTE first.",
      "Self-join with AND a.product_id < b.product_id and HAVING COUNT(*) >= 3."
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "a < b guarantees (1,2) appears once and excludes (1,1) and (2,1)."
      ]
    },
    "hiddenSetupSql": "\nCREATE TABLE basket_lines (line_id INT PRIMARY KEY, basket_id INT, product_id INT, quantity INT);\nINSERT INTO basket_lines VALUES (1,1,2,2),(2,1,2,3),(3,2,3,2),(4,2,2,2),(5,3,2,1),(6,4,2,2),(7,4,2,1),(8,5,1,2),(9,4,3,2);"
  },
  {
    "id": "sql-q53",
    "topicId": "sql-behaviour",
    "sourceLabel": "SQL PDF \u00b7 Q53",
    "title": "New-product purchase after first purchase date",
    "difficulty": "Hard",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "Return user_id of users who buy a product on a later date (through 2026-02-28) that they did NOT buy on their very first purchase date.",
    "notes": [
      "User 1 bought 10 AND 20 on Day 1, then repeated 20 \u2192 excluded! Only user 2 qualifies."
    ],
    "tables": [
      {
        "name": "campaign_purchases",
        "columns": [
          "purchase_id",
          "user_id",
          "purchased_at",
          "product_id"
        ],
        "rows": [
          [
            1,
            1,
            "2026-02-01 10:00:00",
            10
          ],
          [
            2,
            1,
            "2026-02-01 15:00:00",
            20
          ],
          [
            3,
            1,
            "2026-02-05 10:00:00",
            20
          ],
          [
            4,
            2,
            "2026-02-01 10:00:00",
            10
          ],
          [
            5,
            2,
            "2026-02-05 10:00:00",
            30
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE campaign_purchases (purchase_id INT PRIMARY KEY, user_id INT, purchased_at TIMESTAMP, product_id INT);\nINSERT INTO campaign_purchases VALUES\n (1,1,'2026-02-01 10:00:00',10),(2,1,'2026-02-01 15:00:00',20),(3,1,'2026-02-05 10:00:00',20),\n (4,2,'2026-02-01 10:00:00',10),(5,2,'2026-02-05 10:00:00',30);\n",
    "expectedResult": {
      "fields": [
        "user_id"
      ],
      "rows": [
        [
          2
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "Find each user's first_day = MIN(purchased_at::date).",
      "Use NOT EXISTS against ALL products bought on first_day."
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "Exclude the ENTIRE set of first-day products, not just the first row."
      ]
    },
    "hiddenSetupSql": "\nCREATE TABLE campaign_purchases (purchase_id INT PRIMARY KEY, user_id INT, purchased_at TIMESTAMP, product_id INT);\nINSERT INTO campaign_purchases VALUES\n (1,2,'2026-02-01 10:00:00',14),(2,1,'2026-02-01 15:00:00',24),(3,2,'2026-02-05 10:00:00',26),\n (4,3,'2026-02-01 10:00:00',16),(5,2,'2026-02-05 10:00:00',41);"
  },
  {
    "id": "sql-q54a",
    "topicId": "sql-cleaning",
    "sourceLabel": "SQL PDF \u00b7 Q54",
    "title": "Duplicate customer IDs (Part A)",
    "difficulty": "Easy",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "Return duplicate customer_id groups (customer_id, rows_in_group) from customer_versions.",
    "notes": [
      "Only customer_id 1 appears more than once."
    ],
    "tables": [
      {
        "name": "customer_versions",
        "columns": [
          "row_id",
          "customer_id",
          "email",
          "city",
          "updated_at",
          "is_valid"
        ],
        "rows": [
          [
            1,
            1,
            " A@X.COM ",
            "Mumbai",
            "2026-02-01 10:00:00",
            true
          ],
          [
            2,
            1,
            "a@x.com",
            "Pune",
            "2026-02-02 10:00:00",
            false
          ],
          [
            3,
            2,
            "   ",
            "Delhi",
            "2026-02-01 10:00:00",
            true
          ],
          [
            4,
            3,
            null,
            "Goa",
            "2026-02-01 10:00:00",
            true
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE customer_versions (row_id INT PRIMARY KEY, customer_id INT, email TEXT, city TEXT, updated_at TIMESTAMP, is_valid BOOLEAN);\nINSERT INTO customer_versions VALUES\n (1,1,' A@X.COM ','Mumbai','2026-02-01 10:00:00',TRUE),\n (2,1,'a@x.com','Pune','2026-02-02 10:00:00',FALSE),\n (3,2,'   ','Delhi','2026-02-01 10:00:00',TRUE),\n (4,3,NULL,'Goa','2026-02-01 10:00:00',TRUE);\n",
    "expectedResult": {
      "fields": [
        "customer_id",
        "rows_in_group"
      ],
      "rows": [
        [
          1,
          2
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "GROUP BY customer_id and HAVING COUNT(*) > 1.",
      "Order by customer_id."
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "HAVING COUNT(*) > 1 finds duplicate business keys."
      ]
    },
    "hiddenSetupSql": "\nCREATE TABLE customer_versions (row_id INT PRIMARY KEY, customer_id INT, email TEXT, city TEXT, updated_at TIMESTAMP, is_valid BOOLEAN);\nINSERT INTO customer_versions VALUES\n (1,2,' A@X.COM ','Mumbai','2026-02-01 10:00:00',TRUE),\n (2,1,'a@x.com','Pune','2026-02-02 10:00:00',FALSE),\n (3,2,'   ','Delhi','2026-02-01 10:00:00',TRUE),\n (4,4,NULL,'Goa','2026-02-01 10:00:00',TRUE);"
  },
  {
    "id": "sql-q54b",
    "topicId": "sql-cleaning",
    "sourceLabel": "SQL PDF \u00b7 Q54",
    "title": "Duplicate normalized emails (Part B)",
    "difficulty": "Medium",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "Trim and lowercase email, convert blank/whitespace-only to NULL, exclude NULLs, and return duplicate usable emails (normalized_email, rows_in_group).",
    "notes": [
      "\" A@X.COM \" and \"a@x.com\" normalize to the same email! Whitespace-only row 3 must NOT group with NULL row 4."
    ],
    "tables": [
      {
        "name": "customer_versions",
        "columns": [
          "row_id",
          "customer_id",
          "email",
          "city",
          "updated_at",
          "is_valid"
        ],
        "rows": [
          [
            1,
            1,
            " A@X.COM ",
            "Mumbai",
            "2026-02-01 10:00:00",
            true
          ],
          [
            2,
            1,
            "a@x.com",
            "Pune",
            "2026-02-02 10:00:00",
            false
          ],
          [
            3,
            2,
            "   ",
            "Delhi",
            "2026-02-01 10:00:00",
            true
          ],
          [
            4,
            3,
            null,
            "Goa",
            "2026-02-01 10:00:00",
            true
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE customer_versions (row_id INT PRIMARY KEY, customer_id INT, email TEXT, city TEXT, updated_at TIMESTAMP, is_valid BOOLEAN);\nINSERT INTO customer_versions VALUES\n (1,1,' A@X.COM ','Mumbai','2026-02-01 10:00:00',TRUE),\n (2,1,'a@x.com','Pune','2026-02-02 10:00:00',FALSE),\n (3,2,'   ','Delhi','2026-02-01 10:00:00',TRUE),\n (4,3,NULL,'Goa','2026-02-01 10:00:00',TRUE);\n",
    "expectedResult": {
      "fields": [
        "normalized_email",
        "rows_in_group"
      ],
      "rows": [
        [
          "a@x.com",
          2
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "Use NULLIF(LOWER(BTRIM(email)), '').",
      "Filter WHERE normalized_email IS NOT NULL before GROUP BY."
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "BTRIM removes spaces; NULLIF turns empty string into NULL."
      ]
    },
    "hiddenSetupSql": "\nCREATE TABLE customer_versions (row_id INT PRIMARY KEY, customer_id INT, email TEXT, city TEXT, updated_at TIMESTAMP, is_valid BOOLEAN);\nINSERT INTO customer_versions VALUES\n (1,2,' A@X.COM ','Mumbai','2026-02-01 10:00:00',TRUE),\n (2,2,'a@x.com','Pune','2026-02-02 10:00:00',FALSE),\n (3,3,'   ','Delhi','2026-02-01 10:00:00',TRUE),\n (4,3,NULL,'Goa','2026-02-01 10:00:00',TRUE);"
  },
  {
    "id": "sql-q55",
    "topicId": "sql-cleaning",
    "sourceLabel": "SQL PDF \u00b7 Q55",
    "title": "Latest valid customer version",
    "difficulty": "Medium",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "Return the latest VALID record (is_valid IS TRUE) per customer: customer_id, email (normalized, blank\u2192NULL), city, updated_at, row_id. Newer invalid row 2 must NOT hide valid row 1!",
    "notes": [
      "Filter is_valid IS TRUE BEFORE ROW_NUMBER()."
    ],
    "tables": [
      {
        "name": "customer_versions",
        "columns": [
          "row_id",
          "customer_id",
          "email",
          "city",
          "updated_at",
          "is_valid"
        ],
        "rows": [
          [
            1,
            1,
            " A@X.COM ",
            "Mumbai",
            "2026-02-01 10:00:00",
            true
          ],
          [
            2,
            1,
            "a@x.com",
            "Pune",
            "2026-02-02 10:00:00",
            false
          ],
          [
            3,
            2,
            "   ",
            "Delhi",
            "2026-02-01 10:00:00",
            true
          ],
          [
            4,
            3,
            null,
            "Goa",
            "2026-02-01 10:00:00",
            true
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE customer_versions (row_id INT PRIMARY KEY, customer_id INT, email TEXT, city TEXT, updated_at TIMESTAMP, is_valid BOOLEAN);\nINSERT INTO customer_versions VALUES\n (1,1,' A@X.COM ','Mumbai','2026-02-01 10:00:00',TRUE),\n (2,1,'a@x.com','Pune','2026-02-02 10:00:00',FALSE),\n (3,2,'   ','Delhi','2026-02-01 10:00:00',TRUE),\n (4,3,NULL,'Goa','2026-02-01 10:00:00',TRUE);\n",
    "expectedResult": {
      "fields": [
        "customer_id",
        "email",
        "city",
        "updated_at",
        "row_id"
      ],
      "rows": [
        [
          1,
          "a@x.com",
          "Mumbai",
          "2026-02-01 10:00:00",
          1
        ],
        [
          2,
          null,
          "Delhi",
          "2026-02-01 10:00:00",
          3
        ],
        [
          3,
          null,
          "Goa",
          "2026-02-01 10:00:00",
          4
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "Filter WHERE is_valid IS TRUE inside the CTE before ranking.",
      "Normalize email with NULLIF(LOWER(BTRIM(email)), '')."
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "Ranking before filtering validity would lose customer 1!"
      ]
    },
    "hiddenSetupSql": "\nCREATE TABLE customer_versions (row_id INT PRIMARY KEY, customer_id INT, email TEXT, city TEXT, updated_at TIMESTAMP, is_valid BOOLEAN);\nINSERT INTO customer_versions VALUES\n (1,2,' A@X.COM ','Mumbai','2026-02-01 10:00:00',TRUE),\n (2,2,'a@x.com','Pune','2026-02-02 10:00:00',FALSE),\n (3,3,'   ','Delhi','2026-02-01 10:00:00',TRUE),\n (4,4,NULL,'Goa','2026-02-01 10:00:00',TRUE);"
  },
  {
    "id": "sql-q56",
    "topicId": "sql-cleaning",
    "sourceLabel": "SQL PDF \u00b7 Q56",
    "title": "Latest order version without deletion",
    "difficulty": "Easy",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "Return the latest version per order_id (tie-break: larger row_id): order_id, customer_id, amount, retained_row_id.",
    "notes": [
      "Do NOT use DISTINCT \u2014 amount changes between versions!"
    ],
    "tables": [
      {
        "name": "order_versions",
        "columns": [
          "row_id",
          "order_id",
          "customer_id",
          "amount",
          "updated_at"
        ],
        "rows": [
          [
            1,
            10,
            1,
            100,
            "2026-02-01 10:00:00"
          ],
          [
            2,
            10,
            1,
            150,
            "2026-02-02 10:00:00"
          ],
          [
            3,
            11,
            99,
            null,
            "2026-02-01 10:00:00"
          ],
          [
            4,
            12,
            null,
            -50,
            "2026-02-01 10:00:00"
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE order_versions (row_id INT PRIMARY KEY, order_id INT, customer_id INT, amount NUMERIC, updated_at TIMESTAMP);\nINSERT INTO order_versions VALUES\n (1,10,1,100,'2026-02-01 10:00:00'),\n (2,10,1,150,'2026-02-02 10:00:00'),\n (3,11,99,NULL,'2026-02-01 10:00:00'),\n (4,12,NULL,-50,'2026-02-01 10:00:00');\n",
    "expectedResult": {
      "fields": [
        "order_id",
        "customer_id",
        "amount",
        "retained_row_id"
      ],
      "rows": [
        [
          10,
          1,
          150,
          2
        ],
        [
          11,
          99,
          null,
          3
        ],
        [
          12,
          null,
          -50,
          4
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "Use ROW_NUMBER() OVER (PARTITION BY order_id ORDER BY updated_at DESC, row_id DESC).",
      "Keep rn = 1."
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "Survivor is chosen by metadata (updated_at, row_id), not column DISTINCT."
      ]
    },
    "hiddenSetupSql": "\nCREATE TABLE order_versions (row_id INT PRIMARY KEY, order_id INT, customer_id INT, amount NUMERIC, updated_at TIMESTAMP);\nINSERT INTO order_versions VALUES\n (1,16,1,119,'2026-02-01 10:00:00'),\n (2,13,2,175,'2026-02-02 10:00:00'),\n (3,19,119,NULL,'2026-02-01 10:00:00'),\n (4,16,NULL,-50,'2026-02-01 10:00:00');"
  },
  {
    "id": "sql-q57",
    "topicId": "sql-cleaning",
    "sourceLabel": "SQL PDF \u00b7 Q57",
    "title": "Orphan & invalid-value quality flags",
    "difficulty": "Medium",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "On the latest order version, return order_id, orphan_customer (1 if unknown or NULL), missing_amount (1 if NULL), negative_amount (1 if < 0).",
    "notes": [
      "Order 12 fails BOTH orphan_customer AND negative_amount \u2014 keep flags independent!"
    ],
    "tables": [
      {
        "name": "order_versions",
        "columns": [
          "row_id",
          "order_id",
          "customer_id",
          "amount",
          "updated_at"
        ],
        "rows": [
          [
            1,
            10,
            1,
            100,
            "2026-02-01 10:00:00"
          ],
          [
            2,
            10,
            1,
            150,
            "2026-02-02 10:00:00"
          ],
          [
            3,
            11,
            99,
            null,
            "2026-02-01 10:00:00"
          ],
          [
            4,
            12,
            null,
            -50,
            "2026-02-01 10:00:00"
          ]
        ]
      },
      {
        "name": "customer_registry",
        "columns": [
          "customer_id"
        ],
        "rows": [
          [
            1
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE order_versions (row_id INT PRIMARY KEY, order_id INT, customer_id INT, amount NUMERIC, updated_at TIMESTAMP);\nINSERT INTO order_versions VALUES\n (1,10,1,100,'2026-02-01 10:00:00'),\n (2,10,1,150,'2026-02-02 10:00:00'),\n (3,11,99,NULL,'2026-02-01 10:00:00'),\n (4,12,NULL,-50,'2026-02-01 10:00:00');\n\nCREATE TABLE customer_registry (customer_id INT PRIMARY KEY);\nINSERT INTO customer_registry VALUES (1);",
    "expectedResult": {
      "fields": [
        "order_id",
        "orphan_customer",
        "missing_amount",
        "negative_amount"
      ],
      "rows": [
        [
          10,
          0,
          0,
          0
        ],
        [
          11,
          1,
          1,
          0
        ],
        [
          12,
          1,
          0,
          1
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "LEFT JOIN latest versions to customer_registry.",
      "Use three independent CASE WHEN flags."
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "NULL amount is missing (1) and NOT negative (0)."
      ]
    },
    "hiddenSetupSql": "\nCREATE TABLE order_versions (row_id INT PRIMARY KEY, order_id INT, customer_id INT, amount NUMERIC, updated_at TIMESTAMP);\nINSERT INTO order_versions VALUES\n (1,19,2,122,'2026-02-01 10:00:00'),\n (2,15,2,176,'2026-02-02 10:00:00'),\n (3,15,119,NULL,'2026-02-01 10:00:00'),\n (4,15,NULL,-50,'2026-02-01 10:00:00');\n\nCREATE TABLE customer_registry (customer_id INT PRIMARY KEY);\nINSERT INTO customer_registry VALUES (1);"
  },
  {
    "id": "sql-q58",
    "topicId": "sql-cleaning",
    "sourceLabel": "SQL PDF \u00b7 Q58",
    "title": "Reconciliation before & after dedupe",
    "difficulty": "Medium",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "Compare raw vs latest-per-order rows in order_versions using UNION ALL: stage, row_count, distinct_orders, known_amount_total, missing_amounts.",
    "notes": [
      "NULL amounts ignored by SUM(); COUNT(*) - COUNT(amount) counts missing amounts."
    ],
    "tables": [
      {
        "name": "order_versions",
        "columns": [
          "row_id",
          "order_id",
          "customer_id",
          "amount",
          "updated_at"
        ],
        "rows": [
          [
            1,
            10,
            1,
            100,
            "2026-02-01 10:00:00"
          ],
          [
            2,
            10,
            1,
            150,
            "2026-02-02 10:00:00"
          ],
          [
            3,
            11,
            99,
            null,
            "2026-02-01 10:00:00"
          ],
          [
            4,
            12,
            null,
            -50,
            "2026-02-01 10:00:00"
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE order_versions (row_id INT PRIMARY KEY, order_id INT, customer_id INT, amount NUMERIC, updated_at TIMESTAMP);\nINSERT INTO order_versions VALUES\n (1,10,1,100,'2026-02-01 10:00:00'),\n (2,10,1,150,'2026-02-02 10:00:00'),\n (3,11,99,NULL,'2026-02-01 10:00:00'),\n (4,12,NULL,-50,'2026-02-01 10:00:00');\n",
    "expectedResult": {
      "fields": [
        "stage",
        "row_count",
        "distinct_orders",
        "known_amount_total",
        "missing_amounts"
      ],
      "rows": [
        [
          "raw",
          4,
          3,
          200,
          1
        ],
        [
          "latest",
          3,
          3,
          100,
          1
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "UNION ALL one summary row from order_versions ('raw') with one from latest rn=1 ('latest').",
      "Missing count = COUNT(*) - COUNT(amount)."
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "Raw sum = 100+150-50 = 200. Latest sum = 150-50 = 100 (dropped stale 100!)."
      ]
    },
    "hiddenSetupSql": "\nCREATE TABLE order_versions (row_id INT PRIMARY KEY, order_id INT, customer_id INT, amount NUMERIC, updated_at TIMESTAMP);\nINSERT INTO order_versions VALUES\n (1,16,1,118,'2026-02-01 10:00:00'),\n (2,14,2,177,'2026-02-02 10:00:00'),\n (3,19,116,NULL,'2026-02-01 10:00:00'),\n (4,21,NULL,-50,'2026-02-01 10:00:00');"
  },
  {
    "id": "sql-q59",
    "topicId": "sql-cleaning",
    "sourceLabel": "SQL PDF \u00b7 Q59",
    "title": "First, middle & last name extraction",
    "difficulty": "Hard",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "Normalize whitespace and split full_name into first_name, middle_name, last_name (return contact_id, first_name, middle_name, last_name). Preserve NULL/blank rows.",
    "notes": [
      "1 token \u2192 first only; 2 tokens \u2192 first + last; 3+ tokens \u2192 intervening tokens joined as middle_name."
    ],
    "tables": [
      {
        "name": "contact_names",
        "columns": [
          "contact_id",
          "full_name"
        ],
        "rows": [
          [
            1,
            "Leena"
          ],
          [
            2,
            " Omar Shah "
          ],
          [
            3,
            "Nora Elise Van Dijk"
          ],
          [
            4,
            null
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE contact_names (contact_id INT PRIMARY KEY, full_name TEXT);\nINSERT INTO contact_names VALUES (1,'Leena'),(2,' Omar Shah '),(3,'Nora Elise Van Dijk'),(4,NULL);\n",
    "expectedResult": {
      "fields": [
        "contact_id",
        "first_name",
        "middle_name",
        "last_name"
      ],
      "rows": [
        [
          1,
          "Leena",
          null,
          null
        ],
        [
          2,
          "Omar",
          null,
          "Shah"
        ],
        [
          3,
          "Nora",
          "Elise Van",
          "Dijk"
        ],
        [
          4,
          null,
          null,
          null
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "Use REGEXP_REPLACE(BTRIM(COALESCE(full_name,'')), '[[:space:]]+', ' ', 'g') then STRING_TO_ARRAY.",
      "Index tokens[1], ARRAY_TO_STRING(tokens[2:CARDINALITY(tokens)-1], ' '), tokens[CARDINALITY(tokens)]."
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "Always collapse multiple spaces and trim before splitting."
      ]
    },
    "hiddenSetupSql": "\nCREATE TABLE contact_names (contact_id INT PRIMARY KEY, full_name TEXT);\nINSERT INTO contact_names VALUES (1,'Leena'),(2,' Omar Shah '),(3,'Nora Elise Van Dijk'),(4,NULL);"
  },
  {
    "id": "sql-q60",
    "topicId": "sql-cleaning",
    "sourceLabel": "SQL PDF \u00b7 Q60",
    "title": "Email domains & malformed inputs",
    "difficulty": "Medium",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "Trim/lowercase email. Return contact_id, normalized_email, status (valid / malformed / missing), and domain (ONLY when valid).",
    "notes": [
      "Never call SPLIT_PART before validating \u2014 validate with PostgreSQL ~ regex first!"
    ],
    "tables": [
      {
        "name": "email_contacts",
        "columns": [
          "contact_id",
          "email"
        ],
        "rows": [
          [
            1,
            " Alice@Shop.COM "
          ],
          [
            2,
            "bad-email"
          ],
          [
            3,
            null
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE email_contacts (contact_id INT PRIMARY KEY, email TEXT);\nINSERT INTO email_contacts VALUES (1,' Alice@Shop.COM '),(2,'bad-email'),(3,NULL);\n",
    "expectedResult": {
      "fields": [
        "contact_id",
        "normalized_email",
        "status",
        "domain"
      ],
      "rows": [
        [
          1,
          "alice@shop.com",
          "valid",
          "shop.com"
        ],
        [
          2,
          "bad-email",
          "malformed",
          null
        ],
        [
          3,
          null,
          "missing",
          null
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "Use NULLIF(LOWER(BTRIM(email)), '') first.",
      "Test cleaned ~ '^[^@[:space:]]+@[a-z0-9-]+([.][a-z0-9-]+)+$'."
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "SPLIT_PART only runs when valid = TRUE."
      ]
    },
    "hiddenSetupSql": "\nCREATE TABLE email_contacts (contact_id INT PRIMARY KEY, email TEXT);\nINSERT INTO email_contacts VALUES (1,' Alice@Shop.COM '),(2,'bad-email'),(3,NULL);"
  },
  {
    "id": "sql-q61",
    "topicId": "sql-cleaning",
    "sourceLabel": "SQL PDF \u00b7 Q61",
    "title": "Country code & local phone number",
    "difficulty": "Medium",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "Accept only 10 digits (local) or +1..3 digits + hyphen + 10 digits (international). Return contact_id, status (local/international/invalid/missing), country_code, local_number.",
    "notes": [
      "Keep phones as TEXT to preserve leading zeros!"
    ],
    "tables": [
      {
        "name": "phone_contacts",
        "columns": [
          "contact_id",
          "phone_text"
        ],
        "rows": [
          [
            1,
            "6045550187"
          ],
          [
            2,
            "+44-2075550199"
          ],
          [
            3,
            "12345"
          ],
          [
            4,
            null
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE phone_contacts (contact_id INT PRIMARY KEY, phone_text TEXT);\nINSERT INTO phone_contacts VALUES (1,'6045550187'),(2,'+44-2075550199'),(3,'12345'),(4,NULL);\n",
    "expectedResult": {
      "fields": [
        "contact_id",
        "status",
        "country_code",
        "local_number"
      ],
      "rows": [
        [
          1,
          "local",
          null,
          "6045550187"
        ],
        [
          2,
          "international",
          "44",
          "2075550199"
        ],
        [
          3,
          "invalid",
          null,
          null
        ],
        [
          4,
          "missing",
          null,
          null
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "Anchor regexes with ^ and $ so partial matches fail.",
      "Use SUBSTRING(phone FROM '^\\+([0-9]{1,3})-') and SPLIT_PART(phone, '-', 2)."
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "Local has NULL country_code; invalid and missing return NULL for both parts."
      ]
    },
    "hiddenSetupSql": "\nCREATE TABLE phone_contacts (contact_id INT PRIMARY KEY, phone_text TEXT);\nINSERT INTO phone_contacts VALUES (1,'6045550187'),(2,'+44-2075550199'),(3,'12345'),(4,NULL);"
  },
  {
    "id": "sql-q62",
    "topicId": "sql-cleaning",
    "sourceLabel": "SQL PDF \u00b7 Q62",
    "title": "Carry forward last known category (forward fill)",
    "difficulty": "Hard",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "Replace each NULL category with the most recent preceding non-NULL category in the same batch (ordered by row_id). Preserve leading NULLs! Return row_id, batch_id, item_name, filled_category.",
    "notes": [
      "Row 1 has no prior category \u2192 stays NULL!"
    ],
    "tables": [
      {
        "name": "imported_items",
        "columns": [
          "row_id",
          "batch_id",
          "category",
          "item_name"
        ],
        "rows": [
          [
            1,
            8,
            null,
            "A"
          ],
          [
            2,
            8,
            "Snacks",
            "B"
          ],
          [
            3,
            8,
            null,
            "C"
          ],
          [
            4,
            8,
            "Drinks",
            "D"
          ],
          [
            5,
            8,
            null,
            "E"
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE imported_items (row_id INT PRIMARY KEY, batch_id INT, category TEXT, item_name TEXT);\nINSERT INTO imported_items VALUES (1,8,NULL,'A'),(2,8,'Snacks','B'),(3,8,NULL,'C'),(4,8,'Drinks','D'),(5,8,NULL,'E');\n",
    "expectedResult": {
      "fields": [
        "row_id",
        "batch_id",
        "item_name",
        "filled_category"
      ],
      "rows": [
        [
          1,
          8,
          "A",
          null
        ],
        [
          2,
          8,
          "B",
          "Snacks"
        ],
        [
          3,
          8,
          "C",
          "Snacks"
        ],
        [
          4,
          8,
          "D",
          "Drinks"
        ],
        [
          5,
          8,
          "E",
          "Drinks"
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "COUNT(category) running sum increments only on non-NULL rows, creating group_no [0,1,1,2,2].",
      "MAX(category) OVER (PARTITION BY batch_id, group_no) copies the value forward."
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "Group 0 holds leading NULLs \u2192 MAX is NULL. Group 1 holds Snacks + NULL \u2192 MAX is Snacks."
      ]
    },
    "hiddenSetupSql": "\nCREATE TABLE imported_items (row_id INT PRIMARY KEY, batch_id INT, category TEXT, item_name TEXT);\nINSERT INTO imported_items VALUES (1,8,NULL,'A'),(2,9,'Snacks','B'),(3,8,NULL,'C'),(4,8,'Drinks','D'),(5,8,NULL,'E');"
  },
  {
    "id": "sql-q63a",
    "topicId": "sql-cleaning",
    "sourceLabel": "SQL PDF \u00b7 Q63",
    "title": "Overlapping history pairs (Part A)",
    "difficulty": "Hard",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "Return overlapping city_versions pairs for the same customer once per unordered pair: customer_id, first_id, second_id. Intervals are [valid_from, valid_to), so touching boundaries (1 & 2) do NOT overlap.",
    "notes": [
      "Only versions (2, 3) overlap!"
    ],
    "tables": [
      {
        "name": "city_versions",
        "columns": [
          "version_id",
          "customer_id",
          "city",
          "valid_from",
          "valid_to"
        ],
        "rows": [
          [
            1,
            1,
            "Mumbai",
            "2026-01-01 00:00:00",
            "2026-02-01 00:00:00"
          ],
          [
            2,
            1,
            "Pune",
            "2026-02-01 00:00:00",
            "2026-03-01 00:00:00"
          ],
          [
            3,
            1,
            "Delhi",
            "2026-02-15 00:00:00",
            null
          ]
        ]
      },
      {
        "name": "dated_orders",
        "columns": [
          "order_id",
          "customer_id",
          "ordered_at"
        ],
        "rows": [
          [
            1,
            1,
            "2025-12-20 00:00:00"
          ],
          [
            2,
            1,
            "2026-01-15 00:00:00"
          ],
          [
            3,
            1,
            "2026-02-20 00:00:00"
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE city_versions (version_id INT PRIMARY KEY, customer_id INT, city TEXT, valid_from TIMESTAMP, valid_to TIMESTAMP);\nINSERT INTO city_versions VALUES\n (1,1,'Mumbai','2026-01-01 00:00:00','2026-02-01 00:00:00'),\n (2,1,'Pune','2026-02-01 00:00:00','2026-03-01 00:00:00'),\n (3,1,'Delhi','2026-02-15 00:00:00',NULL);\nCREATE TABLE dated_orders (order_id INT PRIMARY KEY, customer_id INT, ordered_at TIMESTAMP);\nINSERT INTO dated_orders VALUES (1,1,'2025-12-20 00:00:00'),(2,1,'2026-01-15 00:00:00'),(3,1,'2026-02-20 00:00:00');\n",
    "expectedResult": {
      "fields": [
        "customer_id",
        "first_id",
        "second_id"
      ],
      "rows": [
        [
          1,
          2,
          3
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "Self-join city_versions with a.version_id < b.version_id.",
      "Strict overlap: a.valid_from < b.valid_to AND b.valid_from < a.valid_to (treating NULL end as infinite)."
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "Version 1 ends Feb 1 and Version 2 starts Feb 1 \u2192 NOT overlapping because end is exclusive."
      ]
    },
    "hiddenSetupSql": "\nCREATE TABLE city_versions (version_id INT PRIMARY KEY, customer_id INT, city TEXT, valid_from TIMESTAMP, valid_to TIMESTAMP);\nINSERT INTO city_versions VALUES\n (1,2,'Mumbai','2026-01-01 00:00:00','2026-02-01 00:00:00'),\n (2,1,'Pune','2026-02-01 00:00:00','2026-03-01 00:00:00'),\n (3,2,'Delhi','2026-02-15 00:00:00',NULL);\nCREATE TABLE dated_orders (order_id INT PRIMARY KEY, customer_id INT, ordered_at TIMESTAMP);\nINSERT INTO dated_orders VALUES (1,1,'2025-12-20 00:00:00'),(2,2,'2026-01-15 00:00:00'),(3,1,'2026-02-20 00:00:00');"
  },
  {
    "id": "sql-q63b",
    "topicId": "sql-cleaning",
    "sourceLabel": "SQL PDF \u00b7 Q63",
    "title": "Ambiguous historical order matches (Part B)",
    "difficulty": "Hard",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "Return each order_id once with city (ONLY if exactly 1 match, else NULL) and match_status (unknown / matched / ambiguous).",
    "notes": [
      "Order 3 matches BOTH version 2 and 3 \u2192 ambiguous with city = NULL."
    ],
    "tables": [
      {
        "name": "city_versions",
        "columns": [
          "version_id",
          "customer_id",
          "city",
          "valid_from",
          "valid_to"
        ],
        "rows": [
          [
            1,
            1,
            "Mumbai",
            "2026-01-01 00:00:00",
            "2026-02-01 00:00:00"
          ],
          [
            2,
            1,
            "Pune",
            "2026-02-01 00:00:00",
            "2026-03-01 00:00:00"
          ],
          [
            3,
            1,
            "Delhi",
            "2026-02-15 00:00:00",
            null
          ]
        ]
      },
      {
        "name": "dated_orders",
        "columns": [
          "order_id",
          "customer_id",
          "ordered_at"
        ],
        "rows": [
          [
            1,
            1,
            "2025-12-20 00:00:00"
          ],
          [
            2,
            1,
            "2026-01-15 00:00:00"
          ],
          [
            3,
            1,
            "2026-02-20 00:00:00"
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE city_versions (version_id INT PRIMARY KEY, customer_id INT, city TEXT, valid_from TIMESTAMP, valid_to TIMESTAMP);\nINSERT INTO city_versions VALUES\n (1,1,'Mumbai','2026-01-01 00:00:00','2026-02-01 00:00:00'),\n (2,1,'Pune','2026-02-01 00:00:00','2026-03-01 00:00:00'),\n (3,1,'Delhi','2026-02-15 00:00:00',NULL);\nCREATE TABLE dated_orders (order_id INT PRIMARY KEY, customer_id INT, ordered_at TIMESTAMP);\nINSERT INTO dated_orders VALUES (1,1,'2025-12-20 00:00:00'),(2,1,'2026-01-15 00:00:00'),(3,1,'2026-02-20 00:00:00');\n",
    "expectedResult": {
      "fields": [
        "order_id",
        "city",
        "match_status"
      ],
      "rows": [
        [
          1,
          null,
          "unknown"
        ],
        [
          2,
          "Mumbai",
          "matched"
        ],
        [
          3,
          null,
          "ambiguous"
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "LEFT JOIN dated_orders to city_versions on interval match, then GROUP BY o.order_id.",
      "Count matched h.version_id: 0=unknown, 1=matched, >1=ambiguous."
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "Count history IDs (not distinct cities) so two overlapping versions are flagged ambiguous."
      ]
    },
    "hiddenSetupSql": "\nCREATE TABLE city_versions (version_id INT PRIMARY KEY, customer_id INT, city TEXT, valid_from TIMESTAMP, valid_to TIMESTAMP);\nINSERT INTO city_versions VALUES\n (1,2,'Mumbai','2026-01-01 00:00:00','2026-02-01 00:00:00'),\n (2,2,'Pune','2026-02-01 00:00:00','2026-03-01 00:00:00'),\n (3,2,'Delhi','2026-02-15 00:00:00',NULL);\nCREATE TABLE dated_orders (order_id INT PRIMARY KEY, customer_id INT, ordered_at TIMESTAMP);\nINSERT INTO dated_orders VALUES (1,1,'2025-12-20 00:00:00'),(2,2,'2026-01-15 00:00:00'),(3,1,'2026-02-20 00:00:00');"
  },
  {
    "id": "sql-q64",
    "topicId": "sql-fixing",
    "sourceLabel": "SQL PDF \u00b7 Q64",
    "title": "Fix LEFT JOIN dropping zero-order customers",
    "difficulty": "Easy",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "The query below loses customer 2 (no Feb orders). Fix it to return customer_id and revenue (0 for customer 2).",
    "notes": [
      "Move the date filter from WHERE into the LEFT JOIN ON clause!"
    ],
    "tables": [
      {
        "name": "crm_customers",
        "columns": [
          "customer_id"
        ],
        "rows": [
          [
            1
          ],
          [
            2
          ]
        ]
      },
      {
        "name": "invoice_orders",
        "columns": [
          "order_id",
          "customer_id",
          "ordered_at",
          "amount"
        ],
        "rows": [
          [
            1,
            1,
            "2026-02-10 10:00:00",
            200
          ],
          [
            2,
            2,
            "2026-01-10 10:00:00",
            500
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE crm_customers (customer_id INT PRIMARY KEY);\nINSERT INTO crm_customers VALUES (1),(2);\nCREATE TABLE invoice_orders (order_id INT PRIMARY KEY, customer_id INT, ordered_at TIMESTAMP, amount NUMERIC);\nINSERT INTO invoice_orders VALUES (1,1,'2026-02-10 10:00:00',200),(2,2,'2026-01-10 10:00:00',500);\n",
    "expectedResult": {
      "fields": [
        "customer_id",
        "revenue"
      ],
      "rows": [
        [
          1,
          200
        ],
        [
          2,
          0
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "Move o.ordered_at conditions into ON.",
      "Wrap SUM(o.amount) with COALESCE(..., 0)."
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "WHERE on the right table turns a LEFT JOIN into an INNER JOIN."
      ]
    },
    "reviewSql": "SELECT c.customer_id, SUM(o.amount)\nFROM crm_customers c LEFT JOIN invoice_orders o ON o.customer_id=c.customer_id\nWHERE o.ordered_at >= '2026-02-01' AND o.ordered_at < '2026-03-01'\nGROUP BY c.customer_id;",
    "hiddenSetupSql": "\nCREATE TABLE crm_customers (customer_id INT PRIMARY KEY);\nINSERT INTO crm_customers VALUES (1),(2);\nCREATE TABLE invoice_orders (order_id INT PRIMARY KEY, customer_id INT, ordered_at TIMESTAMP, amount NUMERIC);\nINSERT INTO invoice_orders VALUES (1,2,'2026-02-10 10:00:00',232),(2,3,'2026-01-10 10:00:00',580);"
  },
  {
    "id": "sql-q65",
    "topicId": "sql-fixing",
    "sourceLabel": "SQL PDF \u00b7 Q65",
    "title": "Fix payment retry fan-out & wrong HAVING",
    "difficulty": "Medium",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "Sum each successfully paid order ONCE per customer (customer_id, paid_revenue). The buggy query doubles order 1 AND wrongly includes unpaid order 2!",
    "notes": [
      "Expected paid_revenue for customer 1 is 100 (NOT 200, NOT 700!)."
    ],
    "tables": [
      {
        "name": "retail_orders",
        "columns": [
          "order_id",
          "customer_id",
          "amount"
        ],
        "rows": [
          [
            1,
            1,
            100
          ],
          [
            2,
            1,
            500
          ]
        ]
      },
      {
        "name": "payment_retries",
        "columns": [
          "retry_id",
          "order_id",
          "result"
        ],
        "rows": [
          [
            1,
            1,
            "fail"
          ],
          [
            2,
            1,
            "success"
          ],
          [
            3,
            1,
            "success"
          ],
          [
            4,
            2,
            "fail"
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE retail_orders (order_id INT PRIMARY KEY, customer_id INT, amount NUMERIC);\nINSERT INTO retail_orders VALUES (1,1,100),(2,1,500);\nCREATE TABLE payment_retries (retry_id INT PRIMARY KEY, order_id INT, result TEXT);\nINSERT INTO payment_retries VALUES (1,1,'fail'),(2,1,'success'),(3,1,'success'),(4,2,'fail');\n",
    "expectedResult": {
      "fields": [
        "customer_id",
        "paid_revenue"
      ],
      "rows": [
        [
          1,
          100
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "Replace the JOIN + HAVING with WHERE EXISTS (... AND p.result = 'success').",
      "EXISTS checks each order independently and avoids retry fan-out."
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "Order 1 paid (100); Order 2 failed only (excluded)."
      ]
    },
    "reviewSql": "SELECT o.customer_id, SUM(o.amount)\nFROM retail_orders o JOIN payment_retries p ON p.order_id=o.order_id\nGROUP BY o.customer_id HAVING COUNT(*) FILTER (WHERE p.result='success') > 0;",
    "hiddenSetupSql": "\nCREATE TABLE retail_orders (order_id INT PRIMARY KEY, customer_id INT, amount NUMERIC);\nINSERT INTO retail_orders VALUES (1,1,122),(2,2,581);\nCREATE TABLE payment_retries (retry_id INT PRIMARY KEY, order_id INT, result TEXT);\nINSERT INTO payment_retries VALUES (1,1,'fail'),(2,1,'success'),(3,1,'success'),(4,2,'fail');"
  },
  {
    "id": "sql-q66",
    "topicId": "sql-fixing",
    "sourceLabel": "SQL PDF \u00b7 Q66",
    "title": "Rewrite non-sargable DATE(sold_at) filter",
    "difficulty": "Easy",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "Rewrite the February filter WITHOUT wrapping sold_at in DATE(). Return sale_id, sold_at, amount.",
    "notes": [
      "Half-open range >= Feb 1 AND < Mar 1 can use a plain B-tree index on sold_at."
    ],
    "tables": [
      {
        "name": "event_sales",
        "columns": [
          "sale_id",
          "sold_at",
          "amount"
        ],
        "rows": [
          [
            1,
            "2026-01-31 23:59:59",
            10
          ],
          [
            2,
            "2026-02-01 00:00:00",
            20
          ],
          [
            3,
            "2026-02-28 23:59:59",
            30
          ],
          [
            4,
            "2026-03-01 00:00:00",
            40
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE event_sales (sale_id INT PRIMARY KEY, sold_at TIMESTAMP, amount NUMERIC);\nINSERT INTO event_sales VALUES (1,'2026-01-31 23:59:59',10),(2,'2026-02-01 00:00:00',20),(3,'2026-02-28 23:59:59',30),(4,'2026-03-01 00:00:00',40);\n",
    "expectedResult": {
      "fields": [
        "sale_id",
        "sold_at",
        "amount"
      ],
      "rows": [
        [
          2,
          "2026-02-01 00:00:00",
          20
        ],
        [
          3,
          "2026-02-28 23:59:59",
          30
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "Avoid wrapping indexed columns in functions.",
      "Use sold_at >= TIMESTAMP '2026-02-01 00:00:00' AND sold_at < TIMESTAMP '2026-03-01 00:00:00'."
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "< Mar 1 catches 23:59:59.999 on Feb 28 safely too."
      ]
    },
    "reviewSql": "SELECT sale_id, sold_at, amount FROM event_sales\nWHERE DATE(sold_at) BETWEEN '2026-02-01' AND '2026-02-28';",
    "hiddenSetupSql": "\nCREATE TABLE event_sales (sale_id INT PRIMARY KEY, sold_at TIMESTAMP, amount NUMERIC);\nINSERT INTO event_sales VALUES (1,'2026-01-31 23:59:59',13),(2,'2026-02-01 00:00:00',28),(3,'2026-02-28 23:59:59',41),(4,'2026-03-01 00:00:00',48);"
  },
  {
    "id": "sql-q67",
    "topicId": "sql-fixing",
    "sourceLabel": "SQL PDF \u00b7 Q67",
    "title": "Fix NULL-sensitive NOT IN blocklist",
    "difficulty": "Easy",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "blocked_members contains NULL, so NOT IN returns 0 rows! Fix it to return unblocked member_id values (1 and 3).",
    "notes": [
      "A NULL in the blocklist must NOT block valid members!"
    ],
    "tables": [
      {
        "name": "member_directory",
        "columns": [
          "member_id"
        ],
        "rows": [
          [
            1
          ],
          [
            2
          ],
          [
            3
          ]
        ]
      },
      {
        "name": "blocked_members",
        "columns": [
          "member_id"
        ],
        "rows": [
          [
            2
          ],
          [
            2
          ],
          [
            null
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE member_directory (member_id INT PRIMARY KEY);\nINSERT INTO member_directory VALUES (1),(2),(3);\nCREATE TABLE blocked_members (member_id INT);\nINSERT INTO blocked_members VALUES (2),(2),(NULL);\n",
    "expectedResult": {
      "fields": [
        "member_id"
      ],
      "rows": [
        [
          1
        ],
        [
          3
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "Replace NOT IN with WHERE NOT EXISTS.",
      "Correlate b.member_id = m.member_id inside NOT EXISTS."
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "1 NOT IN (2, NULL) evaluates to UNKNOWN \u2192 filtered out! NOT EXISTS returns TRUE."
      ]
    },
    "reviewSql": "SELECT member_id FROM member_directory\nWHERE member_id NOT IN (SELECT member_id FROM blocked_members);",
    "hiddenSetupSql": "\nCREATE TABLE member_directory (member_id INT PRIMARY KEY);\nINSERT INTO member_directory VALUES (1),(2),(3);\nCREATE TABLE blocked_members (member_id INT);\nINSERT INTO blocked_members VALUES (2),(2),(NULL);"
  },
  {
    "id": "sql-q68",
    "topicId": "sql-fixing",
    "sourceLabel": "SQL PDF \u00b7 Q68",
    "title": "Fix ranking before product aggregation",
    "difficulty": "Easy",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "Return top 2 products per category by TOTAL revenue (tie-break: smaller product_id): category, product_id, revenue.",
    "notes": [
      "Product 1 has 2 lines of 100 (= 200 total) and beats Product 2 (150)!"
    ],
    "tables": [
      {
        "name": "product_lines",
        "columns": [
          "line_id",
          "category",
          "product_id",
          "revenue"
        ],
        "rows": [
          [
            1,
            "A",
            1,
            100
          ],
          [
            2,
            "A",
            1,
            100
          ],
          [
            3,
            "A",
            2,
            150
          ],
          [
            4,
            "A",
            3,
            50
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE product_lines (line_id INT PRIMARY KEY, category TEXT, product_id INT, revenue NUMERIC);\nINSERT INTO product_lines VALUES (1,'A',1,100),(2,'A',1,100),(3,'A',2,150),(4,'A',3,50);\n",
    "expectedResult": {
      "fields": [
        "category",
        "product_id",
        "revenue"
      ],
      "rows": [
        [
          "A",
          1,
          200
        ],
        [
          "A",
          2,
          150
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "GROUP BY category, product_id first to compute SUM(revenue).",
      "Then ROW_NUMBER() OVER (PARTITION BY category ORDER BY revenue DESC, product_id) <= 2."
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "Ranking line items directly wrongly puts Product 2 above Product 1."
      ]
    },
    "hiddenSetupSql": "\nCREATE TABLE product_lines (line_id INT PRIMARY KEY, category TEXT, product_id INT, revenue NUMERIC);\nINSERT INTO product_lines VALUES (1,'A',1,122),(2,'A',1,118),(3,'A',3,179),(4,'A',4,64);"
  },
  {
    "id": "sql-q69",
    "topicId": "sql-fixing",
    "sourceLabel": "SQL PDF \u00b7 Q69",
    "title": "Fix 7 rows vs 7 calendar days",
    "difficulty": "Hard",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "Return full-window 7-calendar-day average (day, avg_7d) for Feb 7\u201314, 2026. Missing dates mean zero revenue.",
    "notes": [
      "Generate Feb 1\u201314 first, calculate window, THEN filter WHERE day >= '2026-02-07'!"
    ],
    "tables": [
      {
        "name": "daily_kpis",
        "columns": [
          "day",
          "revenue"
        ],
        "rows": [
          [
            "2026-02-01",
            70
          ],
          [
            "2026-02-08",
            70
          ],
          [
            "2026-02-14",
            70
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE daily_kpis (day DATE PRIMARY KEY, revenue NUMERIC);\nINSERT INTO daily_kpis VALUES ('2026-02-01',70),('2026-02-08',70),('2026-02-14',70);\n",
    "expectedResult": {
      "fields": [
        "day",
        "avg_7d"
      ],
      "rows": [
        [
          "2026-02-07",
          10.0
        ],
        [
          "2026-02-08",
          10.0
        ],
        [
          "2026-02-09",
          10.0
        ],
        [
          "2026-02-10",
          10.0
        ],
        [
          "2026-02-11",
          10.0
        ],
        [
          "2026-02-12",
          10.0
        ],
        [
          "2026-02-13",
          10.0
        ],
        [
          "2026-02-14",
          20.0
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "Build calendar with GENERATE_SERIES(DATE '2026-02-01', DATE '2026-02-14', INTERVAL '1 day').",
      "Compute window BEFORE filtering >= Feb 7 so warm-up history stays intact."
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "On sparse data, 7 rows can span months instead of 7 days."
      ]
    },
    "hiddenSetupSql": "\nCREATE TABLE daily_kpis (day DATE PRIMARY KEY, revenue NUMERIC);\nINSERT INTO daily_kpis VALUES ('2026-02-01',85),('2026-02-08',82),('2026-02-14',81);"
  },
  {
    "id": "sql-q70",
    "topicId": "sql-fixing",
    "sourceLabel": "SQL PDF \u00b7 Q70",
    "title": "Fix joining at incompatible grains (fan-out)",
    "difficulty": "Hard",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "Joining order_header to both order_items (3 rows) and order_returns (2 rows) inflates totals 6\u00d7! Return customer_id, gross_revenue, units, refunds without multiplication.",
    "notes": [
      "Expected: gross_revenue=200 (NOT SUM DISTINCT 100!), units=6, refunds=50."
    ],
    "tables": [
      {
        "name": "order_header",
        "columns": [
          "order_id",
          "customer_id",
          "order_amount"
        ],
        "rows": [
          [
            1,
            10,
            100
          ],
          [
            2,
            10,
            100
          ]
        ]
      },
      {
        "name": "order_items",
        "columns": [
          "item_id",
          "order_id",
          "quantity"
        ],
        "rows": [
          [
            1,
            1,
            2
          ],
          [
            2,
            1,
            3
          ],
          [
            3,
            1,
            1
          ]
        ]
      },
      {
        "name": "order_returns",
        "columns": [
          "return_id",
          "order_id",
          "refund_amount"
        ],
        "rows": [
          [
            1,
            1,
            20
          ],
          [
            2,
            1,
            30
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE order_header (order_id INT PRIMARY KEY, customer_id INT, order_amount NUMERIC);\nINSERT INTO order_header VALUES (1,10,100),(2,10,100);\nCREATE TABLE order_items (item_id INT PRIMARY KEY, order_id INT, quantity INT);\nINSERT INTO order_items VALUES (1,1,2),(2,1,3),(3,1,1);\nCREATE TABLE order_returns (return_id INT PRIMARY KEY, order_id INT, refund_amount NUMERIC);\nINSERT INTO order_returns VALUES (1,1,20),(2,1,30);\n",
    "expectedResult": {
      "fields": [
        "customer_id",
        "gross_revenue",
        "units",
        "refunds"
      ],
      "rows": [
        [
          10,
          200,
          6,
          50
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "Pre-aggregate order_items and order_returns to ONE row per order_id in CTEs first.",
      "Then LEFT JOIN both CTEs onto order_header."
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "3 item rows \u00d7 2 return rows = 6\u00d7 inflation! Pre-aggregating brings both back to 1 row per order."
      ]
    },
    "hiddenSetupSql": "\nCREATE TABLE order_header (order_id INT PRIMARY KEY, customer_id INT, order_amount NUMERIC);\nINSERT INTO order_header VALUES (1,18,118),(2,19,116);\nCREATE TABLE order_items (item_id INT PRIMARY KEY, order_id INT, quantity INT);\nINSERT INTO order_items VALUES (1,2,3),(2,1,3),(3,1,2);\nCREATE TABLE order_returns (return_id INT PRIMARY KEY, order_id INT, refund_amount NUMERIC);\nINSERT INTO order_returns VALUES (1,2,27),(2,2,37);"
  }
];
