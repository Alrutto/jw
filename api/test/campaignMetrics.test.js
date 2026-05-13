import { calculateRoasIndex, calculatePriorityScore } from '../campaignMetrics.js';

describe('calculateRoasIndex', () => {
  it('returns null when cost is 0', () => {
    expect(calculateRoasIndex(5000, 0, 500)).toBeNull();
  });

  it('returns null when cost is falsy (null)', () => {
    expect(calculateRoasIndex(5000, null, 500)).toBeNull();
  });

  it('returns null when cost is falsy (undefined)', () => {
    expect(calculateRoasIndex(5000, undefined, 500)).toBeNull();
  });

  it('calculates roas index correctly', () => {
    const result = calculateRoasIndex(5000, 200, 500);
    const expected = (5000 - 200) / (500 + 1);
    expect(result).toBeCloseTo(expected);
  });

  it('handles zero revenue', () => {
    const result = calculateRoasIndex(0, 100, 50);
    const expected = (0 - 100) / (50 + 1);
    expect(result).toBeCloseTo(expected);
  });

  it('handles null revenue as 0', () => {
    const result = calculateRoasIndex(null, 100, 50);
    const expected = (0 - 100) / (50 + 1);
    expect(result).toBeCloseTo(expected);
  });

  it('handles null clicks as 0', () => {
    const result = calculateRoasIndex(500, 100, null);
    const expected = (500 - 100) / (0 + 1);
    expect(result).toBeCloseTo(expected);
  });

  it('handles zero clicks', () => {
    const result = calculateRoasIndex(500, 100, 0);
    const expected = (500 - 100) / (0 + 1);
    expect(result).toBeCloseTo(expected);
  });
});

describe('calculatePriorityScore', () => {
  it('returns null when cost is null', () => {
    expect(calculatePriorityScore(500, null, 'PPC_Brand_Gen')).toBeNull();
  });

  it('returns null when revenue is null', () => {
    expect(calculatePriorityScore(null, 200, 'PPC_Brand_Gen')).toBeNull();
  });

  it('applies social multiplier for social campaign', () => {
    const result = calculatePriorityScore(1200, 400, 'Social_Retargeting');
    const expected = 1.5 * (1200 / (400 + 1));
    expect(result).toBeCloseTo(expected);
  });

  it('applies social multiplier when name contains "social"', () => {
    const result = calculatePriorityScore(950, 90, 'Affiliate_Summer_Social');
    const expected = 1.5 * (950 / (90 + 1));
    expect(result).toBeCloseTo(expected);
  });

  it('returns revenue - cost for non-social campaign', () => {
    const result = calculatePriorityScore(5000, 200, 'PPC_Brand_Gen');
    expect(result).toBe(4800);
  });

  it('handles zero cost for non-social campaign', () => {
    const result = calculatePriorityScore(300, 0, 'Email Drip Q4');
    expect(result).toBe(300);
  });

  it('handles zero revenue for social campaign', () => {
    const result = calculatePriorityScore(0, 100, 'Social_Test');
    const expected = 1.5 * (0 / (100 + 1));
    expect(result).toBeCloseTo(expected);
  });

  it('is case-insensitive when checking for "social"', () => {
    const lower = calculatePriorityScore(100, 10, 'Social_Campaign');
    const upper = calculatePriorityScore(100, 10, 'SOCIAL_Campaign');
    const mixed = calculatePriorityScore(100, 10, 'SoCiAl_Campaign');
    expect(lower).toBeCloseTo(1.5 * (100 / (10 + 1)));
    expect(upper).toBeCloseTo(lower);
    expect(mixed).toBeCloseTo(lower);
  });
});
