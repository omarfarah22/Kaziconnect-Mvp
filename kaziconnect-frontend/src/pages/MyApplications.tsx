
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api/axios'

interface Application {
  _id: string
  status: string
  coverLetter?: string
  createdAt: string
  opportunity: {
    _id: string
    title: string
    organization: string
    location: string
    type: string
  }
}

function MyApplications() {
  const [applications, setApplications] = useState<Application[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function fetchApplications() {
      try {
        const token = localStorage.getItem('access_token')

        const response = await api.get('/applications/my', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })

        setApplications(response.data)
      } catch {
        setError('Unable to load your applications.')
      } finally {
        setLoading(false)
      }
    }

    fetchApplications()
  }, [])

  if (loading) {
    return <p className="applications-message">Loading your applications...</p>
  }

  if (error) {
    return <p className="applications-message error-message">{error}</p>
  }

  return (
    <main className="my-applications-page">
      <section className="applications-heading">
        <h1>My Applications</h1>
        <p>Track the progress of your job and internship applications.</p>
      </section>

      {applications.length === 0 ? (
        <div className="empty-applications">
          <h2>No applications yet</h2>
          <p>You have not submitted any applications.</p>
          <Link className="primary-link" to="/opportunities">
            Explore opportunities
          </Link>
        </div>
      ) : (
        <section className="applications-list">
          {applications.map((application) => (
            <article className="application-card" key={application._id}>
              <div className="application-card-header">
                <span className={`status-badge status-${application.status.toLowerCase()}`}>
                  {application.status}
                </span>
                <span className="application-date">
                  Applied on {new Date(application.createdAt).toLocaleDateString()}
                </span>
              </div>

              <h2>
                {application.opportunity?.title || 'Opportunity unavailable'}
              </h2>

              <p>
                <strong>Organization:</strong>{' '}
                {application.opportunity?.organization || 'Not available'}
              </p>

              <p>
                <strong>Location:</strong>{' '}
                {application.opportunity?.location || 'Not available'}
              </p>

              {application.coverLetter && (
                <div className="cover-letter">
                  <strong>Your cover letter</strong>
                  <p>{application.coverLetter}</p>
                </div>
              )}
            </article>
          ))}
        </section>
      )}

      <div className="applications-back-link">
        <Link to="/opportunities">← Browse opportunities</Link>
      </div>
    </main>
  )
}

export default MyApplications
