/**
 * Master SQL Topics & Question Aggregator.
 * Contains ALL 70 PDF SQL questions (73 cards with Q23/Q54/Q63 A/B splits),
 * plus 10 Retail Practice Pack SQL and 10 Bonus SQL (93 cards total).
 * ZERO solutions in this file. Solutions live in ../solutions/sql-solutions.js.
 */
import { SQL_PDF_1_QUESTIONS } from './sql-pdf-1.js';
import { SQL_PDF_2_QUESTIONS } from './sql-pdf-2.js';
import { SQL_RETAIL_BONUS_QUESTIONS } from './sql-retail-bonus.js';

export const SQL_TOPICS = [
  { id: 'sql-concepts',  title: '1. Concepts & Fundamentals',     description: 'Q01–Q05: WHERE/HAVING, Joins, Keys, COUNT, Ranks.',              order: 1,  comingSoon: false },
  { id: 'sql-joins',     title: '2. Joins, Duplicates & NULLs',   description: 'Q06–Q13: INNER, LEFT, FULL, CROSS, ON vs WHERE.',               order: 2,  comingSoon: false },
  { id: 'sql-metrics',   title: '3. Summarizing & Metrics',       description: 'Q14–Q23: FILTER, AOV, margins, Pareto, median, mode.',          order: 3,  comingSoon: false },
  { id: 'sql-ranking',   title: '4. Top, Bottom & Latest',        description: 'Q24–Q31: DENSE_RANK, ROW_NUMBER, tie-breakers.',                order: 4,  comingSoon: false },
  { id: 'sql-dates',     title: '5. Dates, Streaks & Windows',    description: 'Q32–Q43: MoM/YoY, moving avg, islands, sessions.',              order: 5,  comingSoon: false },
  { id: 'sql-behaviour', title: '6. Customer Behaviour',          description: 'Q44–Q53: Cohorts, retention, funnels, basket pairs.',           order: 6,  comingSoon: false },
  { id: 'sql-cleaning',  title: '7. Cleaning & Transforming',     description: 'Q54–Q63: Dedupe, regex, forward-fill, SCD overlaps.',           order: 7,  comingSoon: false },
  { id: 'sql-fixing',    title: '8. Fixing Queries & Speed',      description: 'Q64–Q70: Fan-out, NOT IN NULLs, sargable dates.',               order: 8,  comingSoon: false },
  { id: 'sql-retail',    title: '9. Retail Practice Pack (10)',   description: 'Real 1,200-order retail CSV database queries.',                 order: 9,  comingSoon: false },
  { id: 'sql-bonus',     title: '10. Bonus Interview SQL (10)',   description: '10 extra analyst queries on the real retail database.',         order: 10, comingSoon: false },
];

export const SQL_QUESTIONS = [
  ...SQL_PDF_1_QUESTIONS,
  ...SQL_PDF_2_QUESTIONS,
  ...SQL_RETAIL_BONUS_QUESTIONS,
];
