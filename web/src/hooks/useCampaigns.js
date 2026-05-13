import { useState, useEffect } from 'react'
import { fetchCampaigns } from '../api/campaigns'

export function useCampaigns() {
  const [campaigns, setCampaigns] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const loadCampaigns = async () => {
      try {
        const data = await fetchCampaigns()
        setCampaigns(data)
        console.log(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadCampaigns()
  }, [])

  return { campaigns, loading, error }
}
