import "./Footer.css";
import { FaGithub, FaLinkedin, FaEnvelope, FaInstagram } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <p>© 2026 <a href="https://rushikesh5102.github.io/" style={{ color: "inherit", textDecoration: "none", fontWeight: 600 }}>Rushikesh Pattiwar</a> · Built in Pune, India</p>

        <div className="social-icons">
          <a
            href="https://github.com/Rushikesh5102"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/rushikeshpattiwar"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedin />
          </a>
          <a
            href="mailto:pattiwarrushikesh5102@gmail.com"
            aria-label="Email"
          >
            <FaEnvelope />
          </a>
          <a
            href="https://www.instagram.com/rushikeshpattiwar"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
          >
            <FaInstagram />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
