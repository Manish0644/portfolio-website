import './Projects.css'

interface Project {
  id: number
  icon: string
  title: string
  description: string
  technologies: string[]
  github?: string
  demo?: string
}

const projectsData: Project[] = [
  {
    id: 1,
    icon: '🎬',
    title: 'NetflixGPT',
    description: 'AI-powered movie recommendation app combining Netflix UI with GPT intelligence. Features authentication, personalized search, and TMDB integration for comprehensive movie data.',
    technologies: ['React', 'Redux', 'TailwindCSS', 'Firebase', 'OpenAI API', 'TMDB API'],
    github: 'https://github.com/diwakar',
    demo: '#'
  },
  {
    id: 2,
    icon: '💼',
    title: 'Personal Portfolio',
    description: 'Responsive admin dashboard and portfolio showcasing frontend skills with clean, production-ready code. Features modular architecture and real-world UI patterns.',
    technologies: ['React', 'TypeScript', 'TailwindCSS', 'Vercel'],
    github: 'https://github.com/diwakar',
    demo: '#'
  }
]

const Projects = () => {
  return (
    <section className="section projects reveal" id="projects">
      <div className="section-header">
        <h2 className="section-title">Featured Projects</h2>
        <p className="section-subtitle">// Some things I've built</p>
      </div>

      <div className="project-grid">
        {projectsData.map((project) => (
          <div key={project.id} className="project-card">
            <div className="project-header">
              <div className="project-icon">{project.icon}</div>
            </div>
            <div className="project-content">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-tech">
                {project.technologies.map((tech) => (
                  <span key={tech} className="tech-tag">{tech}</span>
                ))}
              </div>
              <div className="project-links">
                {project.github && (
                  <a href={project.github} className="project-link" target="_blank" rel="noopener noreferrer">
                    GitHub
                  </a>
                )}
                {project.demo && (
                  <a href={project.demo} className="project-link" target="_blank" rel="noopener noreferrer">
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects
