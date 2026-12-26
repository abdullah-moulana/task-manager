import { Link, NavLink } from 'react-router-dom'

export default function Navbar() {
  return (
    <header className="navbar">
      <Link to="/">
        <img className="logo" src={`${import.meta.env.BASE_URL}logo.png`} alt="MyTracker home" />
      </Link>

      <nav aria-label="Main">
        <NavLink to="/" end className="nav-link">Home</NavLink>
        <NavLink to="/tasks" className="nav-link">My Tasks</NavLink>
        <NavLink to="/login" className="login-button">Login</NavLink>
      </nav>
    </header>
  )
}