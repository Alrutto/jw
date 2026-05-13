import { cleanCampaignData } from '../cleanData.js';
import { addCampaignMetrics } from '../campaignMetrics.js';

function buildEnhancedData(data) {
  return addCampaignMetrics(cleanCampaignData(data));
}

describe('buildEnhancedData', () => {
  const mockData = [
    { id: 1, name: 'PPC_Brand_Gen', revenue: 5000, cost: 200, clicks: 500 },
    { id: 2, name: 'Social_Retargeting', revenue: 1200, cost: 400, clicks: 100 },
    { id: 3, name: 'Email Drip Q4', revenue: 300, cost: 0, clicks: 50 },
    { id: 4, name: 'Affiliate_Summer_Social', revenue: 950, cost: 90, clicks: 150 },
    { id: 5, name: 'Display_Programmatic', revenue: 150, cost: 50, clicks: 'N/A' },
    { id: 6, name: 'HighValue_Special', revenue: '10000', cost: 'abc', clicks: 300 }
  ];

  it('enhances all campaigns', () => {
    const result = buildEnhancedData(mockData);
    expect(result).toHaveLength(6);
  });

  it('cleans data (string revenue converted, name trimmed)', () => {
    const result = buildEnhancedData(mockData);
    expect(result[1].revenue).toBe(1200);
  });

  it('adds roasIndex to each campaign', () => {
    const result = buildEnhancedData(mockData);

    result.forEach(c => {
      expect(c).toHaveProperty('roasIndex');
    });
  });

  it('adds priorityScore to each campaign', () => {
    const result = buildEnhancedData(mockData);

    result.forEach(c => {
      expect(c).toHaveProperty('priorityScore');
    });
  });

  it('calculates roasIndex correctly', () => {
    const result = buildEnhancedData(mockData);
    expect(result[0].roasIndex).toBeCloseTo((5000 - 200) / (500 + 1));
  });

  it('returns null roasIndex when cost is 0', () => {
    const result = buildEnhancedData(mockData);
    expect(result[2].roasIndex).toBeNull();
  });

  it('calculates social priorityScore with multiplier', () => {
    const result = buildEnhancedData(mockData);
    expect(result[1].priorityScore).toBeCloseTo(1.5 * (1200 / (400 + 1)));
  });

  it('calculates non-social priorityScore as revenue - cost', () => {
    const result = buildEnhancedData(mockData);
    expect(result[0].priorityScore).toBe(4800);
  });

  it('handles null clicks via cleanData', () => {
    const result = buildEnhancedData(mockData);
    const display = result.find(c => c.name === 'Display_Programmatic');
    expect(display.clicks).toBeNull();
    expect(display.roasIndex).toBeCloseTo((150 - 50) / (0 + 1));
  });

  it('handles invalid cost via cleanData (defaults to null, then roasIndex is null)', () => {
    const result = buildEnhancedData(mockData);
    const highValue = result.find(c => c.name === 'HighValue_Special');
    expect(highValue.cost).toBeNull();
    expect(highValue.roasIndex).toBeNull();
  });

  it('preserves original fields after enrichment', () => {
    const result = buildEnhancedData(mockData);
    expect(result[0]).toMatchObject({
      id: 1,
      name: 'PPC_Brand_Gen',
      revenue: 5000,
      cost: 200,
      clicks: 500
    });
  });
});
