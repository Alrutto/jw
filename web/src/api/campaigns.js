const API_BASE_URL = 'http://localhost:3000';

/**
 * Fetch all campaigns from the API
 * @returns {Promise<Array>} Array of campaigns
 * @throws {Error} If the fetch fails
 */
export const fetchCampaigns = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/campaigns`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching campaigns:', error);
    throw error;
  }
};
