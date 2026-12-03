import SocialLinks from '../components/SocialLinks'

export default function Contact() {
  return (
    <section className="page">

      <p className="eyebrow">Get in touch</p>

      <h1 className="page-title">
        Contact<span>.</span>
      </h1>

      <p className="page-description">
        Feel free to reach out to me for research collaborations,
        professional opportunities, or simply to connect.
      </p>

      <div className="contact-information">

        <div className="contact-address">

          <h2>Academic Address</h2>

          <p>Université de Montréal</p>
          <p>Faculté des arts et des sciences</p>
          <p>Département d'informatique et de recherche opérationnelle (DIRO)</p>
          <p>3150 Jean Brillant St.</p>
          <p>Montréal, Québec H3T 1N8, Canada</p>

        </div>

        <SocialLinks />

      </div>

    </section>
  )
}