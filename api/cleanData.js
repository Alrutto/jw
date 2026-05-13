export function convertToNumber(value, defaultValue) {
  // If null or undefined, return default
  if (value === null || value === undefined) {
    return defaultValue;
  }

  // If it's a string, trim whitespace and try to convert
  if (typeof value === 'string') {
    const trimmed = value.trim();
    const converted = parseFloat(trimmed);

    // If conversion failed (NaN) or invalid string like "N/A", "abc"
    if (isNaN(converted) || trimmed === 'N/A') {
      return defaultValue;
    }
    return converted;
  }

  // If already a number, return it
  if (typeof value === 'number') {
    return value;
  }

  // Otherwise return default
  return defaultValue;
}

export function cleanCampaignData(data) {
  return data.map(campaign => {
    return {
      id: campaign.id,
      name: campaign.name?.trim() || 'Unknown Name',
      revenue: convertToNumber(campaign.revenue, null),
      cost: convertToNumber(campaign.cost, null),
      clicks: convertToNumber(campaign.clicks, null)
    };
  });
}



