
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import api from '../api/axios'

interface Opportunity {
  _id: string
  title: string
  organization: string
  location: string
  type: string
  description: string
  requirements?: string[]
  deadline?: string
}

function OpportunityDetails() {
  const { id } = useParams()

  const [opportunity, setOpportunity] = useState<Opportunity | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [coverLetter, setCoverLetter] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [applicationMessage, setApplicationMessage] = useState('')
  const [applicationError, setApplicationError] = useState('')

  useEffect(() => {
    async function fetchDetails() {
      try {
        const response = await api.get(`/opportunities/${id}`)
        setOpportunity(response.data)
      } catch {
        setError('Unable to load opportunity details.')
      } finally {
        setLoading(false)
      }
    }

    fetchDetails()
  }, [id])

  async function handleApply(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    setSubmitting(true)
    setApplicationMessage('')
    setApplicationError('')

    try {
      const token = localStorage.getItem('access_token')

      if (!token) {
        setApplicationError('Please log in before applying.')
        return
      }

      await api.post(
        '/applications',
        {
          opportunityId: id,
          coverLetter,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      )

      setApplicationMessage('Your application was submitted successfully!')
      setCoverLetter('')
    } catch (err: any) {
      setApplicationError(
        err.response?.data?.message || 'Unable to submit your application.',
      )
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <p>Loading opportunity details...</p>
  if (error) return <p role="alert">{error}</p>
  if (!opportunity) return <p>Opportunity not found.</p>

  return (
    <div className="opportunities-page">
      <div className="opportunity-card">
        <div className="opportunity-info">
          <span className="opportunity-type">{opportunity.type}</span>

          <h1>{opportunity.title}</h1>
          <h3>{opportunity.organization}</h3>

          <p>Location: {opportunity.location}</p>
          <p>{opportunity.description}</p>

          <h3>Requirements</h3>

          {opportunity.requirements?.length ? (
            <ul>
              {opportunity.requirements.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          ) : (
            <p>No requirements listed.</p>
          )}

          {opportunity.deadline && (
            <p>
              Application deadline:{' '}
              {new Date(opportunity.deadline).toLocaleDateString()}
            </p>
          )}
        </div>
      </div>

      <div className="opportunity-card">
        <div className="opportunity-info">
          <h2>Apply for this opportunity</h2>

          <form onSubmit={handleApply}>
            <label htmlFor="coverLetter">Cover Letter</label>

            <textarea
              id="coverLetter"
              value={coverLetter}
              onChange={(event) => setCoverLetter(event.target.value)}
              placeholder="Explain why you are interested in this opportunity..."
              rows={6}
              maxLength={1000}
            />

            <button type="submit" disabled={submitting}>
              {submitting ? 'Submitting...' : 'Submit Application'}
            </button>
          </form>

          {applicationMessage && (
            <p role="status">{applicationMessage}</p>
          )}

          {applicationError && (
            <p role="alert">{applicationError}</p>
          )}
        </div>
      </div>

      <Link to="/opportunities">← Back to opportunities</Link>
    </div>
  )
}

export default OpportunityDetails
