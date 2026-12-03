import profile from '../data/profile'

export default function Footer() {
  return (
    <footer className="footer container">
      <p>
        © {new Date().getFullYear()} {profile.name}.
        {' '}All rights reserved.
      </p>
    </footer>
  )
}