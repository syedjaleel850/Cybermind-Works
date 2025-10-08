/**
 * Salary conversion and formatting utilities
 * Conversion rules: 1 LPA = ₹100,000 per year; monthly salary is annual ÷ 12
 */

// Constants
const LPA_TO_RUPEES_ANNUAL = 100000; // 1 Lakh = ₹100,000

/**
 * Convert LPA to monthly salary in rupees
 * @param {number} lpa - Salary in LPA (Lakhs Per Annum)
 * @returns {number} Monthly salary in rupees
 */
export const toMonthlyFromLpa = (lpa) => {
  return Math.round((lpa * LPA_TO_RUPEES_ANNUAL) / 12);
};

/**
 * Convert monthly salary in rupees to LPA
 * @param {number} monthly - Monthly salary in rupees
 * @returns {number} Salary in LPA
 */
export const toLpaFromMonthly = (monthly) => {
  return (monthly * 12) / LPA_TO_RUPEES_ANNUAL;
};

/**
 * Format number as Indian Rupees with proper grouping
 * @param {number} amount - Amount in rupees
 * @returns {string} Formatted amount with ₹ symbol
 */
export const formatINR = (amount) => {
  return `₹${Number(amount).toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;
};

/**
 * Check if a job's salary range overlaps with the selected range
 * @param {Object} range - Selected salary range {minLpa, maxLpa}
 * @param {Object} job - Job object with minLpa and maxLpa properties
 * @returns {boolean} True if ranges overlap
 */
export const overlaps = (range, job) => {
  return job.maxLpa >= range.minLpa && job.minLpa <= range.maxLpa;
};

/**
 * Filter jobs by salary range
 * @param {Array} jobs - Array of job objects with minLpa and maxLpa
 * @param {Object} range - Salary range {minLpa, maxLpa}
 * @returns {Array} Filtered jobs whose salary range overlaps with selected range
 */
export const filterJobs = (jobs, { minLpa, maxLpa }) => {
  return jobs.filter(job => overlaps({ minLpa, maxLpa }, job));
};

/**
 * Clamp value between min and max
 * @param {number} value - Value to clamp
 * @param {number} min - Minimum value
 * @param {number} max - Maximum value
 * @returns {number} Clamped value
 */
export const clamp = (value, min, max) => {
  return Math.min(Math.max(value, min), max);
};

/**
 * Round to nearest step
 * @param {number} value - Value to round
 * @param {number} step - Step size
 * @returns {number} Rounded value
 */
export const roundToStep = (value, step) => {
  return Math.round(value / step) * step;
};
