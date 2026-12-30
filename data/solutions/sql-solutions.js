/**
 * Master SQL Solutions Aggregator (all 93 SQL cards).
 * Dynamically imported ONLY after a correct answer (or concept submission).
 */
import { SQL_PDF_1_SOLUTIONS } from './sql-pdf-1-solutions.js';
import { SQL_PDF_2_SOLUTIONS } from './sql-pdf-2-solutions.js';
import { SQL_RETAIL_BONUS_SOLUTIONS } from './sql-retail-bonus-solutions.js';

export const SQL_SOLUTIONS = {
  ...SQL_PDF_1_SOLUTIONS,
  ...SQL_PDF_2_SOLUTIONS,
  ...SQL_RETAIL_BONUS_SOLUTIONS,
};
