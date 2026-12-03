import profile from '../data/profile'
import SocialLinks from '../components/SocialLinks'
import ArtworkBackground from '../components/ArtworkBackground'

export default function Home() {
  return (
    <div className="home-page">

      {/* Generative artwork background */}
      <ArtworkBackground />

      {/* Homepage content */}
      <section className="hero">

        <div className="hero-text">

          <p className="eyebrow">
            Hello, my name is
          </p>

          <h1>
            {profile.name}<span>.</span>
          </h1>

          <h2>{profile.role}</h2>

          <p className="hero-description">
            I'm currently pursuing a
            Master's degree in Computer Science with a specialization
            in Software Engineering at Université de Montréal. 
            My research interests focus on digital artworks, 
            especially generative art, and on developing new techniques and
            methodologies to preserve the software and
            cultural heritage of digital art.
          </p>

          <p className="location">
            {profile.location}
          </p>

        </div>

        <div className="hero-profile">

          <div className="portrait">
            <img
              src={profile.photo}
              alt={profile.name}
            />
          </div>

          <SocialLinks />

        </div>

      </section>

    </div>
  )
}