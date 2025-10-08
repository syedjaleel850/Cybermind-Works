/**
 * Unit tests for salary conversion and formatting utilities
 */

import {
  toMonthlyFromLpa,
  toLpaFromMonthly,
  formatINR,
  overlaps,
  filterJobs,
  clamp,
  roundToStep
} from '../salary';

describe('Salary Conversion Helpers', () => {
  describe('toMonthlyFromLpa', () => {
    test('converts LPA to monthly salary correctly', () => {
      expect(toMonthlyFromLpa(12)).toBe(100000); // 12 LPA = ₹1,00,000/month
      expect(toMonthlyFromLpa(6)).toBe(50000);   // 6 LPA = ₹50,000/month
      expect(toMonthlyFromLpa(24)).toBe(200000); // 24 LPA = ₹2,00,000/month
    });

    test('handles decimal LPA values', () => {
      expect(toMonthlyFromLpa(6.6)).toBe(55000);  // 6.6 LPA = ₹55,000/month
      expect(toMonthlyFromLpa(4.8)).toBe(40000);  // 4.8 LPA = ₹40,000/month
    });

    test('handles zero and edge cases', () => {
      expect(toMonthlyFromLpa(0)).toBe(0);
      expect(toMonthlyFromLpa(0.6)).toBe(5000); // 0.6 LPA = ₹5,000/month
    });
  });

  describe('toLpaFromMonthly', () => {
    test('converts monthly salary to LPA correctly', () => {
      expect(toLpaFromMonthly(100000)).toBe(12); // ₹1,00,000/month = 12 LPA
      expect(toLpaFromMonthly(50000)).toBe(6);   // ₹50,000/month = 6 LPA
      expect(toLpaFromMonthly(83333)).toBeCloseTo(10, 1); // ₹83,333/month ≈ 10 LPA
    });

    test('handles zero and edge cases', () => {
      expect(toLpaFromMonthly(0)).toBe(0);
      expect(toLpaFromMonthly(5000)).toBe(0.6); // ₹5,000/month = 0.6 LPA
    });
  });

  describe('formatINR', () => {
    test('formats numbers with Indian grouping', () => {
      expect(formatINR(50000)).toBe('₹50,000');
      expect(formatINR(100000)).toBe('₹1,00,000');
      expect(formatINR(1000000)).toBe('₹10,00,000');
      expect(formatINR(10000000)).toBe('₹1,00,00,000');
    });

    test('handles whole numbers without decimals', () => {
      expect(formatINR(75000)).toBe('₹75,000');
      expect(formatINR(125000)).toBe('₹1,25,000');
    });

    test('handles zero and small numbers', () => {
      expect(formatINR(0)).toBe('₹0');
      expect(formatINR(1000)).toBe('₹1,000');
    });
  });

  describe('overlaps', () => {
    test('detects overlapping salary ranges', () => {
      const range = { minLpa: 5, maxLpa: 10 };
      
      // Job range completely within filter range
      expect(overlaps(range, { minLpa: 6, maxLpa: 8 })).toBe(true);
      
      // Job range partially overlaps (lower)
      expect(overlaps(range, { minLpa: 3, maxLpa: 7 })).toBe(true);
      
      // Job range partially overlaps (upper)
      expect(overlaps(range, { minLpa: 8, maxLpa: 12 })).toBe(true);
      
      // Job range completely encompasses filter range
      expect(overlaps(range, { minLpa: 3, maxLpa: 15 })).toBe(true);
      
      // Exact match
      expect(overlaps(range, { minLpa: 5, maxLpa: 10 })).toBe(true);
    });

    test('detects non-overlapping salary ranges', () => {
      const range = { minLpa: 5, maxLpa: 10 };
      
      // Job range completely below
      expect(overlaps(range, { minLpa: 2, maxLpa: 4 })).toBe(false);
      
      // Job range completely above
      expect(overlaps(range, { minLpa: 12, maxLpa: 15 })).toBe(false);
    });

    test('handles edge cases with touching ranges', () => {
      const range = { minLpa: 5, maxLpa: 10 };
      
      // Job max equals filter min (should overlap)
      expect(overlaps(range, { minLpa: 3, maxLpa: 5 })).toBe(true);
      
      // Job min equals filter max (should overlap)
      expect(overlaps(range, { minLpa: 10, maxLpa: 12 })).toBe(true);
    });
  });

  describe('filterJobs', () => {
    const sampleJobs = [
      { id: 1, minLpa: 4, maxLpa: 6 },
      { id: 2, minLpa: 6, maxLpa: 10 },
      { id: 3, minLpa: 8, maxLpa: 12 },
      { id: 4, minLpa: 12, maxLpa: 18 },
      { id: 5, minLpa: 2, maxLpa: 4 }
    ];

    test('filters jobs by salary range correctly', () => {
      const result = filterJobs(sampleJobs, { minLpa: 5, maxLpa: 11 });
      
      // Should include jobs 1, 2, 3 (overlapping ranges)
      expect(result).toHaveLength(3);
      expect(result.map(job => job.id)).toEqual(expect.arrayContaining([1, 2, 3]));
    });

    test('returns empty array when no jobs match', () => {
      const result = filterJobs(sampleJobs, { minLpa: 20, maxLpa: 25 });
      expect(result).toHaveLength(0);
    });

    test('returns all jobs when range encompasses all', () => {
      const result = filterJobs(sampleJobs, { minLpa: 0, maxLpa: 25 });
      expect(result).toHaveLength(5);
    });
  });

  describe('clamp', () => {
    test('clamps values within bounds', () => {
      expect(clamp(5, 0, 10)).toBe(5);   // Within bounds
      expect(clamp(-5, 0, 10)).toBe(0);  // Below min
      expect(clamp(15, 0, 10)).toBe(10); // Above max
    });

    test('handles edge cases', () => {
      expect(clamp(0, 0, 10)).toBe(0);   // At min
      expect(clamp(10, 0, 10)).toBe(10); // At max
    });
  });

  describe('roundToStep', () => {
    test('rounds to nearest step', () => {
      expect(roundToStep(5.3, 0.5)).toBe(5.5);
      expect(roundToStep(5.2, 0.5)).toBe(5.0);
      expect(roundToStep(7.8, 1)).toBe(8);
      expect(roundToStep(7.4, 1)).toBe(7);
    });

    test('handles exact step values', () => {
      expect(roundToStep(5.0, 0.5)).toBe(5.0);
      expect(roundToStep(6.5, 0.5)).toBe(6.5);
    });
  });
});

describe('Integration Tests', () => {
  test('LPA to monthly and back conversion is consistent', () => {
    const originalLpa = 8.4;
    const monthly = toMonthlyFromLpa(originalLpa);
    const backToLpa = toLpaFromMonthly(monthly);
    
    expect(backToLpa).toBeCloseTo(originalLpa, 1);
  });

  test('formatting and conversion work together', () => {
    const lpa = 12;
    const monthly = toMonthlyFromLpa(lpa);
    const formatted = formatINR(monthly);
    
    expect(formatted).toBe('₹1,00,000');
  });
});
