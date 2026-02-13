import './Hero.css'

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="grid-bg"></div>
      <div className="hero-container">
        <div className="hero-content">
          <h1>Hi, I'm <span className="name-highlight">Diwakar Kumar</span></h1>
          <p className="subtitle">&lt; Frontend Developer /&gt;</p>
          <p className="description">
            Building modern, responsive web applications with React, Next.js, and TypeScript. 
            Currently crafting user experiences at Infosys. Passionate about clean code and pixel-perfect interfaces.
          </p>
          <div className="cta-group">
            <a href="#projects" className="btn">View Projects</a>
            <a href="#contact" className="btn btn-secondary">Get in Touch</a>
          </div>

          <div className="stats">
            <div className="stat-item">
              <div className="stat-number">400+</div>
              <div className="stat-label">LeetCode Problems</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">1650</div>
              <div className="stat-label">Max Rating</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">20+</div>
              <div className="stat-label">Contests</div>
            </div>
          </div>
        </div>

        <div className="hero-image">
          <div className="profile-container">
            <img src="/profile.jpg" alt="Diwakar Kumar" className="profile-img" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
