import {
  FaLinkedin,
  FaGithub,
  FaEnvelope,
} from 'react-icons/fa'

import profile from '../data/profile'

export default function SocialLinks() {
  return (
    <div className="social-links">

      {profile.linkedin && (
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          title="LinkedIn"
        >
          <FaLinkedin />
        </a>
      )}

      <a
        href={profile.github}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub"
        title="GitHub"
      >
        <FaGithub />
      </a>

      <a
        href={`mailto:${profile.email}`}
        aria-label="Email"
        title="Send me an email"
      >
        <FaEnvelope />
      </a>

    </div>
  )
}