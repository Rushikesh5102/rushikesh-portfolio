import "./Footer.css";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <p>
          © 2026{" "}
          <a
            href="https://rushikesh5102.github.io/rushikesh-portfolio/"
            style={{ color: "inherit", textDecoration: "none" }}
          >
            Rushikesh Pattiwar
          </a>
        </p>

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
