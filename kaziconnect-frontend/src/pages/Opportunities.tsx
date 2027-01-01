
import { useEffect, useState } from 'react'
import api from '../api/axios'
import { Link } from 'react-router-dom'

interface Opportunity {
  _id: string
  title: string
  organization: string
  location: string
  type: string
  description: string
}

function Opportunities() {
  const [opportunities, setOpportunities] = useState<Opportunity[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function fetchOpportunities() {
      try {
        const response = await api.get('/opportunities')
        setOpportunities(response.data)
      } catch (error) {
        console.error('Failed to fetch opportunities:', error)
        setError('Unable to load opportunities. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    fetchOpportunities()
  }, [])

  return (
    <div className="opportunities-page">
      <section className="opportunities-header">
        <h1>Explore Opportunities</h1>
        <p>Find jobs, internships and attachments that match your goals.</p>
      </section>

      <section className="opportunities-list">
        {loading && <p>Loading opportunities...</p>}

        {error && <p role="alert">{error}</p>}

        {!loading && !error && opportunities.length === 0 && (
          <p>No opportunities are available at the moment.</p>
        )}

        {!loading && !error && opportunities.map((opportunity) => (
          <div className="opportunity-card" key={opportunity._id}>
            <div className="opportunity-info">
              <span className="opportunity-type">
                {opportunity.type}
              </span>

              <h2>{opportunity.title}</h2>

              <p className="organization">
                {opportunity.organization}
              </p>

              <p className="location">
                Location: {opportunity.location}
              </p>

              <p>{opportunity.description}</p>
            </div>

            <Link
  to={`/opportunities/${opportunity._id}`}
  className="register-btn"
>
  View Details
</Link>
          </div>
        ))}
      </section>
    </div>
  )
}

export default Opportunities
