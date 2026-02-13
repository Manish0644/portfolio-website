import './Experience.css'

const Experience = () => {
  return (
    <section className="section reveal" id="experience">
      <div className="section-header">
        <h2 className="section-title">Work Experience</h2>
        <p className="section-subtitle">// My professional journey</p>
      </div>

      <div className="timeline">
        <div className="timeline-item">
          <div className="timeline-date">August 2024 – Present</div>
          <h3>Frontend Developer</h3>
          <h4>Infosys</h4>
          <ul>
            <li>Developing responsive, production-ready UI using React, Next.js, and JavaScript</li>
            <li>Integrating REST APIs for dynamic data handling and workflow-driven journeys</li>
            <li>Implementing robust form validations to improve data accuracy</li>
            <li>Collaborating in Agile environment with Git/GitHub-based code reviews</li>
            <li>Working closely with backend and QA teams for smooth feature delivery</li>
            <li>Ensuring cross-browser compatibility and responsive behavior across multiple screen sizes</li>
            <li>Following clean coding practices and maintaining reusable component standards</li>
          </ul>
        </div>
      </div>
    </section>
  )
}

export default Experience
