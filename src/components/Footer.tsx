import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div>
          <img src={`${import.meta.env.BASE_URL}logo.png`} alt="MyTracker" width="190" height="44" />
          <p>Add, track and finish your tasks in one place.</p>
        </div>

        <nav aria-label="Quick links">
          <h2>Quick links</h2>
          <Link to="/">Home</Link>
          <Link to="/tasks">My Tasks</Link>
          <Link to="/login">Login</Link>
        </nav>
      </div>

      <p className="footer-bottom">© 2027 MyTracker. All rights reserved.</p>
    </footer>
  )
}