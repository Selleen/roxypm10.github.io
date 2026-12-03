import { FiFileText, FiGithub, FiDatabase } from 'react-icons/fi'
import profile from '../data/profile'

const publications = [
  {
    id: 1,
    title: 'Art in humanity\'s code',
    authors: [
      'Benoit Baudry',
      'Yogya Gamage',
      'Nadia Gonzalez Fernandez',
      'Lena MK',
      'Roxana Pena Mendieta',
      'Rafaela Souza Pinter',
      'Stephano Zacchiroli.'
    ],
    venue: 'IEEE Transactions on Software Engineering',
    year: 2026,
    paper: 'https://arxiv.org/abs/2608.05174',
    code: 'https://github.com/sparkrew/art-in-humanitys-code',
    dataset: 'https://zenodo.org/records/20184094',
  },
  {
    id: 2,
    title: 'Trajectory classification through Freema\'ns curve encoding and entropic analysis',
    authors: [
      'Roxana Peña Mendieta',
      'Ania Mesa-Rodríguez',
      'Daniel Estevez-Moya',
      'Julio Horra',
      'Ernesto Estevez-Rams',
      'Holger Kantz'
    ],
    venue: 'PLOS ONE Journal',
    year: 2025,
    paper: 'https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0334694',
  },
]

export default function Research() {

  const years = [...new Set(
    publications.map(item => item.year)
  )].sort((a, b) => b - a)

  const normalizeName = name =>
   name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    
  return (
    <section className="page">

      <p className="eyebrow">
        Academic work
      </p>

      <h1 className="page-title">
        Publications<span>.</span>
      </h1>

      <div className="publications-list">

        {years.map(year => (
          <section
            className="publication-group"
            key={year}
          >

            <h2 className="publication-year">
              {year}
            </h2>

            {publications
              .filter(item => item.year === year)
              .map(item => (

                <article
                  className="publication-item"
                  key={item.id}
                >

                  <h3 className="publication-title">
                    {item.title}
                  </h3>

                  <p className="publication-authors">
                    {item.authors.map((author, index) => (
                      <span key={index}>

                        {normalizeName(author) === normalizeName(profile.name) ? (
                          <strong>{author}</strong>
                        ) : (
                          author
                        )}

                        {index < item.authors.length - 1
                          ? ', '
                          : ''}

                      </span>
                    ))}
                  </p>

                  <p className="publication-venue">
                    {item.venue}
                  </p>

                  <div className="publication-links">

                    {item.paper && (
                      <a
                        href={item.paper}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <FiFileText />
                        Paper
                      </a>
                    )}

                    {item.code && (
                      <a
                        href={item.code}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <FiGithub />
                        Code
                      </a>
                    )}

                    {item.dataset && (
                      <a
                        href={item.dataset}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <FiDatabase />
                        Dataset
                      </a>
                    )}

                  </div>

                </article>
              ))}
          </section>
        ))}

      </div>

    </section>
  )
}