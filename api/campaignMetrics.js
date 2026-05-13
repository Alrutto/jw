export function calculateRoasIndex(revenue, cost, clicks) {
  if (!cost) return null;

  const validRevenue = revenue ?? 0;
  const validClicks = clicks ?? 0;
  const roasIndex = (validRevenue - cost) / (validClicks + 1);

  return roasIndex;
}

export function calculatePriorityScore(revenue, cost, campaignName) {
  if (cost === null || revenue === null) return null;  

  if (campaignName.toLowerCase().includes('social')) {
    return 1.5 * (revenue / (cost + 1));
  } else {
    return revenue - cost;
  }
}

export function addCampaignMetrics(data) {
    return data.map(campaign => ({
        ...campaign,
        roasIndex: calculateRoasIndex(campaign.revenue, campaign.cost, campaign.clicks),
        priorityScore: calculatePriorityScore(campaign.revenue, campaign.cost, campaign.name)
    }));
}