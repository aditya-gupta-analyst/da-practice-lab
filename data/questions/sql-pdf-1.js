/** SQL PDF Questions Q01–Q35 (Sections 1–4 + start of 5). NO solutions here. */
export const SQL_PDF_1_QUESTIONS = [
  {
    "id": "sql-q01",
    "topicId": "sql-concepts",
    "sourceLabel": "SQL PDF \u00b7 Q01",
    "title": "WHERE vs HAVING",
    "difficulty": "Easy",
    "kind": "concept",
    "prompt": "What is the difference between WHERE and HAVING?",
    "notes": [
      "Write your answer in simple English, then submit to compare with the PDF model answer."
    ],
    "hints": [
      "Focus on the exact difference and give one short example with numbers or rows.",
      "Mention how NULLs or ties behave if relevant."
    ]
  },
  {
    "id": "sql-q02",
    "topicId": "sql-concepts",
    "sourceLabel": "SQL PDF \u00b7 Q02",
    "title": "Types of joins; LEFT JOIN vs RIGHT JOIN",
    "difficulty": "Easy",
    "kind": "concept",
    "prompt": "What are the different types of joins? What is the difference between LEFT JOIN and RIGHT JOIN?",
    "notes": [
      "Write your answer in simple English, then submit to compare with the PDF model answer."
    ],
    "hints": [
      "Focus on the exact difference and give one short example with numbers or rows.",
      "Mention how NULLs or ties behave if relevant."
    ]
  },
  {
    "id": "sql-q03",
    "topicId": "sql-concepts",
    "sourceLabel": "SQL PDF \u00b7 Q03",
    "title": "Primary key vs foreign key",
    "difficulty": "Easy",
    "kind": "concept",
    "prompt": "What is a primary key? What is a foreign key? How are they different?",
    "notes": [
      "Write your answer in simple English, then submit to compare with the PDF model answer."
    ],
    "hints": [
      "Focus on the exact difference and give one short example with numbers or rows.",
      "Mention how NULLs or ties behave if relevant."
    ]
  },
  {
    "id": "sql-q04",
    "topicId": "sql-concepts",
    "sourceLabel": "SQL PDF \u00b7 Q04",
    "title": "COUNT(*) vs COUNT(column)",
    "difficulty": "Easy",
    "kind": "concept",
    "prompt": "What is the difference between COUNT(*) and COUNT(column_name)? What does COUNT(DISTINCT column_name) do?",
    "notes": [
      "Write your answer in simple English, then submit to compare with the PDF model answer."
    ],
    "hints": [
      "Focus on the exact difference and give one short example with numbers or rows.",
      "Mention how NULLs or ties behave if relevant."
    ]
  },
  {
    "id": "sql-q05",
    "topicId": "sql-concepts",
    "sourceLabel": "SQL PDF \u00b7 Q05",
    "title": "ROW_NUMBER vs RANK vs DENSE_RANK",
    "difficulty": "Easy",
    "kind": "concept",
    "prompt": "What is the difference between ROW_NUMBER(), RANK() and DENSE_RANK()?",
    "notes": [
      "Write your answer in simple English, then submit to compare with the PDF model answer."
    ],
    "hints": [
      "Focus on the exact difference and give one short example with numbers or rows.",
      "Mention how NULLs or ties behave if relevant."
    ]
  },
  {
    "id": "sql-q06",
    "topicId": "sql-joins",
    "sourceLabel": "SQL PDF \u00b7 Q06",
    "title": "INNER JOIN: repeated values & NULLs",
    "difficulty": "Easy",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "Join arrival_keys and dispatch_keys on equal key_value using INNER JOIN. Return arrival_key and dispatch_key.",
    "notes": [
      "Repeated values represent separate rows.",
      "NULL does not equal NULL under ordinary equality.",
      "Row order is not checked."
    ],
    "tables": [
      {
        "name": "arrival_keys",
        "columns": [
          "key_value"
        ],
        "rows": [
          [
            1
          ],
          [
            2
          ],
          [
            2
          ],
          [
            4
          ],
          [
            null
          ]
        ]
      },
      {
        "name": "dispatch_keys",
        "columns": [
          "key_value"
        ],
        "rows": [
          [
            1
          ],
          [
            1
          ],
          [
            2
          ],
          [
            2
          ],
          [
            2
          ],
          [
            3
          ],
          [
            null
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE arrival_keys (key_value INT);\nINSERT INTO arrival_keys VALUES (1), (2), (2), (4), (NULL);\nCREATE TABLE dispatch_keys (key_value INT);\nINSERT INTO dispatch_keys VALUES (1), (1), (2), (2), (2), (3), (NULL);\n",
    "expectedResult": {
      "fields": [
        "arrival_key",
        "dispatch_key"
      ],
      "rows": [
        [
          1,
          1
        ],
        [
          1,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          2
        ],
        [
          2,
          2
        ],
        [
          2,
          2
        ],
        [
          2,
          2
        ],
        [
          2,
          2
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "1 matches 1\u00d72=2 times. 2 matches 2\u00d73=6 times. NULLs do not match.",
      "Use INNER JOIN with ON a.key_value = d.key_value."
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "left [5,5,NULL], right [5,9,NULL] \u2192 2\u00d71 = 2 rows: (5,5),(5,5)."
      ]
    },
    "hiddenSetupSql": "\nCREATE TABLE arrival_keys (key_value INT);\nINSERT INTO arrival_keys VALUES (1), (2), (2), (4), (NULL);\nCREATE TABLE dispatch_keys (key_value INT);\nINSERT INTO dispatch_keys VALUES (1), (1), (2), (2), (2), (3), (NULL);"
  },
  {
    "id": "sql-q07",
    "topicId": "sql-joins",
    "sourceLabel": "SQL PDF \u00b7 Q07",
    "title": "LEFT JOIN: unmatched rows & NULLs",
    "difficulty": "Easy",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "Join arrival_keys (left) to dispatch_keys (right) on equal key_value using LEFT JOIN. Return arrival_key and dispatch_key (10 rows expected).",
    "notes": [
      "Unmatched arrival rows (4 and NULL) remain once with NULL on the right.",
      "Note: RIGHT JOIN also returns 10 rows but keeps 3 and dispatch NULL instead."
    ],
    "tables": [
      {
        "name": "arrival_keys",
        "columns": [
          "key_value"
        ],
        "rows": [
          [
            1
          ],
          [
            2
          ],
          [
            2
          ],
          [
            4
          ],
          [
            null
          ]
        ]
      },
      {
        "name": "dispatch_keys",
        "columns": [
          "key_value"
        ],
        "rows": [
          [
            1
          ],
          [
            1
          ],
          [
            2
          ],
          [
            2
          ],
          [
            2
          ],
          [
            3
          ],
          [
            null
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE arrival_keys (key_value INT);\nINSERT INTO arrival_keys VALUES (1), (2), (2), (4), (NULL);\nCREATE TABLE dispatch_keys (key_value INT);\nINSERT INTO dispatch_keys VALUES (1), (1), (2), (2), (2), (3), (NULL);\n",
    "expectedResult": {
      "fields": [
        "arrival_key",
        "dispatch_key"
      ],
      "rows": [
        [
          1,
          1
        ],
        [
          1,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          2
        ],
        [
          2,
          2
        ],
        [
          2,
          2
        ],
        [
          2,
          2
        ],
        [
          2,
          2
        ],
        [
          4,
          null
        ],
        [
          null,
          null
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "Start from the 8 INNER JOIN rows, then add unmatched arrival 4 and arrival NULL.",
      "Use FROM arrival_keys a LEFT JOIN dispatch_keys d ON a.key_value = d.key_value."
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "LEFT JOIN keeps every row from the left table, adding NULL when no right match exists."
      ]
    },
    "hiddenSetupSql": "\nCREATE TABLE arrival_keys (key_value INT);\nINSERT INTO arrival_keys VALUES (1), (2), (2), (4), (NULL);\nCREATE TABLE dispatch_keys (key_value INT);\nINSERT INTO dispatch_keys VALUES (1), (1), (2), (2), (2), (3), (NULL);"
  },
  {
    "id": "sql-q08",
    "topicId": "sql-joins",
    "sourceLabel": "SQL PDF \u00b7 Q08",
    "title": "FULL OUTER JOIN: NULL rows stay separate",
    "difficulty": "Medium",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "Join arrival_keys and dispatch_keys on equal key_value using FULL OUTER JOIN. Return arrival_key and dispatch_key (12 rows expected).",
    "notes": [
      "The two NULL rows do NOT match each other, so you get TWO separate (NULL, NULL) rows!"
    ],
    "tables": [
      {
        "name": "arrival_keys",
        "columns": [
          "key_value"
        ],
        "rows": [
          [
            1
          ],
          [
            2
          ],
          [
            2
          ],
          [
            4
          ],
          [
            null
          ]
        ]
      },
      {
        "name": "dispatch_keys",
        "columns": [
          "key_value"
        ],
        "rows": [
          [
            1
          ],
          [
            1
          ],
          [
            2
          ],
          [
            2
          ],
          [
            2
          ],
          [
            3
          ],
          [
            null
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE arrival_keys (key_value INT);\nINSERT INTO arrival_keys VALUES (1), (2), (2), (4), (NULL);\nCREATE TABLE dispatch_keys (key_value INT);\nINSERT INTO dispatch_keys VALUES (1), (1), (2), (2), (2), (3), (NULL);\n",
    "expectedResult": {
      "fields": [
        "arrival_key",
        "dispatch_key"
      ],
      "rows": [
        [
          1,
          1
        ],
        [
          1,
          1
        ],
        [
          2,
          2
        ],
        [
          2,
          2
        ],
        [
          2,
          2
        ],
        [
          2,
          2
        ],
        [
          2,
          2
        ],
        [
          2,
          2
        ],
        [
          4,
          null
        ],
        [
          null,
          3
        ],
        [
          null,
          null
        ],
        [
          null,
          null
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "8 matching + (4,NULL) + (NULL,3) + arrival (NULL,NULL) + dispatch (NULL,NULL) = 12 rows.",
      "Use FULL OUTER JOIN on a.key_value = d.key_value."
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "FULL OUTER JOIN keeps unmatched rows from BOTH tables separately; NULL never matches NULL."
      ]
    },
    "hiddenSetupSql": "\nCREATE TABLE arrival_keys (key_value INT);\nINSERT INTO arrival_keys VALUES (1), (2), (2), (4), (NULL);\nCREATE TABLE dispatch_keys (key_value INT);\nINSERT INTO dispatch_keys VALUES (1), (1), (2), (2), (2), (3), (NULL);"
  },
  {
    "id": "sql-q09",
    "topicId": "sql-joins",
    "sourceLabel": "SQL PDF \u00b7 Q09",
    "title": "CROSS JOIN: every possible pair",
    "difficulty": "Easy",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "Produce every possible pair of arrival_keys and dispatch_keys using CROSS JOIN. Return arrival_key and dispatch_key (5 \u00d7 7 = 35 rows).",
    "notes": [
      "CROSS JOIN has no equality condition, so NULL rows participate just like other rows."
    ],
    "tables": [
      {
        "name": "arrival_keys",
        "columns": [
          "key_value"
        ],
        "rows": [
          [
            1
          ],
          [
            2
          ],
          [
            2
          ],
          [
            4
          ],
          [
            null
          ]
        ]
      },
      {
        "name": "dispatch_keys",
        "columns": [
          "key_value"
        ],
        "rows": [
          [
            1
          ],
          [
            1
          ],
          [
            2
          ],
          [
            2
          ],
          [
            2
          ],
          [
            3
          ],
          [
            null
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE arrival_keys (key_value INT);\nINSERT INTO arrival_keys VALUES (1), (2), (2), (4), (NULL);\nCREATE TABLE dispatch_keys (key_value INT);\nINSERT INTO dispatch_keys VALUES (1), (1), (2), (2), (2), (3), (NULL);\n",
    "expectedResult": {
      "fields": [
        "arrival_key",
        "dispatch_key"
      ],
      "rows": [
        [
          1,
          1
        ],
        [
          1,
          1
        ],
        [
          1,
          2
        ],
        [
          1,
          2
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          1,
          null
        ],
        [
          2,
          1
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
          2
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
          null
        ],
        [
          2,
          1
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
          2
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
          null
        ],
        [
          4,
          1
        ],
        [
          4,
          1
        ],
        [
          4,
          2
        ],
        [
          4,
          2
        ],
        [
          4,
          2
        ],
        [
          4,
          3
        ],
        [
          4,
          null
        ],
        [
          null,
          1
        ],
        [
          null,
          1
        ],
        [
          null,
          2
        ],
        [
          null,
          2
        ],
        [
          null,
          2
        ],
        [
          null,
          3
        ],
        [
          null,
          null
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "5 rows \u00d7 7 rows = 35 rows.",
      "Use CROSS JOIN with no ON clause."
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "2 rows \u00d7 3 rows = 6 pairs total."
      ]
    },
    "hiddenSetupSql": "\nCREATE TABLE arrival_keys (key_value INT);\nINSERT INTO arrival_keys VALUES (1), (2), (2), (4), (NULL);\nCREATE TABLE dispatch_keys (key_value INT);\nINSERT INTO dispatch_keys VALUES (1), (1), (2), (2), (2), (3), (NULL);"
  },
  {
    "id": "sql-q10",
    "topicId": "sql-joins",
    "sourceLabel": "SQL PDF \u00b7 Q10",
    "title": "Filter inside ON on a LEFT JOIN",
    "difficulty": "Medium",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "LEFT JOIN arrival_keys to dispatch_keys on equal key_value AND require dispatch_keys.key_value = 2 INSIDE the ON clause (keeps all 5 arrival rows \u2192 9 output rows).",
    "notes": [
      "Putting d.key_value = 2 in WHERE would drop unmatched rows and leave only 6 rows!"
    ],
    "tables": [
      {
        "name": "arrival_keys",
        "columns": [
          "key_value"
        ],
        "rows": [
          [
            1
          ],
          [
            2
          ],
          [
            2
          ],
          [
            4
          ],
          [
            null
          ]
        ]
      },
      {
        "name": "dispatch_keys",
        "columns": [
          "key_value"
        ],
        "rows": [
          [
            1
          ],
          [
            1
          ],
          [
            2
          ],
          [
            2
          ],
          [
            2
          ],
          [
            3
          ],
          [
            null
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE arrival_keys (key_value INT);\nINSERT INTO arrival_keys VALUES (1), (2), (2), (4), (NULL);\nCREATE TABLE dispatch_keys (key_value INT);\nINSERT INTO dispatch_keys VALUES (1), (1), (2), (2), (2), (3), (NULL);\n",
    "expectedResult": {
      "fields": [
        "arrival_key",
        "dispatch_key"
      ],
      "rows": [
        [
          1,
          null
        ],
        [
          2,
          2
        ],
        [
          2,
          2
        ],
        [
          2,
          2
        ],
        [
          2,
          2
        ],
        [
          2,
          2
        ],
        [
          2,
          2
        ],
        [
          4,
          null
        ],
        [
          null,
          null
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "Keep the filter inside ON so arrival 1, 4, and NULL remain with NULL on the right.",
      "ON a.key_value = d.key_value AND d.key_value = 2."
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "ON filters the right table before keeping unmatched left rows. WHERE filters the final output."
      ]
    },
    "hiddenSetupSql": "\nCREATE TABLE arrival_keys (key_value INT);\nINSERT INTO arrival_keys VALUES (1), (2), (2), (4), (NULL);\nCREATE TABLE dispatch_keys (key_value INT);\nINSERT INTO dispatch_keys VALUES (1), (1), (2), (2), (2), (3), (NULL);"
  },
  {
    "id": "sql-q11",
    "topicId": "sql-joins",
    "sourceLabel": "SQL PDF \u00b7 Q11",
    "title": "Non-equality JOIN (key <> key)",
    "difficulty": "Medium",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "Return all (arrival_key, dispatch_key) pairs using INNER JOIN where arrival_keys.key_value <> dispatch_keys.key_value (16 rows).",
    "notes": [
      "Comparisons with NULL are UNKNOWN, so NULL rows match nothing under <>."
    ],
    "tables": [
      {
        "name": "arrival_keys",
        "columns": [
          "key_value"
        ],
        "rows": [
          [
            1
          ],
          [
            2
          ],
          [
            2
          ],
          [
            4
          ],
          [
            null
          ]
        ]
      },
      {
        "name": "dispatch_keys",
        "columns": [
          "key_value"
        ],
        "rows": [
          [
            1
          ],
          [
            1
          ],
          [
            2
          ],
          [
            2
          ],
          [
            2
          ],
          [
            3
          ],
          [
            null
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE arrival_keys (key_value INT);\nINSERT INTO arrival_keys VALUES (1), (2), (2), (4), (NULL);\nCREATE TABLE dispatch_keys (key_value INT);\nINSERT INTO dispatch_keys VALUES (1), (1), (2), (2), (2), (3), (NULL);\n",
    "expectedResult": {
      "fields": [
        "arrival_key",
        "dispatch_key"
      ],
      "rows": [
        [
          1,
          2
        ],
        [
          1,
          2
        ],
        [
          1,
          2
        ],
        [
          1,
          3
        ],
        [
          2,
          1
        ],
        [
          2,
          1
        ],
        [
          2,
          3
        ],
        [
          2,
          1
        ],
        [
          2,
          1
        ],
        [
          2,
          3
        ],
        [
          4,
          1
        ],
        [
          4,
          1
        ],
        [
          4,
          2
        ],
        [
          4,
          2
        ],
        [
          4,
          2
        ],
        [
          4,
          3
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "1 matches [2,2,2,3] (4). Each 2 matches [1,1,3] (2\u00d73=6). 4 matches 6 non-NULL rows (6). Total = 16.",
      "Use INNER JOIN ... ON a.key_value <> d.key_value."
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "NULL <> 1 is UNKNOWN (not TRUE), so INNER JOIN drops NULLs."
      ]
    },
    "hiddenSetupSql": "\nCREATE TABLE arrival_keys (key_value INT);\nINSERT INTO arrival_keys VALUES (1), (2), (2), (4), (NULL);\nCREATE TABLE dispatch_keys (key_value INT);\nINSERT INTO dispatch_keys VALUES (1), (1), (2), (2), (2), (3), (NULL);"
  },
  {
    "id": "sql-q12",
    "topicId": "sql-joins",
    "sourceLabel": "SQL PDF \u00b7 Q12",
    "title": "Three-table JOIN: duplicate multiplication",
    "difficulty": "Medium",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "Add handover_keys [1, 1, 1, 2, NULL]. INNER JOIN all three tables on equal key_value and return (k1, k2, k3) (12 rows).",
    "notes": [
      "Value 1: 1\u00d72\u00d73 = 6. Value 2: 2\u00d73\u00d71 = 6. Total = 12 rows."
    ],
    "tables": [
      {
        "name": "arrival_keys",
        "columns": [
          "key_value"
        ],
        "rows": [
          [
            1
          ],
          [
            2
          ],
          [
            2
          ],
          [
            4
          ],
          [
            null
          ]
        ]
      },
      {
        "name": "dispatch_keys",
        "columns": [
          "key_value"
        ],
        "rows": [
          [
            1
          ],
          [
            1
          ],
          [
            2
          ],
          [
            2
          ],
          [
            2
          ],
          [
            3
          ],
          [
            null
          ]
        ]
      },
      {
        "name": "handover_keys",
        "columns": [
          "key_value"
        ],
        "rows": [
          [
            1
          ],
          [
            1
          ],
          [
            1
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
    "setupSql": "\nCREATE TABLE arrival_keys (key_value INT);\nINSERT INTO arrival_keys VALUES (1), (2), (2), (4), (NULL);\nCREATE TABLE dispatch_keys (key_value INT);\nINSERT INTO dispatch_keys VALUES (1), (1), (2), (2), (2), (3), (NULL);\n\nCREATE TABLE handover_keys (key_value INT);\nINSERT INTO handover_keys VALUES (1), (1), (1), (2), (NULL);",
    "expectedResult": {
      "fields": [
        "k1",
        "k2",
        "k3"
      ],
      "rows": [
        [
          1,
          1,
          1
        ],
        [
          1,
          1,
          1
        ],
        [
          1,
          1,
          1
        ],
        [
          1,
          1,
          1
        ],
        [
          1,
          1,
          1
        ],
        [
          1,
          1,
          1
        ],
        [
          2,
          2,
          2
        ],
        [
          2,
          2,
          2
        ],
        [
          2,
          2,
          2
        ],
        [
          2,
          2,
          2
        ],
        [
          2,
          2,
          2
        ],
        [
          2,
          2,
          2
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "Multiply counts across all 3 tables for each matching non-NULL value.",
      "Chain two INNER JOINs on key_value."
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "2 \u00d7 2 \u00d7 2 matching rows multiplies to 8 output rows."
      ]
    },
    "hiddenSetupSql": "\nCREATE TABLE arrival_keys (key_value INT);\nINSERT INTO arrival_keys VALUES (1), (2), (2), (4), (NULL), (1);\nCREATE TABLE dispatch_keys (key_value INT);\nINSERT INTO dispatch_keys VALUES (1), (1), (2), (2), (2), (3), (NULL);\n\nCREATE TABLE handover_keys (key_value INT);\nINSERT INTO handover_keys VALUES (1), (1), (1), (2), (NULL);"
  },
  {
    "id": "sql-q13",
    "topicId": "sql-joins",
    "sourceLabel": "SQL PDF \u00b7 Q13",
    "title": "INNER JOIN with DISTINCT",
    "difficulty": "Easy",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "Return the DISTINCT (arrival_key, dispatch_key) pairs from the equality INNER JOIN of arrival_keys and dispatch_keys (2 rows).",
    "notes": [
      "DISTINCT shrinks 8 rows to 2, but remember: DISTINCT does NOT repair sums inflated by a bad join!"
    ],
    "tables": [
      {
        "name": "arrival_keys",
        "columns": [
          "key_value"
        ],
        "rows": [
          [
            1
          ],
          [
            2
          ],
          [
            2
          ],
          [
            4
          ],
          [
            null
          ]
        ]
      },
      {
        "name": "dispatch_keys",
        "columns": [
          "key_value"
        ],
        "rows": [
          [
            1
          ],
          [
            1
          ],
          [
            2
          ],
          [
            2
          ],
          [
            2
          ],
          [
            3
          ],
          [
            null
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE arrival_keys (key_value INT);\nINSERT INTO arrival_keys VALUES (1), (2), (2), (4), (NULL);\nCREATE TABLE dispatch_keys (key_value INT);\nINSERT INTO dispatch_keys VALUES (1), (1), (2), (2), (2), (3), (NULL);\n",
    "expectedResult": {
      "fields": [
        "arrival_key",
        "dispatch_key"
      ],
      "rows": [
        [
          1,
          1
        ],
        [
          2,
          2
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "Only (1,1) and (2,2) are unique matching pairs.",
      "Add DISTINCT right after SELECT."
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "DISTINCT removes identical output rows only \u2014 it does not fix duplicate amounts before SUM()."
      ]
    },
    "hiddenSetupSql": "\nCREATE TABLE arrival_keys (key_value INT);\nINSERT INTO arrival_keys VALUES (1), (2), (2), (4), (NULL);\nCREATE TABLE dispatch_keys (key_value INT);\nINSERT INTO dispatch_keys VALUES (1), (1), (2), (2), (2), (3), (NULL);"
  },
  {
    "id": "sql-q14",
    "topicId": "sql-metrics",
    "sourceLabel": "SQL PDF \u00b7 Q14",
    "title": "Regional revenue & average order value",
    "difficulty": "Medium",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "For every recorded region in purchase_log, return region, orders (completed), payers (distinct customers with completed revenue > 0), revenue (0 if none), and aov (NULL if none).",
    "notes": [
      "Keep cancelled-only region West!",
      "Completed revenue=0 counts in orders & aov, NOT in payers."
    ],
    "tables": [
      {
        "name": "purchase_log",
        "columns": [
          "purchase_id",
          "customer_id",
          "region",
          "purchased_at",
          "status",
          "revenue",
          "cost"
        ],
        "rows": [
          [
            1,
            101,
            "North",
            "2026-02-01 10:00:00",
            "completed",
            500,
            300
          ],
          [
            2,
            101,
            "North",
            "2026-02-03 12:00:00",
            "completed",
            300,
            180
          ],
          [
            3,
            102,
            "North",
            "2026-02-05 09:30:00",
            "completed",
            0,
            50
          ],
          [
            4,
            103,
            "North",
            "2026-02-06 14:00:00",
            "cancelled",
            200,
            100
          ],
          [
            5,
            201,
            "South",
            "2026-02-02 11:00:00",
            "completed",
            400,
            250
          ],
          [
            6,
            202,
            "South",
            "2026-02-04 16:00:00",
            "completed",
            400,
            220
          ],
          [
            7,
            202,
            "South",
            "2026-02-07 18:00:00",
            "refunded",
            100,
            60
          ],
          [
            8,
            301,
            "West",
            "2026-02-08 15:00:00",
            "cancelled",
            600,
            350
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE purchase_log (purchase_id INT PRIMARY KEY, customer_id INT, region TEXT, purchased_at TIMESTAMP, status TEXT, revenue NUMERIC NOT NULL, cost NUMERIC NOT NULL);\nINSERT INTO purchase_log VALUES\n (1, 101, 'North', '2026-02-01 10:00:00', 'completed', 500, 300),\n (2, 101, 'North', '2026-02-03 12:00:00', 'completed', 300, 180),\n (3, 102, 'North', '2026-02-05 09:30:00', 'completed', 0, 50),\n (4, 103, 'North', '2026-02-06 14:00:00', 'cancelled', 200, 100),\n (5, 201, 'South', '2026-02-02 11:00:00', 'completed', 400, 250),\n (6, 202, 'South', '2026-02-04 16:00:00', 'completed', 400, 220),\n (7, 202, 'South', '2026-02-07 18:00:00', 'refunded', 100, 60),\n (8, 301, 'West',  '2026-02-08 15:00:00', 'cancelled', 600, 350);\n",
    "expectedResult": {
      "fields": [
        "region",
        "orders",
        "payers",
        "revenue",
        "aov"
      ],
      "rows": [
        [
          "North",
          3,
          1,
          800,
          266.6666666666667
        ],
        [
          "South",
          2,
          2,
          800,
          400.0
        ],
        [
          "West",
          0,
          0,
          0,
          null
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "Do not use WHERE status='completed' (that drops West).",
      "Use PostgreSQL FILTER (WHERE ...) inside aggregates and COALESCE on SUM."
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "COALESCE(SUM(...) FILTER (...), 0) gives 0 for West while AVG stays NULL."
      ]
    },
    "hiddenSetupSql": "\nCREATE TABLE purchase_log (purchase_id INT PRIMARY KEY, customer_id INT, region TEXT, purchased_at TIMESTAMP, status TEXT, revenue NUMERIC NOT NULL, cost NUMERIC NOT NULL);\nINSERT INTO purchase_log VALUES\n (1, 118, 'North', '2026-02-01 10:00:00', 'completed', 577, 350),\n (2, 118, 'North', '2026-02-03 12:00:00', 'completed', 347, 213),\n (3, 123, 'North', '2026-02-05 09:30:00', 'completed', 0, 63),\n (4, 125, 'North', '2026-02-06 14:00:00', 'cancelled', 235, 120),\n (5, 235, 'South', '2026-02-02 11:00:00', 'completed', 464, 291),\n (6, 233, 'South', '2026-02-04 16:00:00', 'completed', 462, 257),\n (7, 238, 'South', '2026-02-07 18:00:00', 'refunded', 118, 71),\n (8, 353, 'West',  '2026-02-08 15:00:00', 'cancelled', 696, 403);"
  },
  {
    "id": "sql-q15",
    "topicId": "sql-metrics",
    "sourceLabel": "SQL PDF \u00b7 Q15",
    "title": "Cancellation rates for eligible bookings",
    "difficulty": "Medium",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "For Feb 2026, return booked_on and cancellation_pct (rounded to 2 decimals) among bookings where BOTH rider and driver are unbanned.",
    "notes": [
      "Status is completed, rider_cancelled, or driver_cancelled.",
      "Exclude banned accounts AND March bookings before calculating."
    ],
    "tables": [
      {
        "name": "ride_accounts",
        "columns": [
          "account_id",
          "banned"
        ],
        "rows": [
          [
            1,
            false
          ],
          [
            2,
            false
          ],
          [
            3,
            true
          ],
          [
            10,
            false
          ],
          [
            11,
            false
          ]
        ]
      },
      {
        "name": "ride_bookings",
        "columns": [
          "booking_id",
          "rider_id",
          "driver_id",
          "booked_on",
          "status"
        ],
        "rows": [
          [
            1,
            1,
            10,
            "2026-02-01",
            "completed"
          ],
          [
            2,
            2,
            10,
            "2026-02-01",
            "rider_cancelled"
          ],
          [
            3,
            3,
            11,
            "2026-02-01",
            "driver_cancelled"
          ],
          [
            4,
            1,
            11,
            "2026-02-02",
            "driver_cancelled"
          ],
          [
            5,
            2,
            11,
            "2026-02-02",
            "completed"
          ],
          [
            6,
            1,
            10,
            "2026-03-01",
            "rider_cancelled"
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE ride_accounts (account_id INT PRIMARY KEY, banned BOOLEAN NOT NULL);\nINSERT INTO ride_accounts VALUES (1,FALSE),(2,FALSE),(3,TRUE),(10,FALSE),(11,FALSE);\nCREATE TABLE ride_bookings (booking_id INT PRIMARY KEY, rider_id INT, driver_id INT, booked_on DATE, status TEXT);\nINSERT INTO ride_bookings VALUES\n (1, 1, 10, '2026-02-01', 'completed'),\n (2, 2, 10, '2026-02-01', 'rider_cancelled'),\n (3, 3, 11, '2026-02-01', 'driver_cancelled'),\n (4, 1, 11, '2026-02-02', 'driver_cancelled'),\n (5, 2, 11, '2026-02-02', 'completed'),\n (6, 1, 10, '2026-03-01', 'rider_cancelled');\n",
    "expectedResult": {
      "fields": [
        "booked_on",
        "cancellation_pct"
      ],
      "rows": [
        [
          "2026-02-01",
          50.0
        ],
        [
          "2026-02-02",
          50.0
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "Join ride_accounts TWICE \u2014 once for rider_id, once for driver_id.",
      "Filter NOT r.banned AND NOT d.banned and Feb date range [2026-02-01, 2026-03-01)."
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "Booking 3 (rider 3 banned) is dropped BEFORE counting denominator. Both Feb dates have 1/2 = 50.00%."
      ]
    },
    "hiddenSetupSql": "\nCREATE TABLE ride_accounts (account_id INT PRIMARY KEY, banned BOOLEAN NOT NULL);\nINSERT INTO ride_accounts VALUES (1,FALSE),(2,FALSE),(3,TRUE),(10,FALSE),(11,FALSE);\nCREATE TABLE ride_bookings (booking_id INT PRIMARY KEY, rider_id INT, driver_id INT, booked_on DATE, status TEXT);\nINSERT INTO ride_bookings VALUES\n (1, 2, 14, '2026-02-01', 'completed'),\n (2, 2, 16, '2026-02-01', 'rider_cancelled'),\n (3, 4, 16, '2026-02-01', 'driver_cancelled'),\n (4, 2, 18, '2026-02-02', 'driver_cancelled'),\n (5, 2, 15, '2026-02-02', 'completed'),\n (6, 2, 19, '2026-03-01', 'rider_cancelled');"
  },
  {
    "id": "sql-q16",
    "topicId": "sql-metrics",
    "sourceLabel": "SQL PDF \u00b7 Q16",
    "title": "Revenue contribution with filtered display",
    "difficulty": "Medium",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "Return regions with completed revenue >= 500 and their revenue_share_pct of ALL completed revenue. Use window function before filtering >= 500.",
    "notes": [
      "Denominator includes ALL completed revenue (1600 here), even if a smaller region were excluded."
    ],
    "tables": [
      {
        "name": "purchase_log",
        "columns": [
          "purchase_id",
          "customer_id",
          "region",
          "purchased_at",
          "status",
          "revenue",
          "cost"
        ],
        "rows": [
          [
            1,
            101,
            "North",
            "2026-02-01 10:00:00",
            "completed",
            500,
            300
          ],
          [
            2,
            101,
            "North",
            "2026-02-03 12:00:00",
            "completed",
            300,
            180
          ],
          [
            3,
            102,
            "North",
            "2026-02-05 09:30:00",
            "completed",
            0,
            50
          ],
          [
            4,
            103,
            "North",
            "2026-02-06 14:00:00",
            "cancelled",
            200,
            100
          ],
          [
            5,
            201,
            "South",
            "2026-02-02 11:00:00",
            "completed",
            400,
            250
          ],
          [
            6,
            202,
            "South",
            "2026-02-04 16:00:00",
            "completed",
            400,
            220
          ],
          [
            7,
            202,
            "South",
            "2026-02-07 18:00:00",
            "refunded",
            100,
            60
          ],
          [
            8,
            301,
            "West",
            "2026-02-08 15:00:00",
            "cancelled",
            600,
            350
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE purchase_log (purchase_id INT PRIMARY KEY, customer_id INT, region TEXT, purchased_at TIMESTAMP, status TEXT, revenue NUMERIC NOT NULL, cost NUMERIC NOT NULL);\nINSERT INTO purchase_log VALUES\n (1, 101, 'North', '2026-02-01 10:00:00', 'completed', 500, 300),\n (2, 101, 'North', '2026-02-03 12:00:00', 'completed', 300, 180),\n (3, 102, 'North', '2026-02-05 09:30:00', 'completed', 0, 50),\n (4, 103, 'North', '2026-02-06 14:00:00', 'cancelled', 200, 100),\n (5, 201, 'South', '2026-02-02 11:00:00', 'completed', 400, 250),\n (6, 202, 'South', '2026-02-04 16:00:00', 'completed', 400, 220),\n (7, 202, 'South', '2026-02-07 18:00:00', 'refunded', 100, 60),\n (8, 301, 'West',  '2026-02-08 15:00:00', 'cancelled', 600, 350);\n",
    "expectedResult": {
      "fields": [
        "region",
        "revenue",
        "revenue_share_pct"
      ],
      "rows": [
        [
          "North",
          800,
          50.0
        ],
        [
          "South",
          800,
          50.0
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "Compute SUM(revenue) OVER () in a CTE BEFORE applying WHERE revenue >= 500.",
      "Use NULLIF(..., 0) to protect against division by zero."
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "If regions are A=600, B=600, C=300, share of A is 600/1500 = 40% even if C is hidden."
      ]
    },
    "hiddenSetupSql": "\nCREATE TABLE purchase_log (purchase_id INT PRIMARY KEY, customer_id INT, region TEXT, purchased_at TIMESTAMP, status TEXT, revenue NUMERIC NOT NULL, cost NUMERIC NOT NULL);\nINSERT INTO purchase_log VALUES\n (1, 117, 'North', '2026-02-01 10:00:00', 'completed', 580, 352),\n (2, 117, 'North', '2026-02-03 12:00:00', 'completed', 351, 213),\n (3, 119, 'North', '2026-02-05 09:30:00', 'completed', 0, 61),\n (4, 119, 'North', '2026-02-06 14:00:00', 'cancelled', 236, 120),\n (5, 232, 'South', '2026-02-02 11:00:00', 'completed', 466, 294),\n (6, 234, 'South', '2026-02-04 16:00:00', 'completed', 466, 260),\n (7, 233, 'South', '2026-02-07 18:00:00', 'refunded', 121, 72),\n (8, 353, 'West',  '2026-02-08 15:00:00', 'cancelled', 697, 405);"
  },
  {
    "id": "sql-q17",
    "topicId": "sql-metrics",
    "sourceLabel": "SQL PDF \u00b7 Q17",
    "title": "Weighted profit margins per region",
    "difficulty": "Easy",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "For completed orders in purchase_log, return region, profit, and weighted margin_pct (total profit \u00f7 total revenue \u00d7 100, NULL if revenue = 0).",
    "notes": [
      "Do NOT average row-level margin percentages!"
    ],
    "tables": [
      {
        "name": "purchase_log",
        "columns": [
          "purchase_id",
          "customer_id",
          "region",
          "purchased_at",
          "status",
          "revenue",
          "cost"
        ],
        "rows": [
          [
            1,
            101,
            "North",
            "2026-02-01 10:00:00",
            "completed",
            500,
            300
          ],
          [
            2,
            101,
            "North",
            "2026-02-03 12:00:00",
            "completed",
            300,
            180
          ],
          [
            3,
            102,
            "North",
            "2026-02-05 09:30:00",
            "completed",
            0,
            50
          ],
          [
            4,
            103,
            "North",
            "2026-02-06 14:00:00",
            "cancelled",
            200,
            100
          ],
          [
            5,
            201,
            "South",
            "2026-02-02 11:00:00",
            "completed",
            400,
            250
          ],
          [
            6,
            202,
            "South",
            "2026-02-04 16:00:00",
            "completed",
            400,
            220
          ],
          [
            7,
            202,
            "South",
            "2026-02-07 18:00:00",
            "refunded",
            100,
            60
          ],
          [
            8,
            301,
            "West",
            "2026-02-08 15:00:00",
            "cancelled",
            600,
            350
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE purchase_log (purchase_id INT PRIMARY KEY, customer_id INT, region TEXT, purchased_at TIMESTAMP, status TEXT, revenue NUMERIC NOT NULL, cost NUMERIC NOT NULL);\nINSERT INTO purchase_log VALUES\n (1, 101, 'North', '2026-02-01 10:00:00', 'completed', 500, 300),\n (2, 101, 'North', '2026-02-03 12:00:00', 'completed', 300, 180),\n (3, 102, 'North', '2026-02-05 09:30:00', 'completed', 0, 50),\n (4, 103, 'North', '2026-02-06 14:00:00', 'cancelled', 200, 100),\n (5, 201, 'South', '2026-02-02 11:00:00', 'completed', 400, 250),\n (6, 202, 'South', '2026-02-04 16:00:00', 'completed', 400, 220),\n (7, 202, 'South', '2026-02-07 18:00:00', 'refunded', 100, 60),\n (8, 301, 'West',  '2026-02-08 15:00:00', 'cancelled', 600, 350);\n",
    "expectedResult": {
      "fields": [
        "region",
        "profit",
        "margin_pct"
      ],
      "rows": [
        [
          "North",
          270,
          33.75
        ],
        [
          "South",
          330,
          41.25
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "Sum profit and sum revenue first, then divide.",
      "Wrap SUM(revenue) in NULLIF(..., 0)."
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "North completed profit = (200+120-50)=270; revenue=800 \u2192 33.75%."
      ]
    },
    "hiddenSetupSql": "\nCREATE TABLE purchase_log (purchase_id INT PRIMARY KEY, customer_id INT, region TEXT, purchased_at TIMESTAMP, status TEXT, revenue NUMERIC NOT NULL, cost NUMERIC NOT NULL);\nINSERT INTO purchase_log VALUES\n (1, 117, 'North', '2026-02-01 10:00:00', 'completed', 578, 352),\n (2, 121, 'North', '2026-02-03 12:00:00', 'completed', 352, 213),\n (3, 123, 'North', '2026-02-05 09:30:00', 'completed', 0, 61),\n (4, 119, 'North', '2026-02-06 14:00:00', 'cancelled', 237, 120),\n (5, 234, 'South', '2026-02-02 11:00:00', 'completed', 461, 295),\n (6, 233, 'South', '2026-02-04 16:00:00', 'completed', 465, 259),\n (7, 239, 'South', '2026-02-07 18:00:00', 'refunded', 122, 74),\n (8, 347, 'West',  '2026-02-08 15:00:00', 'cancelled', 693, 405);"
  },
  {
    "id": "sql-q18",
    "topicId": "sql-metrics",
    "sourceLabel": "SQL PDF \u00b7 Q18",
    "title": "Catalogue penetration per outlet",
    "difficulty": "Medium",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "For every outlet (including those with no sales or empty catalogue), return outlet_id, eligible_skus, sold_skus, and penetration_pct (NULL for empty catalogue).",
    "notes": [
      "SKU 101 was sold twice \u2014 deduplicate sold_lines first so it counts ONCE!"
    ],
    "tables": [
      {
        "name": "outlets",
        "columns": [
          "outlet_id"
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
        "name": "catalogue",
        "columns": [
          "sku_id",
          "outlet_id"
        ],
        "rows": [
          [
            101,
            1
          ],
          [
            102,
            1
          ],
          [
            201,
            2
          ]
        ]
      },
      {
        "name": "sold_lines",
        "columns": [
          "line_id",
          "sku_id",
          "quantity"
        ],
        "rows": [
          [
            1,
            101,
            2
          ],
          [
            2,
            101,
            1
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE outlets (outlet_id INT PRIMARY KEY);\nINSERT INTO outlets VALUES (1),(2),(3);\nCREATE TABLE catalogue (sku_id INT PRIMARY KEY, outlet_id INT);\nINSERT INTO catalogue VALUES (101,1),(102,1),(201,2);\nCREATE TABLE sold_lines (line_id INT PRIMARY KEY, sku_id INT, quantity INT);\nINSERT INTO sold_lines VALUES (1,101,2),(2,101,1);\n",
    "expectedResult": {
      "fields": [
        "outlet_id",
        "eligible_skus",
        "sold_skus",
        "penetration_pct"
      ],
      "rows": [
        [
          1,
          2,
          1,
          50.0
        ],
        [
          2,
          1,
          0,
          0.0
        ],
        [
          3,
          0,
          0,
          null
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "Deduplicate sold_lines using SELECT DISTINCT sku_id in a CTE before joining.",
      "Start FROM outlets with LEFT JOINs to preserve outlet 3 (empty catalogue)."
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "Outlet 1: 2 eligible, 1 sold (50%). Outlet 2: 1 eligible, 0 sold (0%). Outlet 3: 0 eligible, NULL%."
      ]
    },
    "hiddenSetupSql": "\nCREATE TABLE outlets (outlet_id INT PRIMARY KEY);\nINSERT INTO outlets VALUES (1),(2),(3);\nCREATE TABLE catalogue (sku_id INT PRIMARY KEY, outlet_id INT);\nINSERT INTO catalogue VALUES (101,2),(102,2),(201,3);\nCREATE TABLE sold_lines (line_id INT PRIMARY KEY, sku_id INT, quantity INT);\nINSERT INTO sold_lines VALUES (1,120,3),(2,121,1);"
  },
  {
    "id": "sql-q19",
    "topicId": "sql-metrics",
    "sourceLabel": "SQL PDF \u00b7 Q19",
    "title": "Products accounting for 80% of revenue",
    "difficulty": "Hard",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "Select the smallest leading set of SKUs contributing at least 80% of revenue. Return sku_id, revenue, cumulative_revenue sorted by revenue DESC, sku_id ASC.",
    "notes": [
      "Include the SKU that crosses the 80% threshold!",
      "Total revenue = 1000 \u2192 80% = 800."
    ],
    "tables": [
      {
        "name": "sku_sales",
        "columns": [
          "line_id",
          "sku_id",
          "net_revenue"
        ],
        "rows": [
          [
            1,
            10,
            500
          ],
          [
            2,
            20,
            300
          ],
          [
            3,
            30,
            150
          ],
          [
            4,
            40,
            50
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE sku_sales (line_id INT PRIMARY KEY, sku_id INT, net_revenue NUMERIC NOT NULL);\nINSERT INTO sku_sales VALUES (1,10,500),(2,20,300),(3,30,150),(4,40,50);\n",
    "expectedResult": {
      "fields": [
        "sku_id",
        "revenue",
        "cumulative_revenue"
      ],
      "rows": [
        [
          10,
          500,
          500
        ],
        [
          20,
          300,
          800
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "Keep rows where (cumulative_revenue - revenue) < 0.8 * overall_revenue.",
      "Use ROWS UNBOUNDED PRECEDING so tied revenues step row by row."
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "Before SKU 10: 0 < 800 (keep). Before SKU 20: 500 < 800 (keep). Before SKU 30: 800 is NOT < 800 (stop)."
      ]
    },
    "hiddenSetupSql": "\nCREATE TABLE sku_sales (line_id INT PRIMARY KEY, sku_id INT, net_revenue NUMERIC NOT NULL);\nINSERT INTO sku_sales VALUES (1,18,576),(2,29,351),(3,38,179),(4,50,65);"
  },
  {
    "id": "sql-q20",
    "topicId": "sql-metrics",
    "sourceLabel": "SQL PDF \u00b7 Q20",
    "title": "Mobile-only, web-only & cross-platform users",
    "difficulty": "Hard",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "For each recorded spend_date, classify customers as mobile_only, web_only, or both. Return ALL 3 segments (including zero counts): spend_date, segment, customers, total_spend.",
    "notes": [
      "Repeated mobile orders for customer 1 count as ONE customer.",
      "Include web_only even though it has 0 customers on 2026-02-01."
    ],
    "tables": [
      {
        "name": "channel_spend",
        "columns": [
          "spend_id",
          "customer_id",
          "spend_date",
          "channel",
          "amount"
        ],
        "rows": [
          [
            1,
            1,
            "2026-02-01",
            "mobile",
            100
          ],
          [
            2,
            1,
            "2026-02-01",
            "mobile",
            50
          ],
          [
            3,
            2,
            "2026-02-01",
            "mobile",
            200
          ],
          [
            4,
            2,
            "2026-02-01",
            "web",
            300
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE channel_spend (spend_id INT PRIMARY KEY, customer_id INT, spend_date DATE, channel TEXT, amount NUMERIC NOT NULL);\nINSERT INTO channel_spend VALUES\n (1, 1, '2026-02-01', 'mobile', 100),\n (2, 1, '2026-02-01', 'mobile', 50),\n (3, 2, '2026-02-01', 'mobile', 200),\n (4, 2, '2026-02-01', 'web', 300);\n",
    "expectedResult": {
      "fields": [
        "spend_date",
        "segment",
        "customers",
        "total_spend"
      ],
      "rows": [
        [
          "2026-02-01",
          "both",
          1,
          500
        ],
        [
          "2026-02-01",
          "mobile_only",
          1,
          150
        ],
        [
          "2026-02-01",
          "web_only",
          0,
          0
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "First reduce to 1 row per (spend_date, customer_id) using COUNT(DISTINCT channel).",
      "CROSS JOIN dates with VALUES ('mobile_only'),('web_only'),('both') then LEFT JOIN."
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "Cust 1 has 1 channel (mobile) \u2192 mobile_only (150). Cust 2 has 2 channels \u2192 both (500). web_only gets 0, 0."
      ]
    },
    "hiddenSetupSql": "\nCREATE TABLE channel_spend (spend_id INT PRIMARY KEY, customer_id INT, spend_date DATE, channel TEXT, amount NUMERIC NOT NULL);\nINSERT INTO channel_spend VALUES\n (1, 2, '2026-02-01', 'mobile', 118),\n (2, 1, '2026-02-01', 'mobile', 59),\n (3, 3, '2026-02-01', 'mobile', 237),\n (4, 3, '2026-02-01', 'web', 347);"
  },
  {
    "id": "sql-q21",
    "topicId": "sql-metrics",
    "sourceLabel": "SQL PDF \u00b7 Q21",
    "title": "Monthly revenue & target matrix (Jan\u2013Mar)",
    "difficulty": "Hard",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "Create a Jan\u2013Mar 2026 matrix per region (from either table): region, jan_revenue, jan_pct, feb_revenue, feb_pct, mar_revenue, mar_pct. Missing sales=0; missing/zero target=NULL pct.",
    "notes": [
      "Aggregate sales to (region, month_start) BEFORE FULL OUTER JOIN with targets!"
    ],
    "tables": [
      {
        "name": "branch_sales",
        "columns": [
          "sale_id",
          "region",
          "month_start",
          "amount"
        ],
        "rows": [
          [
            1,
            "East",
            "2026-01-01",
            100
          ],
          [
            2,
            "East",
            "2026-01-01",
            50
          ],
          [
            3,
            "East",
            "2026-02-01",
            200
          ]
        ]
      },
      {
        "name": "branch_targets",
        "columns": [
          "region",
          "month_start",
          "target"
        ],
        "rows": [
          [
            "East",
            "2026-01-01",
            100
          ],
          [
            "East",
            "2026-03-01",
            100
          ],
          [
            "North",
            "2026-01-01",
            0
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE branch_sales (sale_id INT PRIMARY KEY, region TEXT, month_start DATE, amount NUMERIC);\nINSERT INTO branch_sales VALUES (1,'East','2026-01-01',100),(2,'East','2026-01-01',50),(3,'East','2026-02-01',200);\nCREATE TABLE branch_targets (region TEXT, month_start DATE, target NUMERIC);\nINSERT INTO branch_targets VALUES ('East','2026-01-01',100),('East','2026-03-01',100),('North','2026-01-01',0);\n",
    "expectedResult": {
      "fields": [
        "region",
        "jan_revenue",
        "jan_pct",
        "feb_revenue",
        "feb_pct",
        "mar_revenue",
        "mar_pct"
      ],
      "rows": [
        [
          "East",
          150,
          150.0,
          200,
          null,
          0,
          0.0
        ],
        [
          "North",
          0,
          null,
          0,
          null,
          0,
          null
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "Aggregate branch_sales first, then FULL OUTER JOIN branch_targets USING (region, month_start).",
      "Pivot Jan/Feb/Mar using MAX(...) FILTER (WHERE month_start = ...)."
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "East Jan: 150/100 = 150%. East Feb: no target \u2192 NULL pct. North Jan: target 0 \u2192 NULL pct."
      ]
    },
    "hiddenSetupSql": "\nCREATE TABLE branch_sales (sale_id INT PRIMARY KEY, region TEXT, month_start DATE, amount NUMERIC);\nINSERT INTO branch_sales VALUES (1,'East','2026-01-01',120),(2,'East','2026-01-01',60),(3,'East','2026-02-01',232);\nCREATE TABLE branch_targets (region TEXT, month_start DATE, target NUMERIC);\nINSERT INTO branch_targets VALUES ('East','2026-01-01',120),('East','2026-03-01',120),('North','2026-01-01',0);"
  },
  {
    "id": "sql-q22",
    "topicId": "sql-metrics",
    "sourceLabel": "SQL PDF \u00b7 Q22",
    "title": "Continuous median for even & all-NULL groups",
    "difficulty": "Medium",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "For every segment in segment_values, return segment, observations (non-NULL count), mean_amount, and median_amount (continuous median). Keep all-NULL segment B.",
    "notes": [
      "Even count [10,20,30,40] \u2192 median = (20+30)/2 = 25.",
      "Segment B \u2192 observations=0, mean=NULL, median=NULL."
    ],
    "tables": [
      {
        "name": "segment_values",
        "columns": [
          "record_id",
          "segment",
          "amount"
        ],
        "rows": [
          [
            1,
            "A",
            10
          ],
          [
            2,
            "A",
            20
          ],
          [
            3,
            "A",
            30
          ],
          [
            4,
            "A",
            40
          ],
          [
            5,
            "A",
            null
          ],
          [
            6,
            "B",
            null
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE segment_values (record_id INT PRIMARY KEY, segment TEXT, amount NUMERIC);\nINSERT INTO segment_values VALUES (1,'A',10),(2,'A',20),(3,'A',30),(4,'A',40),(5,'A',NULL),(6,'B',NULL);\n",
    "expectedResult": {
      "fields": [
        "segment",
        "observations",
        "mean_amount",
        "median_amount"
      ],
      "rows": [
        [
          "A",
          4,
          25.0,
          25.0
        ],
        [
          "B",
          0,
          null,
          null
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "PostgreSQL has a built-in ordered-set aggregate for median.",
      "Use PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY amount)."
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "COUNT(amount) ignores NULLs while GROUP BY keeps all-NULL segment B."
      ]
    },
    "hiddenSetupSql": "\nCREATE TABLE segment_values (record_id INT PRIMARY KEY, segment TEXT, amount NUMERIC);\nINSERT INTO segment_values VALUES (1,'A',19),(2,'A',27),(3,'A',38),(4,'A',49),(5,'A',NULL),(6,'B',NULL);"
  },
  {
    "id": "sql-q23a",
    "topicId": "sql-metrics",
    "sourceLabel": "SQL PDF \u00b7 Q23",
    "title": "Tied modes per segment (Part A)",
    "difficulty": "Hard",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "Return every tied mode per segment (segment, amount, frequency). Keep all-NULL segment B with NULL amount and frequency 0.",
    "notes": [
      "Both 10 and 20 appear twice in A \u2014 return BOTH tied modes!"
    ],
    "tables": [
      {
        "name": "segment_values",
        "columns": [
          "record_id",
          "segment",
          "amount"
        ],
        "rows": [
          [
            1,
            "A",
            10
          ],
          [
            2,
            "A",
            10
          ],
          [
            3,
            "A",
            20
          ],
          [
            4,
            "A",
            20
          ],
          [
            5,
            "A",
            30
          ],
          [
            6,
            "B",
            null
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE segment_values (record_id INT PRIMARY KEY, segment TEXT, amount NUMERIC);\nINSERT INTO segment_values VALUES (1,'A',10),(2,'A',10),(3,'A',20),(4,'A',20),(5,'A',30),(6,'B',NULL);\n",
    "expectedResult": {
      "fields": [
        "segment",
        "amount",
        "frequency"
      ],
      "rows": [
        [
          "A",
          10,
          2
        ],
        [
          "A",
          20,
          2
        ],
        [
          "B",
          null,
          0
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "Count non-NULL frequencies per (segment, amount), then rank frequency DESC with DENSE_RANK.",
      "LEFT JOIN back onto SELECT DISTINCT segment so segment B stays with frequency 0."
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "Use DENSE_RANK() = 1 on frequency DESC so ties are never dropped."
      ]
    },
    "hiddenSetupSql": "\nCREATE TABLE segment_values (record_id INT PRIMARY KEY, segment TEXT, amount NUMERIC);\nINSERT INTO segment_values VALUES (1,'A',14),(2,'A',16),(3,'A',26),(4,'A',28),(5,'A',39),(6,'B',NULL);"
  },
  {
    "id": "sql-q23b",
    "topicId": "sql-metrics",
    "sourceLabel": "SQL PDF \u00b7 Q23",
    "title": "Weighted success rate (Part B)",
    "difficulty": "Easy",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "Calculate regional success_pct from total successes \u00f7 total attempts (NOT the average of batch percentages!).",
    "notes": [
      "Average of 50% and 91.8% is wrong! Weighted rate is 91/100 = 91%."
    ],
    "tables": [
      {
        "name": "service_attempts",
        "columns": [
          "batch_id",
          "region",
          "successes",
          "attempts"
        ],
        "rows": [
          [
            1,
            "North",
            1,
            2
          ],
          [
            2,
            "North",
            90,
            98
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE service_attempts (batch_id INT PRIMARY KEY, region TEXT, successes INT, attempts INT);\nINSERT INTO service_attempts VALUES (1,'North',1,2),(2,'North',90,98);\n",
    "expectedResult": {
      "fields": [
        "region",
        "success_pct"
      ],
      "rows": [
        [
          "North",
          91.0
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "Sum successes and attempts first, then divide.",
      "Use NULLIF(SUM(attempts), 0)."
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "1/2 + 90/98 \u2192 (1+90)/(2+98) = 91%."
      ]
    },
    "hiddenSetupSql": "\nCREATE TABLE service_attempts (batch_id INT PRIMARY KEY, region TEXT, successes INT, attempts INT);\nINSERT INTO service_attempts VALUES (1,'North',1,2),(2,'North',111,119);"
  },
  {
    "id": "sql-q24",
    "topicId": "sql-ranking",
    "sourceLabel": "SQL PDF \u00b7 Q24",
    "title": "Second-highest distinct earnings (retain ties)",
    "difficulty": "Medium",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "Return zone, partner_id, monthly_earnings for all partners at the 2nd highest distinct non-NULL earning level in each zone. Omit zones with < 2 distinct levels (like Z2).",
    "notes": [
      "Filter NULLs BEFORE ranking!",
      "Retain both tied partners (2 and 3) at 800."
    ],
    "tables": [
      {
        "name": "delivery_earnings",
        "columns": [
          "partner_id",
          "zone",
          "monthly_earnings"
        ],
        "rows": [
          [
            1,
            "Z1",
            900
          ],
          [
            2,
            "Z1",
            800
          ],
          [
            3,
            "Z1",
            800
          ],
          [
            4,
            "Z1",
            700
          ],
          [
            5,
            "Z1",
            null
          ],
          [
            6,
            "Z2",
            500
          ],
          [
            7,
            "Z2",
            500
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE delivery_earnings (partner_id INT PRIMARY KEY, zone TEXT, monthly_earnings INT);\nINSERT INTO delivery_earnings VALUES (1,'Z1',900),(2,'Z1',800),(3,'Z1',800),(4,'Z1',700),(5,'Z1',NULL),(6,'Z2',500),(7,'Z2',500);\n",
    "expectedResult": {
      "fields": [
        "zone",
        "partner_id",
        "monthly_earnings"
      ],
      "rows": [
        [
          "Z1",
          2,
          800
        ],
        [
          "Z1",
          3,
          800
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "Filter WHERE monthly_earnings IS NOT NULL first.",
      "Use DENSE_RANK() OVER (PARTITION BY zone ORDER BY monthly_earnings DESC) and keep rnk = 2."
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "[900,800,800,700] \u2192 DENSE_RANK [1,2,2,3]. Both 800s have rank 2."
      ]
    },
    "hiddenSetupSql": "\nCREATE TABLE delivery_earnings (partner_id INT PRIMARY KEY, zone TEXT, monthly_earnings INT);\nINSERT INTO delivery_earnings VALUES (1,'Z1',1039),(2,'Z1',927),(3,'Z1',924),(4,'Z1',809),(5,'Z1',NULL),(6,'Z2',580),(7,'Z2',582);"
  },
  {
    "id": "sql-q25",
    "topicId": "sql-ranking",
    "sourceLabel": "SQL PDF \u00b7 Q25",
    "title": "Top 3 distinct product-revenue levels",
    "difficulty": "Medium",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "For Feb 2026, return category, item_id, revenue, rnk for all items at the top 3 distinct total-revenue levels per category. Retain ties.",
    "notes": [
      "Aggregate line items to (category, item_id) BEFORE ranking.",
      "Ignore January row (line 7)."
    ],
    "tables": [
      {
        "name": "item_revenue",
        "columns": [
          "line_id",
          "category",
          "item_id",
          "sold_on",
          "revenue"
        ],
        "rows": [
          [
            1,
            "Tech",
            1,
            "2026-02-01",
            100
          ],
          [
            2,
            "Tech",
            1,
            "2026-02-02",
            200
          ],
          [
            3,
            "Tech",
            2,
            "2026-02-03",
            300
          ],
          [
            4,
            "Tech",
            3,
            "2026-02-04",
            200
          ],
          [
            5,
            "Tech",
            4,
            "2026-02-05",
            100
          ],
          [
            6,
            "Tech",
            5,
            "2026-02-06",
            50
          ],
          [
            7,
            "Tech",
            5,
            "2026-01-30",
            999
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE item_revenue (line_id INT PRIMARY KEY, category TEXT, item_id INT, sold_on DATE, revenue NUMERIC);\nINSERT INTO item_revenue VALUES (1,'Tech',1,'2026-02-01',100),(2,'Tech',1,'2026-02-02',200),(3,'Tech',2,'2026-02-03',300),(4,'Tech',3,'2026-02-04',200),(5,'Tech',4,'2026-02-05',100),(6,'Tech',5,'2026-02-06',50),(7,'Tech',5,'2026-01-30',999);\n",
    "expectedResult": {
      "fields": [
        "category",
        "item_id",
        "revenue",
        "rnk"
      ],
      "rows": [
        [
          "Tech",
          1,
          300,
          1
        ],
        [
          "Tech",
          2,
          300,
          1
        ],
        [
          "Tech",
          3,
          200,
          2
        ],
        [
          "Tech",
          4,
          100,
          3
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "Step 1: SUM(revenue) per (category, item_id) for Feb. Step 2: DENSE_RANK <= 3.",
      "Notice items 1 and 2 tie at 300 (rank 1), so 4 items appear in top 3 levels!"
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "Always aggregate lines to product totals before ranking products."
      ]
    },
    "hiddenSetupSql": "\nCREATE TABLE item_revenue (line_id INT PRIMARY KEY, category TEXT, item_id INT, sold_on DATE, revenue NUMERIC);\nINSERT INTO item_revenue VALUES (1,'Tech',2,'2026-02-01',119),(2,'Tech',2,'2026-02-02',235),(3,'Tech',3,'2026-02-03',351),(4,'Tech',3,'2026-02-04',232),(5,'Tech',4,'2026-02-05',120),(6,'Tech',6,'2026-02-06',59),(7,'Tech',6,'2026-01-30',1154);"
  },
  {
    "id": "sql-q26",
    "topicId": "sql-ranking",
    "sourceLabel": "SQL PDF \u00b7 Q26",
    "title": "Exactly 3 products with tie-breaker",
    "difficulty": "Medium",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "Using the same item_revenue table, return EXACTLY 3 highest-revenue items per category for Feb 2026 (tie-break: smaller item_id). Return category, item_id, revenue, position.",
    "notes": [
      "Different from Q25: ROW_NUMBER returns 3 items, NOT all ties."
    ],
    "tables": [
      {
        "name": "item_revenue",
        "columns": [
          "line_id",
          "category",
          "item_id",
          "sold_on",
          "revenue"
        ],
        "rows": [
          [
            1,
            "Tech",
            1,
            "2026-02-01",
            100
          ],
          [
            2,
            "Tech",
            1,
            "2026-02-02",
            200
          ],
          [
            3,
            "Tech",
            2,
            "2026-02-03",
            300
          ],
          [
            4,
            "Tech",
            3,
            "2026-02-04",
            200
          ],
          [
            5,
            "Tech",
            4,
            "2026-02-05",
            100
          ],
          [
            6,
            "Tech",
            5,
            "2026-02-06",
            50
          ],
          [
            7,
            "Tech",
            5,
            "2026-01-30",
            999
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE item_revenue (line_id INT PRIMARY KEY, category TEXT, item_id INT, sold_on DATE, revenue NUMERIC);\nINSERT INTO item_revenue VALUES (1,'Tech',1,'2026-02-01',100),(2,'Tech',1,'2026-02-02',200),(3,'Tech',2,'2026-02-03',300),(4,'Tech',3,'2026-02-04',200),(5,'Tech',4,'2026-02-05',100),(6,'Tech',5,'2026-02-06',50),(7,'Tech',5,'2026-01-30',999);\n",
    "expectedResult": {
      "fields": [
        "category",
        "item_id",
        "revenue",
        "position"
      ],
      "rows": [
        [
          "Tech",
          1,
          300,
          1
        ],
        [
          "Tech",
          2,
          300,
          2
        ],
        [
          "Tech",
          3,
          200,
          3
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "Use ROW_NUMBER() OVER (PARTITION BY category ORDER BY revenue DESC, item_id).",
      "Keep position <= 3."
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "Item 1 (300) gets position 1, Item 2 (300) gets position 2, Item 3 (200) gets position 3."
      ]
    },
    "hiddenSetupSql": "\nCREATE TABLE item_revenue (line_id INT PRIMARY KEY, category TEXT, item_id INT, sold_on DATE, revenue NUMERIC);\nINSERT INTO item_revenue VALUES (1,'Tech',1,'2026-02-01',121),(2,'Tech',2,'2026-02-02',234),(3,'Tech',3,'2026-02-03',347),(4,'Tech',3,'2026-02-04',236),(5,'Tech',5,'2026-02-05',121),(6,'Tech',6,'2026-02-06',59),(7,'Tech',6,'2026-01-30',1151);"
  },
  {
    "id": "sql-q27",
    "topicId": "sql-ranking",
    "sourceLabel": "SQL PDF \u00b7 Q27",
    "title": "Latest successful login for every user",
    "difficulty": "Medium",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "Return every user_id from app_users with their latest successful login (event_id, event_at). A later failure must NOT hide an earlier success. Tie-break: larger event_id.",
    "notes": [
      "Keep users 2 (failure only) and 3 (no events) with NULL event_id & event_at!"
    ],
    "tables": [
      {
        "name": "app_users",
        "columns": [
          "user_id"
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
        "name": "access_events",
        "columns": [
          "event_id",
          "user_id",
          "event_at",
          "outcome"
        ],
        "rows": [
          [
            1,
            1,
            "2026-02-01 10:00:00",
            "success"
          ],
          [
            2,
            1,
            "2026-02-01 10:00:00",
            "success"
          ],
          [
            3,
            1,
            "2026-02-02 09:00:00",
            "failure"
          ],
          [
            4,
            2,
            "2026-02-01 08:00:00",
            "failure"
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE app_users (user_id INT PRIMARY KEY);\nINSERT INTO app_users VALUES (1),(2),(3);\nCREATE TABLE access_events (event_id INT PRIMARY KEY, user_id INT, event_at TIMESTAMP, outcome TEXT);\nINSERT INTO access_events VALUES\n (1,1,'2026-02-01 10:00:00','success'),\n (2,1,'2026-02-01 10:00:00','success'),\n (3,1,'2026-02-02 09:00:00','failure'),\n (4,2,'2026-02-01 08:00:00','failure');\n",
    "expectedResult": {
      "fields": [
        "user_id",
        "event_id",
        "event_at"
      ],
      "rows": [
        [
          1,
          2,
          "2026-02-01 10:00:00"
        ],
        [
          2,
          null,
          null
        ],
        [
          3,
          null,
          null
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "Filter WHERE outcome = 'success' BEFORE ROW_NUMBER().",
      "LEFT JOIN from app_users onto ranked successes with AND s.rn = 1."
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "Ranking all attempts first would wrongly pick user 1's failure (event 3). Filter success first!"
      ]
    },
    "hiddenSetupSql": "\nCREATE TABLE app_users (user_id INT PRIMARY KEY);\nINSERT INTO app_users VALUES (1),(2),(3);\nCREATE TABLE access_events (event_id INT PRIMARY KEY, user_id INT, event_at TIMESTAMP, outcome TEXT);\nINSERT INTO access_events VALUES\n (1,1,'2026-02-01 10:00:00','success'),\n (2,2,'2026-02-01 10:00:00','success'),\n (3,2,'2026-02-02 09:00:00','failure'),\n (4,2,'2026-02-01 08:00:00','failure');"
  },
  {
    "id": "sql-q28",
    "topicId": "sql-ranking",
    "sourceLabel": "SQL PDF \u00b7 Q28",
    "title": "Second-most-recent activity with fallback",
    "difficulty": "Hard",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "Return each member's 2nd-most-recent activity (member_id, activity_id, activity_at, activity_type). If a member has only 1 activity, return that one. Tie-break: larger activity_id.",
    "notes": [
      "Member 10 has a timestamp tie (ids 2 and 3): id 3 is 1st, id 2 is 2nd.",
      "Member 20 has only 1 row \u2192 fallback to id 4."
    ],
    "tables": [
      {
        "name": "member_activity",
        "columns": [
          "activity_id",
          "member_id",
          "activity_at",
          "activity_type"
        ],
        "rows": [
          [
            1,
            10,
            "2026-02-01 10:00:00",
            "view"
          ],
          [
            2,
            10,
            "2026-02-02 10:00:00",
            "click"
          ],
          [
            3,
            10,
            "2026-02-02 10:00:00",
            "buy"
          ],
          [
            4,
            20,
            "2026-02-01 09:00:00",
            "view"
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE member_activity (activity_id INT PRIMARY KEY, member_id INT, activity_at TIMESTAMP, activity_type TEXT);\nINSERT INTO member_activity VALUES\n (1,10,'2026-02-01 10:00:00','view'),\n (2,10,'2026-02-02 10:00:00','click'),\n (3,10,'2026-02-02 10:00:00','buy'),\n (4,20,'2026-02-01 09:00:00','view');\n",
    "expectedResult": {
      "fields": [
        "member_id",
        "activity_id",
        "activity_at",
        "activity_type"
      ],
      "rows": [
        [
          10,
          2,
          "2026-02-02 10:00:00",
          "click"
        ],
        [
          20,
          4,
          "2026-02-01 09:00:00",
          "view"
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "Compute BOTH ROW_NUMBER() and COUNT(*) OVER (PARTITION BY member_id).",
      "Filter WHERE rn = CASE WHEN n = 1 THEN 1 ELSE 2 END."
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "If n=1, keep rn=1. Otherwise keep rn=2."
      ]
    },
    "hiddenSetupSql": "\nCREATE TABLE member_activity (activity_id INT PRIMARY KEY, member_id INT, activity_at TIMESTAMP, activity_type TEXT);\nINSERT INTO member_activity VALUES\n (1,15,'2026-02-01 10:00:00','view'),\n (2,19,'2026-02-02 10:00:00','click'),\n (3,13,'2026-02-02 10:00:00','buy'),\n (4,29,'2026-02-01 09:00:00','view');"
  },
  {
    "id": "sql-q29",
    "topicId": "sql-ranking",
    "sourceLabel": "SQL PDF \u00b7 Q29",
    "title": "Most recently activated subscription still active",
    "difficulty": "Medium",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "As of 2026-03-01 00:00:00, return customer_id, subscription_id, activated_at for the latest activated active subscription per customer. Intervals are [activated_at, ended_at). NULL end = active.",
    "notes": [
      "An ended_at exactly equal to the snapshot is NOT active (> not >=)."
    ],
    "tables": [
      {
        "name": "plan_history",
        "columns": [
          "subscription_id",
          "customer_id",
          "activated_at",
          "ended_at"
        ],
        "rows": [
          [
            1,
            1,
            "2026-02-01 00:00:00",
            "2026-03-01 00:00:00"
          ],
          [
            2,
            1,
            "2026-02-15 00:00:00",
            null
          ],
          [
            3,
            2,
            "2026-02-10 00:00:00",
            "2026-02-28 23:59:59"
          ],
          [
            4,
            3,
            "2026-03-01 00:00:00",
            null
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE plan_history (subscription_id INT PRIMARY KEY, customer_id INT, activated_at TIMESTAMP, ended_at TIMESTAMP);\nINSERT INTO plan_history VALUES\n (1,1,'2026-02-01 00:00:00','2026-03-01 00:00:00'),\n (2,1,'2026-02-15 00:00:00',NULL),\n (3,2,'2026-02-10 00:00:00','2026-02-28 23:59:59'),\n (4,3,'2026-03-01 00:00:00',NULL);\n",
    "expectedResult": {
      "fields": [
        "customer_id",
        "subscription_id",
        "activated_at"
      ],
      "rows": [
        [
          1,
          2,
          "2026-02-15 00:00:00"
        ],
        [
          3,
          4,
          "2026-03-01 00:00:00"
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "Filter active rows at snapshot first, then ROW_NUMBER() DESC.",
      "Remember parentheses around (ended_at > snapshot OR ended_at IS NULL)."
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "Customer 2 ended before March 1 \u2192 omitted. Customer 3 activated at midnight \u2192 active!"
      ]
    },
    "hiddenSetupSql": "\nCREATE TABLE plan_history (subscription_id INT PRIMARY KEY, customer_id INT, activated_at TIMESTAMP, ended_at TIMESTAMP);\nINSERT INTO plan_history VALUES\n (1,2,'2026-02-01 00:00:00','2026-03-01 00:00:00'),\n (2,2,'2026-02-15 00:00:00',NULL),\n (3,2,'2026-02-10 00:00:00','2026-02-28 23:59:59'),\n (4,4,'2026-03-01 00:00:00',NULL);"
  },
  {
    "id": "sql-q30",
    "topicId": "sql-ranking",
    "sourceLabel": "SQL PDF \u00b7 Q30",
    "title": "Highest-growth product (comparable months)",
    "difficulty": "Medium",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "Compare Feb 2026 vs Jan 2026. Only products with positive Jan revenue and recorded Feb revenue are eligible. Return tied highest-growth product per category (category, product_id, growth_pct).",
    "notes": [
      "Product 3 has Jan revenue = 0 \u2192 excluded!",
      "Products 1 and 2 both grew +50% \u2192 keep BOTH."
    ],
    "tables": [
      {
        "name": "product_months",
        "columns": [
          "category",
          "product_id",
          "month_start",
          "revenue"
        ],
        "rows": [
          [
            "CatA",
            1,
            "2026-01-01",
            100
          ],
          [
            "CatA",
            1,
            "2026-02-01",
            150
          ],
          [
            "CatA",
            2,
            "2026-01-01",
            200
          ],
          [
            "CatA",
            2,
            "2026-02-01",
            300
          ],
          [
            "CatA",
            3,
            "2026-01-01",
            0
          ],
          [
            "CatA",
            3,
            "2026-02-01",
            500
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE product_months (category TEXT, product_id INT, month_start DATE, revenue NUMERIC);\nINSERT INTO product_months VALUES\n ('CatA',1,'2026-01-01',100),('CatA',1,'2026-02-01',150),\n ('CatA',2,'2026-01-01',200),('CatA',2,'2026-02-01',300),\n ('CatA',3,'2026-01-01',0),('CatA',3,'2026-02-01',500);\n",
    "expectedResult": {
      "fields": [
        "category",
        "product_id",
        "growth_pct"
      ],
      "rows": [
        [
          "CatA",
          1,
          50.0
        ],
        [
          "CatA",
          2,
          50.0
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "Self-join Feb row to Jan row on product_id, requiring p.revenue > 0.",
      "Rank unrounded growth_pct DESC with DENSE_RANK() = 1."
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "Never divide by Jan revenue 0; filter p.revenue > 0 before ranking."
      ]
    },
    "hiddenSetupSql": "\nCREATE TABLE product_months (category TEXT, product_id INT, month_start DATE, revenue NUMERIC);\nINSERT INTO product_months VALUES\n ('CatA',2,'2026-01-01',121),('CatA',2,'2026-02-01',179),\n ('CatA',2,'2026-01-01',235),('CatA',3,'2026-02-01',346),\n ('CatA',4,'2026-01-01',0),('CatA',3,'2026-02-01',581);"
  },
  {
    "id": "sql-q31",
    "topicId": "sql-ranking",
    "sourceLabel": "SQL PDF \u00b7 Q31",
    "title": "Lowest-performing eligible outlet per city",
    "difficulty": "Medium",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "Among outlets with at least 10 completed orders, return every lowest-revenue outlet per city (city, outlet_id, completed_orders, revenue).",
    "notes": [
      "Outlet 2 has only 1 completed order (tiny volume) \u2192 must be excluded BEFORE ranking!"
    ],
    "tables": [
      {
        "name": "outlet_orders",
        "columns": [
          "order_id",
          "outlet_id",
          "city",
          "status",
          "revenue"
        ],
        "rows": [
          [
            1,
            1,
            "Mumbai",
            "completed",
            100
          ],
          [
            "...",
            "...",
            "...",
            "...",
            "(10 rows for outlet 1)"
          ],
          [
            11,
            2,
            "Mumbai",
            "completed",
            50
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE outlet_orders (order_id INT PRIMARY KEY, outlet_id INT, city TEXT, status TEXT, revenue NUMERIC);\nINSERT INTO outlet_orders VALUES\n (1,1,'Mumbai','completed',100),(2,1,'Mumbai','completed',100),(3,1,'Mumbai','completed',100),(4,1,'Mumbai','completed',100),(5,1,'Mumbai','completed',100),\n (6,1,'Mumbai','completed',100),(7,1,'Mumbai','completed',100),(8,1,'Mumbai','completed',100),(9,1,'Mumbai','completed',100),(10,1,'Mumbai','completed',100),\n (11,2,'Mumbai','completed',50);\n",
    "expectedResult": {
      "fields": [
        "city",
        "outlet_id",
        "completed_orders",
        "revenue"
      ],
      "rows": [
        [
          "Mumbai",
          1,
          10,
          1000
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "GROUP BY city, outlet_id with HAVING COUNT(*) >= 10 first.",
      "Then DENSE_RANK() ORDER BY revenue ASC and keep rnk = 1."
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "Apply minimum volume rule BEFORE choosing the lowest outlet."
      ]
    },
    "hiddenSetupSql": "\nCREATE TABLE outlet_orders (order_id INT PRIMARY KEY, outlet_id INT, city TEXT, status TEXT, revenue NUMERIC);\nINSERT INTO outlet_orders VALUES\n (1,2,'Mumbai','completed',116),(2,2,'Mumbai','completed',118),(3,2,'Mumbai','completed',118),(4,2,'Mumbai','completed',119),(5,2,'Mumbai','completed',118),\n (6,1,'Mumbai','completed',118),(7,1,'Mumbai','completed',117),(8,1,'Mumbai','completed',120),(9,2,'Mumbai','completed',122),(10,2,'Mumbai','completed',120),\n (11,3,'Mumbai','completed',62);"
  },
  {
    "id": "sql-q32",
    "topicId": "sql-dates",
    "sourceLabel": "SQL PDF \u00b7 Q32",
    "title": "MoM growth without skipping missing months",
    "difficulty": "Hard",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "For Jan\u2013Apr 2026 rows in monthly_turnover, return product_id, month_start, revenue, previous_revenue, mom_growth_pct. A missing prior calendar month means NULL (NOT the previous recorded row!).",
    "notes": [
      "Product 1 is MISSING Feb 2026 \u2192 Mar 2026 previous_revenue MUST be NULL (do not use LAG)!"
    ],
    "tables": [
      {
        "name": "monthly_turnover",
        "columns": [
          "product_id",
          "month_start",
          "revenue"
        ],
        "rows": [
          [
            1,
            "2025-01-01",
            100
          ],
          [
            1,
            "2026-01-01",
            120
          ],
          [
            1,
            "2026-03-01",
            240
          ],
          [
            1,
            "2026-04-01",
            300
          ],
          [
            2,
            "2025-02-01",
            0
          ],
          [
            2,
            "2026-02-01",
            50
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE monthly_turnover (product_id INT, month_start DATE, revenue NUMERIC);\nINSERT INTO monthly_turnover VALUES (1,'2025-01-01',100),(1,'2026-01-01',120),(1,'2026-03-01',240),(1,'2026-04-01',300),(2,'2025-02-01',0),(2,'2026-02-01',50);\n",
    "expectedResult": {
      "fields": [
        "product_id",
        "month_start",
        "revenue",
        "previous_revenue",
        "mom_growth_pct"
      ],
      "rows": [
        [
          1,
          "2026-01-01",
          120,
          null,
          null
        ],
        [
          1,
          "2026-03-01",
          240,
          null,
          null
        ],
        [
          1,
          "2026-04-01",
          300,
          240,
          25.0
        ],
        [
          2,
          "2026-02-01",
          50,
          null,
          null
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "Plain LAG skips missing Feb and wrongly compares Mar to Jan!",
      "LEFT JOIN monthly_turnover p ON p.product_id = c.product_id AND p.month_start = (c.month_start - INTERVAL '1 month')::date."
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "Use date-based self-join for true calendar previous month, plus NULLIF(p.revenue, 0)."
      ]
    },
    "hiddenSetupSql": "\nCREATE TABLE monthly_turnover (product_id INT, month_start DATE, revenue NUMERIC);\nINSERT INTO monthly_turnover VALUES (1,'2025-01-01',120),(1,'2026-01-01',139),(1,'2026-03-01',277),(1,'2026-04-01',347),(2,'2025-02-01',0),(2,'2026-02-01',62);"
  },
  {
    "id": "sql-q33",
    "topicId": "sql-dates",
    "sourceLabel": "SQL PDF \u00b7 Q33",
    "title": "YoY growth: missing versus zero",
    "difficulty": "Medium",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "For each 2026 row in monthly_turnover, join same month in 2025. Return product_id, month_start, revenue, prior_revenue, comparison_status ('missing_prior', 'zero_prior', 'comparable'), yoy_growth_pct.",
    "notes": [
      "Distinguish missing row (NULL) from known zero (0) using p.product_id IS NULL."
    ],
    "tables": [
      {
        "name": "monthly_turnover",
        "columns": [
          "product_id",
          "month_start",
          "revenue"
        ],
        "rows": [
          [
            1,
            "2025-01-01",
            100
          ],
          [
            1,
            "2026-01-01",
            120
          ],
          [
            1,
            "2026-03-01",
            240
          ],
          [
            1,
            "2026-04-01",
            300
          ],
          [
            2,
            "2025-02-01",
            0
          ],
          [
            2,
            "2026-02-01",
            50
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE monthly_turnover (product_id INT, month_start DATE, revenue NUMERIC);\nINSERT INTO monthly_turnover VALUES (1,'2025-01-01',100),(1,'2026-01-01',120),(1,'2026-03-01',240),(1,'2026-04-01',300),(2,'2025-02-01',0),(2,'2026-02-01',50);\n",
    "expectedResult": {
      "fields": [
        "product_id",
        "month_start",
        "revenue",
        "prior_revenue",
        "comparison_status",
        "yoy_growth_pct"
      ],
      "rows": [
        [
          1,
          "2026-01-01",
          120,
          100,
          "comparable",
          20.0
        ],
        [
          1,
          "2026-03-01",
          240,
          null,
          "missing_prior",
          null
        ],
        [
          1,
          "2026-04-01",
          300,
          null,
          "missing_prior",
          null
        ],
        [
          2,
          "2026-02-01",
          50,
          0,
          "zero_prior",
          null
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "LEFT JOIN on month_start - INTERVAL '1 year'.",
      "Check CASE WHEN p.product_id IS NULL THEN 'missing_prior' WHEN p.revenue=0 THEN 'zero_prior' ELSE 'comparable' END."
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "Use joined key p.product_id IS NULL to tell missing apart from zero."
      ]
    },
    "hiddenSetupSql": "\nCREATE TABLE monthly_turnover (product_id INT, month_start DATE, revenue NUMERIC);\nINSERT INTO monthly_turnover VALUES (1,'2025-01-01',116),(1,'2026-01-01',144),(1,'2026-03-01',283),(1,'2026-04-01',350),(2,'2025-02-01',0),(2,'2026-02-01',62);"
  },
  {
    "id": "sql-q34",
    "topicId": "sql-dates",
    "sourceLabel": "SQL PDF \u00b7 Q34",
    "title": "Daily revenue & month-to-date running total",
    "difficulty": "Medium",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "Return one row per recorded date: sale_date, revenue, mtd_revenue (running total that resets each calendar month).",
    "notes": [
      "Multiple transactions on Jan 30 must combine into one daily row (150) BEFORE the window."
    ],
    "tables": [
      {
        "name": "cash_transactions",
        "columns": [
          "transaction_id",
          "occurred_at",
          "amount"
        ],
        "rows": [
          [
            1,
            "2026-01-30 10:00:00",
            100
          ],
          [
            2,
            "2026-01-30 15:00:00",
            50
          ],
          [
            3,
            "2026-01-31 11:00:00",
            200
          ],
          [
            4,
            "2026-02-01 09:00:00",
            300
          ],
          [
            5,
            "2026-02-02 12:00:00",
            100
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE cash_transactions (transaction_id INT PRIMARY KEY, occurred_at TIMESTAMP, amount NUMERIC);\nINSERT INTO cash_transactions VALUES (1,'2026-01-30 10:00:00',100),(2,'2026-01-30 15:00:00',50),(3,'2026-01-31 11:00:00',200),(4,'2026-02-01 09:00:00',300),(5,'2026-02-02 12:00:00',100);\n",
    "expectedResult": {
      "fields": [
        "sale_date",
        "revenue",
        "mtd_revenue"
      ],
      "rows": [
        [
          "2026-01-30",
          150,
          150
        ],
        [
          "2026-01-31",
          200,
          350
        ],
        [
          "2026-02-01",
          300,
          300
        ],
        [
          "2026-02-02",
          100,
          400
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "Step 1: GROUP BY occurred_at::date. Step 2: SUM(revenue) OVER (PARTITION BY DATE_TRUNC('month', sale_date) ORDER BY sale_date ROWS UNBOUNDED PRECEDING).",
      "Remember to reset the window every month via PARTITION BY."
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "Jan 30=150 (MTD 150), Jan 31=200 (MTD 350), Feb 01=300 (resets to 300)."
      ]
    },
    "hiddenSetupSql": "\nCREATE TABLE cash_transactions (transaction_id INT PRIMARY KEY, occurred_at TIMESTAMP, amount NUMERIC);\nINSERT INTO cash_transactions VALUES (1,'2026-01-30 10:00:00',119),(2,'2026-01-30 15:00:00',60),(3,'2026-01-31 11:00:00',237),(4,'2026-02-01 09:00:00',348),(5,'2026-02-02 12:00:00',116);"
  },
  {
    "id": "sql-q35",
    "topicId": "sql-dates",
    "sourceLabel": "SQL PDF \u00b7 Q35",
    "title": "Seven-calendar-day moving average",
    "difficulty": "Hard",
    "kind": "sql",
    "checkOrder": false,
    "prompt": "For Feb 1\u201314, 2026, return day, revenue (0 for missing dates), and avg_7d (7-calendar-day moving average; NULL until 7 dates are available).",
    "notes": [
      "Missing dates mean zero revenue here \u2014 generate a complete calendar first!"
    ],
    "tables": [
      {
        "name": "daily_receipts",
        "columns": [
          "receipt_date",
          "revenue"
        ],
        "rows": [
          [
            "2026-02-01",
            70
          ],
          [
            "2026-02-03",
            70
          ],
          [
            "2026-02-07",
            70
          ],
          [
            "2026-02-14",
            70
          ]
        ]
      }
    ],
    "setupSql": "\nCREATE TABLE daily_receipts (receipt_date DATE PRIMARY KEY, revenue NUMERIC);\nINSERT INTO daily_receipts VALUES ('2026-02-01',70),('2026-02-03',70),('2026-02-07',70),('2026-02-14',70);\n",
    "expectedResult": {
      "fields": [
        "day",
        "revenue",
        "avg_7d"
      ],
      "rows": [
        [
          "2026-02-01",
          70,
          null
        ],
        [
          "2026-02-02",
          0,
          null
        ],
        [
          "2026-02-03",
          70,
          null
        ],
        [
          "2026-02-04",
          0,
          null
        ],
        [
          "2026-02-05",
          0,
          null
        ],
        [
          "2026-02-06",
          0,
          null
        ],
        [
          "2026-02-07",
          70,
          30.0
        ],
        [
          "2026-02-08",
          0,
          20.0
        ],
        [
          "2026-02-09",
          0,
          20.0
        ],
        [
          "2026-02-10",
          0,
          10.0
        ],
        [
          "2026-02-11",
          0,
          10.0
        ],
        [
          "2026-02-12",
          0,
          10.0
        ],
        [
          "2026-02-13",
          0,
          10.0
        ],
        [
          "2026-02-14",
          70,
          10.0
        ]
      ]
    },
    "starterSql": "-- Write PostgreSQL query\nSELECT ",
    "hints": [
      "Use GENERATE_SERIES(DATE '2026-02-01', DATE '2026-02-14', INTERVAL '1 day').",
      "LEFT JOIN daily_receipts, fill missing with COALESCE(r.revenue, 0), then ROWS BETWEEN 6 PRECEDING AND CURRENT ROW."
    ],
    "workedExample": {
      "title": "Smaller Worked Example",
      "steps": [
        "Without a calendar series, ROWS BETWEEN 6 PRECEDING spans way more than 7 calendar days on sparse data!"
      ]
    },
    "hiddenSetupSql": "\nCREATE TABLE daily_receipts (receipt_date DATE PRIMARY KEY, revenue NUMERIC);\nINSERT INTO daily_receipts VALUES ('2026-02-01',83),('2026-02-03',85),('2026-02-07',87),('2026-02-14',84);"
  }
];
