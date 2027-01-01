
import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-content">
          <p className="tagline">YOUR FUTURE STARTS HERE</p>

          <h1>
            Discover Opportunities.
            <br />
            <span>Build Your Future.</span>
          </h1>

          <p className="hero-description">
            Find jobs, internships and industrial attachments
            in one place. Connect with opportunities and take
            the next step in your career.
          </p>

          <div className="hero-buttons">
            <Link to="/opportunities" className="hero-primary-btn">
              Explore Opportunities <span>→</span>
            </Link>

            <Link to="/register" className="hero-secondary-btn">
              Join KaziConnect
            </Link>
          </div>
        </div>
      </section>

      <section className="search-section">
        <h2>Find your next opportunity</h2>
        <p>Search for jobs, internships and attachments.</p>

        <div className="search-box">
          <input
            type="text"
            placeholder="Enter job title or keyword"
          />

          <input
            type="text"
            placeholder="Enter location"
          />

          <Link to="/opportunities" className="search-button">
            Search
          </Link>
        </div>
      </section>

      <section className="categories-section">
        <h2>Explore opportunities</h2>

        <div className="category-grid">
          <Link to="/opportunities" className="category-card">
            <h3>Jobs</h3>
            <p>Discover available employment opportunities.</p>
            <span>Explore jobs →</span>
          </Link>

          <Link to="/opportunities" className="category-card">
            <h3>Internships</h3>
            <p>Gain experience and develop your skills.</p>
            <span>Find internships →</span>
          </Link>

          <Link to="/opportunities" className="category-card">
            <h3>Attachments</h3>
            <p>Find industrial attachment opportunities.</p>
            <span>Find attachments →</span>
          </Link>
        </div>
      </section>

      <section className="about-section">
        <h2>Connecting talent to opportunity</h2>
        <p>
          KaziConnect makes it easier for young people to
          discover opportunities, apply and track applications.
        </p>

        <Link to="/register" className="hero-primary-btn">
          Get Started Today →
        </Link>
      </section>
    </div>
  )
}

export default Home
