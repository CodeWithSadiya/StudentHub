
import { NavLink } from 'react-router-dom'
import './Navbar.css'

function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" className="nav-logo">
        <span className="logo-icon">🎓</span>
        <span>Student<span className="logo-highlight">Hub</span></span>
      </NavLink>

      <div className="nav-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/student-life">Student Life</NavLink>
        <NavLink to="/resources">Resources</NavLink>
        <NavLink to="/news">Hub News</NavLink>
        <NavLink to="/directory">Student Directory</NavLink>
        <NavLink to="/admin">Admin Dashboard</NavLink>
      </div>
    </nav>
  )
}

export default Navbar
