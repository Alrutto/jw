import { cleanCampaignData, convertToNumber } from '../cleanData.js';

describe('convertToNumber', () => {
  it('returns default for null', () => {
    expect(convertToNumber(null, 0)).toBe(0);
  });

  it('returns default for undefined', () => {
    expect(convertToNumber(undefined, 10)).toBe(10);
  });

  it('returns the number for numeric input', () => {
    expect(convertToNumber(42, 0)).toBe(42);
  });

  it('converts a numeric string to number', () => {
    expect(convertToNumber('1200', 0)).toBe(1200);
  });

  it('trims whitespace and converts', () => {
    expect(convertToNumber('  500  ', 0)).toBe(500);
  });

  it('returns default for "N/A" string', () => {
    expect(convertToNumber('N/A', 0)).toBe(0);
  });

  it('returns default for non-numeric string', () => {
    expect(convertToNumber('abc', null)).toBeNull();
  });

  it('returns default for empty string', () => {
    expect(convertToNumber('', 100)).toBe(100);
  });

  it('returns default for object type', () => {
    expect(convertToNumber({}, -1)).toBe(-1);
  });
});

describe('cleanCampaignData', () => {
  it('maps id, name, revenue, cost, clicks correctly', () => {
    const input = [{ id: 1, name: 'Test', revenue: 100, cost: 50, clicks: 10 }];
    const result = cleanCampaignData(input);

    expect(result).toEqual([
      { id: 1, name: 'Test', revenue: 100, cost: 50, clicks: 10 }
    ]);
  });

  it('trims whitespace from name', () => {
    const input = [{ id: 1, name: '  Social_Campaign  ', revenue: null, cost: '0', clicks: null }];
    const result = cleanCampaignData(input);

    expect(result[0].name).toBe('Social_Campaign');
  });

  it('uses default name when name is missing', () => {
    const input = [{ id: 1, revenue: 100, cost: 50, clicks: 10 }];
    const result = cleanCampaignData(input);

    expect(result[0].name).toBe('Unknown Name');
  });

  it('uses default name when name is empty string', () => {
    const input = [{ id: 1, name: '', revenue: null, cost: 0, clicks: null }];
    const result = cleanCampaignData(input);

    expect(result[0].name).toBe('Unknown Name');
  });

  it('converts string revenue to number', () => {
    const input = [{ id: 1, name: 'A', revenue: '  1200', cost: 400, clicks: 100 }];
    const result = cleanCampaignData(input);

    expect(result[0].revenue).toBe(1200);
  });

  it('converts string clicks to number', () => {
    const input = [{ id: 1, name: 'A', revenue: 0, cost: 0, clicks: '150' }];
    const result = cleanCampaignData(input);

    expect(result[0].clicks).toBe(150);
  });

  it('sets clicks to null when value is "N/A"', () => {
    const input = [{ id: 1, name: 'A', revenue: 150, cost: 50, clicks: 'N/A' }];
    const result = cleanCampaignData(input);

    expect(result[0].clicks).toBeNull();
  });

  it('sets revenue to null when cost is "abc"', () => {
    const input = [{ id: 1, name: 'A', revenue: '10000', cost: 'abc', clicks: 300 }];
    const result = cleanCampaignData(input);

    expect(result[0].cost).toBeNull();
    expect(result[0].revenue).toBe(10000);
  });

  it('handles multiple campaigns', () => {
    const input = [
      { id: 1, name: 'A', revenue: 100, cost: 10, clicks: 5 },
      { id: 2, name: 'B', revenue: 200, cost: 20, clicks: 10 }
    ];
    const result = cleanCampaignData(input);

    expect(result).toHaveLength(2);
    expect(result[0].id).toBe(1);
    expect(result[1].id).toBe(2);
  });
});
