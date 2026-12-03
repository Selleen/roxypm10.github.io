import { FiDownload } from 'react-icons/fi'
import profile from '../data/profile'

const education = [
  {
    university: 'Université de Montréal, Canada',
    department: 'Département d\'informatique et de recherche opérationnelle (DIRO)',
    degree: "Master's in Computer Science - Software Engineering",
    period: 'September 2025 - Present',
  },
  {
    university: 'University of Havana, Cuba',
    department: 'Faculty of Mathematics and Computer Science',
    degree: 'Bachelor of Science in Computer Science',
    period: 'September 2019 - January 2024',
  },
]

export default function About() {
  return (
    <section className="page">

      <p className="eyebrow">
        Get to know me
      </p>

      <h1 className="page-title">
        About me<span>.</span>
      </h1>

      <p className="page-description">
        My name is Roxana Peña Mendieta and I'm currently
        pursuing a Master's degree in Computer Science with a specialization in Software Engineering 
        at Université de Montréal.

        I'm working under the supervision of Prof. Benoit
        Baudry in the preservation of digital artworks,
        particularly browser-based artworks.

        My research interests focus on generative art,
        re-execution, developing new techniques and
        methodologies to preserve the software and cultural
        heritage of digital art.
      </p>

      {/* Education */}
      <section className="education-section">

        <h2 className="section-title">
          Education
        </h2>

        <div className="education-list">

          {education.map(item => (
            <article
              className="education-item"
              key={item.university}
            >

              <h3 className="education-university">
                {item.university}
              </h3>

              <p className="education-department">
                {item.department}
              </p>

              <p className="education-degree">
                {item.degree}
              </p>

              <p className="education-period">
                {item.period}
              </p>

            </article>
          ))}

        </div>

      </section>

      {/* Curriculum Vitae */}
      {profile.cv && (
        <div className="cv-section">

          <a
            href={profile.cv}
            download="Roxana_Pena_Mendieta_CV.pdf"
            className="button primary"
          >
            <FiDownload />
            Download CV
          </a>

        </div>
      )}

    </section>
  )
}