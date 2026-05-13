import { useCampaigns } from './hooks/useCampaigns'

import './App.css'

function App() {
  const { campaigns, loading, error } = useCampaigns()

  return (
    <div className="app">
      {loading && <p>Loading campaigns...</p>}
      {error && <p>Error: {error}</p>}
      {!loading && !error && (
        <table className="campaigns-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Campaign Name</th>
              <th>Revenue</th>
              <th>Cost</th>
              <th>Clicks</th>
              <th>ROAS Index</th>
              <th>Priority Score</th>
            </tr>
          </thead>
          <tbody>
            {campaigns.map((campaign) => (
              <tr key={campaign.id}>
                <td>{campaign.id}</td>
                <td>{campaign.name}</td>
                <td>${campaign.revenue?.toLocaleString() || '0'}</td>
                <td>${campaign.cost?.toLocaleString() || '0'}</td>
                <td>{campaign.clicks?.toLocaleString() || '0'}</td>
                <td>{campaign.roasIndex ? campaign.roasIndex.toFixed(2) : '—'}</td>
                <td>{campaign.priorityScore || '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

export default App
