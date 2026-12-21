import "./Header.css";
import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faInstagram, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { faBars, faXmark } from "@fortawesome/free-solid-svg-icons";

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNav = (sectionId) => (e) => {
    e.preventDefault();
    setMenuOpen(false);
    if (sectionId === "project" && location.pathname === "/projects") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const scrollToEl = () => {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    };
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(scrollToEl, 120);
    } else {
      scrollToEl();
    }
  };

  return (
    <header className={scrolled ? "header scroll" : "header"}>
      <div className="logo">
        <h1>
          <a
            href="https://rushikesh5102.github.io/rushikesh-portfolio/"
            style={{ color: "inherit", textDecoration: "none" }}
          >
            <span>R</span>ushikesh
          </a>
        </h1>
      </div>

      <ul className="links">
        <li><a href="#hero" onClick={handleNav("hero")}>Home</a></li>
        <li><a href="#about" onClick={handleNav("about")}>About</a></li>
        <li><a href="#project" onClick={handleNav("project")}>Project</a></li>
        <li><a href="#serv" onClick={handleNav("serv")}>Expertise</a></li>
        <li><a href="#contact" onClick={handleNav("contact")}>Contact</a></li>
      </ul>

      <ul className="icons">
        <li>
          <a
            href="https://github.com/Rushikesh5102"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <FontAwesomeIcon icon={faGithub} />
          </a>
        </li>
        <li>
          <a
            href="https://www.instagram.com/rushikeshpattiwar"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
          >
            <FontAwesomeIcon icon={faInstagram} />
          </a>
        </li>
        <li>
          <a
            href="https://www.linkedin.com/in/rushikeshpattiwar"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <FontAwesomeIcon icon={faLinkedin} />
          </a>
        </li>
      </ul>

      <button
        type="button"
        className="mobile-menu-btn"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((prev) => !prev)}
      >
        <FontAwesomeIcon icon={menuOpen ? faXmark : faBars} />
      </button>

      {menuOpen && (
        <div className="mobile-drawer">
          <ul className="mobile-links">
            <li><a href="#hero" onClick={handleNav("hero")}>Home</a></li>
            <li><a href="#about" onClick={handleNav("about")}>About</a></li>
            <li><a href="#project" onClick={handleNav("project")}>Project</a></li>
            <li><a href="#serv" onClick={handleNav("serv")}>Expertise</a></li>
            <li><a href="#contact" onClick={handleNav("contact")}>Contact</a></li>
          </ul>
          <ul className="mobile-icons">
            <li>
              <a href="https://github.com/Rushikesh5102" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <FontAwesomeIcon icon={faGithub} />
              </a>
            </li>
            <li>
              <a href="https://www.instagram.com/rushikeshpattiwar" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <FontAwesomeIcon icon={faInstagram} />
              </a>
            </li>
            <li>
              <a href="https://www.linkedin.com/in/rushikeshpattiwar" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <FontAwesomeIcon icon={faLinkedin} />
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}

export default Header;
