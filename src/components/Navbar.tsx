import { useEffect, useState } from 'react'
import './Navbar.css'

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault()
    const element = document.querySelector(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        <div className="logo">&lt;DK/&gt;</div>
        <ul className="nav-links">
          <li><a href="#about" onClick={(e) => handleClick(e, '#about')}>About</a></li>
          <li><a href="#skills" onClick={(e) => handleClick(e, '#skills')}>Skills</a></li>
          <li><a href="#projects" onClick={(e) => handleClick(e, '#projects')}>Projects</a></li>
          <li><a href="#experience" onClick={(e) => handleClick(e, '#experience')}>Experience</a></li>
          <li><a href="#contact" onClick={(e) => handleClick(e, '#contact')}>Contact</a></li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
