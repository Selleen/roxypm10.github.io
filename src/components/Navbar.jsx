import { NavLink } from 'react-router-dom'
import { FiMoon, FiSun } from 'react-icons/fi'
import profile from '../data/profile'

const links = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Research', path: '/research' },
  { name: 'Experience', path: '/experience' },
  { name: 'Contact', path: '/contact' },
]

export default function Navbar({ dark, setDark }) {
  return (
    <header className="header">
      <nav className="navbar container">

        <NavLink to="/" className="logo" end>
          {profile.name}
        </NavLink>

        <div className="nav-links">
          {links.map(link => (
            <NavLink
              key={link.name}
              to={link.path}
              end={link.path === '/'}
              className={({ isActive }) =>
                isActive ? 'nav-link active' : 'nav-link'
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        <button
          type="button"
          className={`theme-toggle ${dark ? 'is-dark' : ''}`}
          onClick={() => setDark(!dark)}
          aria-label="Toggle dark mode"
          aria-pressed={dark}
        >
          <span className="theme-thumb">
            {dark ? <FiMoon /> : <FiSun />}
          </span>
        </button>

      </nav>
    </header>
  )
}