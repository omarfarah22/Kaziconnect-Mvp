import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../api/axios'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()

  async function handleLogin(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setMessage('')
    setLoading(true)

    try {
      const response = await api.post('/users/login', {
        email,
        password,
      })

      const { access_token, user } = response.data

      localStorage.setItem('access_token', access_token)
      localStorage.setItem('user', JSON.stringify(user))

      navigate('/opportunities')
    } catch (error: any) {
      const errorMessage = error.response?.data?.message

      setMessage(
        Array.isArray(errorMessage)
          ? errorMessage.join(', ')
          : errorMessage || 'Login failed. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="login-page">
      <div className="login-card">
        <div className="login-heading">
          <h1>Welcome Back!</h1>
          <p>Log in to continue your journey with KaziConnect.</p>
        </div>

        <form onSubmit={handleLogin} className="login-form">
          <div className="login-field">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>

          <div className="login-field">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="login-submit"
            disabled={loading}
          >
            {loading ? 'Logging in...' : 'Login to Account'}
          </button>
        </form>

        {message && (
          <p role="status" className="login-message">
            {message}
          </p>
        )}

        <div className="login-footer">
          <p>
            Don't have an account?
            {' '}
            <Link to="/register">Create an account</Link>
          </p>
        </div>
      </div>
    </main>
  )
}

export default Login