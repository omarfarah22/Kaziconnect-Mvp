
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'

import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Opportunities from './pages/Opportunities'
import OpportunityDetails from './pages/OpportunityDetails'
import MyApplications from './pages/MyApplications'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <header className="navbar">
          <Link to="/" className="logo">
            Kazi<span>Connect</span>
          </Link>

          <nav className="main-nav">
            <Link to="/">Home</Link>
            <Link to="/opportunities">Opportunities</Link>
          </nav>

          <div className="nav-buttons">
            <Link to="/my-applications" className="nav-button nav-applications">
              My Applications
            </Link>

            <Link to="/login" className="nav-button nav-login">
              Login
            </Link>

            <Link to="/register" className="nav-button nav-start">
              Get Started
            </Link>
          </div>
        </header>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/opportunities" element={<Opportunities />} />
          <Route path="/opportunities/:id" element={<OpportunityDetails />} />
          <Route path="/my-applications" element={<MyApplications />} />
        </Routes>

        <footer>
          <h3>KaziConnect</h3>
          <p>Connecting people to opportunities.</p>
          <p>© 2027 KaziConnect. All rights reserved.</p>
        </footer>
      </div>
    </BrowserRouter>
  )
}

export default App
