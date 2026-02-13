import './Contact.css'
import { FaGithub, FaLinkedin, FaPhoneAlt } from "react-icons/fa"
import { SiLeetcode, SiGeeksforgeeks } from "react-icons/si"
import { HiMail } from "react-icons/hi"
import { SiCodingninjas } from "react-icons/si"

const Contact = () => {
  return (
    <section className="section contact reveal" id="contact">
      <div className="section-header">
        <h2 className="section-title">Let's Connect</h2>
        <p className="section-subtitle">
          // Get in touch for opportunities or collaborations
        </p>
      </div>

      <div className="contact-links">

        {/* Email */}
        <a href="mailto:diwakarwork2023@gmail.com" className="contact-link">
          <HiMail className="contact-icon" />
          <span>Email</span>
        </a>

        {/* GitHub */}
        <a
          href="https://github.com/Manish0644"
          className="contact-link"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaGithub className="contact-icon" />
          <span>GitHub</span>
        </a>

        {/* LinkedIn */}
        <a
          href="https://www.linkedin.com/in/diwakar-kumar-b753311b7/"
          className="contact-link"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaLinkedin className="contact-icon" />
          <span>LinkedIn</span>
        </a>

        {/* LeetCode */}
        <a
          href="https://leetcode.com/u/decay_123/"
          className="contact-link"
          target="_blank"
          rel="noopener noreferrer"
        >
          <SiLeetcode className="contact-icon" />
          <span>LeetCode</span>
        </a>

        {/* Coding Ninjas */}
        <a
          href="https://www.naukri.com/code360/profile/DECAY"
          className="contact-link"
          target="_blank"
          rel="noopener noreferrer"
        >
          <SiCodingninjas className="contact-icon" />
          <span>Coding Ninjas</span>
        </a>

        {/* GeeksforGeeks */}
        <a
          href="https://www.geeksforgeeks.org/profile/diwakarkumar0644"
          className="contact-link"
          target="_blank"
          rel="noopener noreferrer"
        >
          <SiGeeksforgeeks className="contact-icon" />
          <span>GeeksforGeeks</span>
        </a>

        {/* Phone */}
        <a href="tel:+916201028313" className="contact-link">
          <FaPhoneAlt className="contact-icon" />
          <span>+91 6201028313</span>
        </a>

      </div>
    </section>
  )
}

export default Contact
