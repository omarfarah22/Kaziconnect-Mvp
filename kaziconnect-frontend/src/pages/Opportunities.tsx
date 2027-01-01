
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

interface OpportunitiesResponse {
  data: Opportunity[]
  total: number
  page: number
  limit: number
  totalPages: number
}

function Opportunities() {
  const [opportunities, setOpportunities] = useState<Opportunity[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [total, setTotal] = useState(0)

  const [type, setType] = useState('')
  const [location, setLocation] = useState('')
  const [keyword, setKeyword] = useState('')

  useEffect(() => {
    async function fetchOpportunities() {
      try {
        setLoading(true)
        setError('')

        const response = await api.get<OpportunitiesResponse>(
          '/opportunities',
          {
            params: {
              page,
              limit: 5,
              type,
              location,
              keyword,
            },
          },
        )

        setOpportunities(response.data.data)
        setTotal(response.data.total)
        setTotalPages(response.data.totalPages)
      } catch (error) {
        console.error('Failed to fetch opportunities:', error)
        setError('Unable to load opportunities. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    fetchOpportunities()
  }, [page, type, location, keyword])

  function handleFilterChange() {
    setPage(1)
  }

  return (
    <div className="opportunities-page">
      <section className="opportunities-header">
        <h1>Explore Opportunities</h1>
        <p>Find jobs, internships and attachments that match your goals.</p>
      </section>

      <section className="opportunities-filters">
        <input
          type="text"
          placeholder="Search opportunities..."
          value={keyword}
          onChange={(e) => {
            setKeyword(e.target.value)
            handleFilterChange()
          }}
        />

        <input
          type="text"
          placeholder="Filter by location..."
          value={location}
          onChange={(e) => {
            setLocation(e.target.value)
            handleFilterChange()
          }}
        />

        <select
          value={type}
          onChange={(e) => {
            setType(e.target.value)
            handleFilterChange()
          }}
        >
          <option value="">All opportunity types</option>
          <option value="job">Jobs</option>
          <option value="internship">Internships</option>
          <option value="attachment">Attachments</option>
        </select>
      </section>

      <p>Showing {opportunities.length} of {total} opportunities</p>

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

      {!loading && !error && totalPages > 1 && (
        <div className="pagination-controls">
          <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
          >
            Previous
          </button>

          <span>
            Page {page} of {totalPages}
          </span>

          <button
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
          >
            Next
          </button>
        </div>
      )}
    </div>
  )
}

export default Opportunities
