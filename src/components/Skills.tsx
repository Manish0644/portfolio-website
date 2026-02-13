import './Skills.css'

interface Skill {
  category: string
  skills: string[]
}

const skillsData: Skill[] = [
  {
    category: 'Frontend',
    skills: ['React', 'Next.js', 'Redux', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'TailwindCSS']
  },
  {
    category: 'Backend',
    skills: ['Node.js', 'Express.js', 'REST APIs']
  },
  {
    category: 'Database',
    skills: ['MongoDB', 'Firebase', 'Firestore']
  },
  {
    category: 'Tools & Others',
    skills: ['Git', 'GitHub', 'VS Code', 'Postman', 'C++', 'DSA']
  }
]

const Skills = () => {
  return (
    <section className="section reveal" id="skills">
      <div className="section-header">
        <h2 className="section-title">Technical Skills</h2>
        <p className="section-subtitle">// Technologies I work with</p>
      </div>

      <div className="skills-grid">
        {skillsData.map((skillGroup) => (
          <div key={skillGroup.category} className="skill-category">
            <h3>{skillGroup.category}</h3>
            <div className="skill-list">
              {skillGroup.skills.map((skill) => (
                <span key={skill} className="skill-tag">{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills
