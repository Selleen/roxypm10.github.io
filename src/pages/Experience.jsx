//const researchExperience = [
//  {
//    id: 1,
//    organization: 'Université de Montréal, Canada',
//    department: 'Département d\'informatique et de recherche opérationnelle (DIRO)',
//    position: "Master's Research",
//    period: 'September 2025 - Present',
//    supervisor: 'Prof. Benoit Baudry',
//    description: `
//      My research focuses on the analysis, re-execution
//      and preservation of software-based artworks,
//      particularly browser-based and generative art.
//      I investigate techniques for identifying software
//      dependencies, analyzing source code and developing
//      methodologies for long-term digital preservation.
//    `,
//    technologies: [
//      'Python',
//      'JavaScript',
//      'p5.js',
//      'Static Analysis',
//      'LLMs',
//    ],
//  },
//  {
//    id: 2,
//    organization: 'University of Havana, Cuba',
//    department: 'Faculty of Mathematics and Computer Science',
//    position: "Bachelor's Thesis",
//    period: 'February 2023 - December 2023',
//    description: `
//      Research in computational mathematics and information
//      theory, focusing on entropy-based analysis of
//      two- and three-dimensional shapes and trajectories.
//      The research involved data encoding, statistical
//      analysis and machine learning techniques.
//    `,
//    technologies: [
//      'Python',
//      'Information Theory',
//      'Machine Learning',
//      'Data Analysis',
//    ],
//  },
//]

const teachingExperience = [
  {
    id: 1,
    course: 'IFT2255',
    name: 'Génie logiciel',
    position: 'Teacher Assistant',
    period: 'Fall 2026',
    //description: `
    //  Evaluation of software engineering projects,
    //  including software architecture, requirements
    //  analysis, UML diagrams, design documentation
    //  and software testing.
    //`,
  },
  {
    id: 2,
    course: 'IFT3225',
    name: 'Technologie de l\'Internet',
    position: 'Teacher Assistant',
    period: 'Summer 2026',
    //description: `
    //  Assisted students with software development
    //  projects, database integration, data collection
    //  infrastructure and technical troubleshooting.
    //`,
  },
  {
    id: 3,
    course: 'IFT3911',
    name: 'Analyse et conception des logiciels',
    position: 'Teacher Assistant',
    period: 'Winter 2026',
    //description: `
    //  Assisted students with software development
    //  projects, database integration, data collection
    //  infrastructure and technical troubleshooting.
    //`,
  },
]

const industrialExperience = [
  {
    id: 1,
    organization: 'IBERANT Technologies',
    position: 'Full Stack Developer',
    client: '',
    period: 'February 2024 - July 2025',
    location: 'Madrid, Spain',

    responsibilities: [
      'Developed and maintained internal web applications using C# and .NET Core backend services.',

      'Built and maintained user interfaces using React.js, TypeScript, HTML, and CSS.',

      'Integrated frontend components with backend services through RESTful APIs.',

      'Worked with Microsoft SQL Server and MySQL to support application data persistence.',

      'Developed and optimized SQL queries to retrieve, process, and manage application data.',

      'Investigated and resolved client-reported production issues under tight deadlines.',

      'Refactored existing code to improve readability, modularity, reusability, and maintainability.',

      'Used Git and Azure DevOps for version control, task tracking, and collaborative development.',

      'Used Visual Studio and SQL Server Management Studio for application debugging and database troubleshooting.',

      'Collaborated within an Agile development team following two-week sprints, daily stand-ups, and sprint reviews.',
    ],

    technologies: [
      'C#',
      '.NET Core',
      'React.js',
      'TypeScript',
      'JavaScript',
      'Microsoft SQL Server',
      'MySQL',
      'HTML',
      'CSS',
      'Visual Studio',
      'SQL Server Management Studio',
      'Microsoft Azure Storage Emulator',
      'Azure DevOps',
    ],
  },
]

export default function Experience() {
  return (
    <section className="page">

      <p className="eyebrow">
        Professional journey
      </p>

      <h1 className="page-title">
        Research and Industrial Experiences<span>.</span>
      </h1>

      {/* RESEARCH EXPERIENCE */}

      {/*<section className="experience-section">

        {/* <h2 className="experience-section-title">
        {/*   Research Experience
        {/* </h2>

        {researchExperience.map(item => (
          <article
            className="experience-item"
            key={item.id}
          >

            <h3 className="experience-organization">
              {item.organization}
            </h3>

            <p className="experience-department">
              {item.department}
            </p>

            <p className="experience-position">
              {item.position}
            </p>

            <p className="experience-period">
              {item.period}
            </p>

            {item.supervisor && (
              <p className="experience-supervisor">
                Supervisor: {item.supervisor}
              </p>
            )}

            <p className="experience-description">
              {item.description}
            </p>

            <div className="experience-skills">

          <span className="skills-label">
            Skills:
          </span>
                
          <div className="tags">
            {item.technologies.map(tech => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
        
        </div>

          </article>
        ))}

      </section>

      {/* TEACHING EXPERIENCE */}

      <section className="experience-section">

        <h2 className="experience-section-title">
          Teaching Experience
        </h2>

        <h3 className="experience-organization">
          Université de Montréal, Canada
        </h3>

        <p className="experience-department">
          Département d\'informatique et de recherche
          opérationnelle (DIRO)
        </p>

        {teachingExperience.map(item => (
          <article
            className="experience-item"
            key={item.id}
          >

            <h3 className="experience-course">
              {item.course} — {item.name}
            </h3>

            <p className="experience-position">
              {item.position}
            </p>

            <p className="experience-period">
              {item.period}
            </p>

            {/* <p className="experience-description">
              {item.description}
            </p> */}

          </article>
        ))}

      </section>

      {/* INDUSTRIAL EXPERIENCE */}

    <section className="experience-section">

      <h2 className="experience-section-title">
        Industrial Experience
      </h2>

      {industrialExperience.map(item => (
        <article
          className="experience-item"
          key={item.id}
        >
        
          <h3 className="experience-organization">
            {item.organization}
          </h3>
      
          <p className="experience-position">
            {item.position}
          </p>
      
          {/*<p className="experience-client">
            Client: {item.client}
          </p>*/}
      
          <p className="experience-period">
            {item.period} · {item.location}
          </p>
      
          {/* Responsibilities and Contributions */}
      
          <div className="experience-details">
      
            <h4 className="experience-subtitle">
              Responsibilities and Contributions
            </h4>
      
            <ul className="experience-responsibilities">
      
              {item.responsibilities.map((task, index) => (
                <li key={index}>
                  {task}
                </li>
              ))}

            </ul>
            
          </div>
            
          {/* Technologies */}
            
          <div className="experience-details">
            
            <h4 className="experience-subtitle">
              Technologies
            </h4>
            
            <div className="experience-skills">
            
              <div className="tags">
            
                {item.technologies.map(tech => (
                  <span key={tech}>{tech}</span>
                ))}

              </div>
              
            </div>
              
          </div>
              
        </article>
      ))}

    </section>
    </section>
  )
}
