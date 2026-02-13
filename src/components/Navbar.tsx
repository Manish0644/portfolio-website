import { useEffect, useState } from "react";
import "./Navbar.css";

const Navbar = () => {
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [open, setOpen] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Mobile menu open ho to body scroll lock
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const handleClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    e.preventDefault();

    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setOpen(false); // ✅ mobile menu close after click
  };

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="navbar-container">
        <a
          href="#home"
          className="logo"
          onClick={(e) => handleClick(e, "#home")}
          aria-label="Go to Home"
        >
          &lt;DK/&gt;
        </a>

        {/* ✅ Hamburger */}
        <button
          type="button"
          className={`menu-btn ${open ? "open" : ""}`}
          onClick={() => setOpen((p) => !p)}
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="mobile-nav"
        >
          <span />
          <span />
          <span />
        </button>

        {/* Desktop nav */}
        <ul className="nav-links desktop">
          <li><a href="#about" onClick={(e) => handleClick(e, "#about")}>About</a></li>
          <li><a href="#skills" onClick={(e) => handleClick(e, "#skills")}>Skills</a></li>
          <li><a href="#projects" onClick={(e) => handleClick(e, "#projects")}>Projects</a></li>
          <li><a href="#experience" onClick={(e) => handleClick(e, "#experience")}>Experience</a></li>
          <li><a href="#contact" onClick={(e) => handleClick(e, "#contact")}>Contact</a></li>
        </ul>
      </div>

      {/* Mobile dropdown */}
      <div id="mobile-nav" className={`mobile-menu ${open ? "show" : ""}`}>
        <ul className="nav-links mobile">
          <li><a href="#about" onClick={(e) => handleClick(e, "#about")}>About</a></li>
          <li><a href="#skills" onClick={(e) => handleClick(e, "#skills")}>Skills</a></li>
          <li><a href="#projects" onClick={(e) => handleClick(e, "#projects")}>Projects</a></li>
          <li><a href="#experience" onClick={(e) => handleClick(e, "#experience")}>Experience</a></li>
          <li><a href="#contact" onClick={(e) => handleClick(e, "#contact")}>Contact</a></li>
        </ul>
      </div>

      {/* overlay */}
      <div
        className={`menu-overlay ${open ? "show" : ""}`}
        onClick={() => setOpen(false)}
      />
    </nav>
  );
};

export default Navbar;
