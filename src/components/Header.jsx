import "./Header.css";
import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faInstagram, faLinkedin } from "@fortawesome/free-brands-svg-icons";

function WeaponMenuIcon({ open }) {
  return (
    <svg
      className={open ? "weapon-icon is-open" : "weapon-icon"}
      viewBox="0 0 44 44"
      width="28"
      height="28"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="bhalaShaft" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#8c6d3a" />
          <stop offset="50%" stopColor="#d9b468" />
          <stop offset="100%" stopColor="#a07b3c" />
        </linearGradient>
        <linearGradient id="bladeSteel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="45%" stopColor="#cfd6df" />
          <stop offset="100%" stopColor="#7a8494" />
        </linearGradient>
        <linearGradient id="hiltGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff2c2" />
          <stop offset="50%" stopColor="#d4a242" />
          <stop offset="100%" stopColor="#7a5314" />
        </linearGradient>
      </defs>

      {/* CLOSED STATE: 3 Horizontal Indian Bhala (Spears) */}
      <g className="bhala-group">
        {/* Top Bhala (pointing right) */}
        <g className="bhala bhala-top">
          <polygon points="4,11 8,9.5 8,12.5" fill="url(#hiltGold)" />
          <rect x="7" y="10.1" width="24" height="1.8" rx="0.9" fill="url(#bhalaShaft)" />
          <rect x="29.5" y="9" width="2.2" height="4" rx="0.6" fill="url(#hiltGold)" />
          <path d="M31.5,11 C34,7.4 37.5,9.2 41,11 C37.5,12.8 34,14.6 31.5,11 Z" fill="url(#bladeSteel)" stroke="#48505c" strokeWidth="0.4" />
        </g>

        {/* Middle Bhala (pointing left for regal balance) */}
        <g className="bhala bhala-mid">
          <polygon points="40,22 36,20.5 36,23.5" fill="url(#hiltGold)" />
          <rect x="13" y="21.1" width="24" height="1.8" rx="0.9" fill="url(#bhalaShaft)" />
          <rect x="12.3" y="20" width="2.2" height="4" rx="0.6" fill="url(#hiltGold)" />
          <path d="M12.5,22 C10,18.4 6.5,20.2 3,22 C6.5,23.8 10,25.6 12.5,22 Z" fill="url(#bladeSteel)" stroke="#48505c" strokeWidth="0.4" />
        </g>

        {/* Bottom Bhala (pointing right) */}
        <g className="bhala bhala-bot">
          <polygon points="4,33 8,31.5 8,34.5" fill="url(#hiltGold)" />
          <rect x="7" y="32.1" width="24" height="1.8" rx="0.9" fill="url(#bhalaShaft)" />
          <rect x="29.5" y="31" width="2.2" height="4" rx="0.6" fill="url(#hiltGold)" />
          <path d="M31.5,33 C34,29.4 37.5,31.2 41,33 C37.5,34.8 34,36.6 31.5,33 Z" fill="url(#bladeSteel)" stroke="#48505c" strokeWidth="0.4" />
        </g>
      </g>

      {/* OPEN STATE: Crossed Maratha Talwar (Swords) */}
      <g className="talwar-group">
        {/* Talwar 1 (bottom-left hilt -> top-right tip) */}
        <g className="talwar-blade talwar-1">
          {/* Curved Steel Blade */}
          <path
            d="M14,29.5 Q22,19 36.5,6.5 Q34.5,14.5 23,26.5 L16.2,31.6 Z"
            fill="url(#bladeSteel)"
            stroke="#3a414c"
            strokeWidth="0.45"
          />
          {/* Crossguard */}
          <rect x="10.2" y="29.4" width="9" height="2.1" rx="1" transform="rotate(-45 14.7 30.4)" fill="url(#hiltGold)" />
          {/* Hilt & Knuckle Guard */}
          <path
            d="M13.2,31.6 L8.5,36.3 C6.5,38.3 5,36.8 7,34.4 L10.2,30.8"
            fill="none"
            stroke="url(#hiltGold)"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="8.2" cy="36.8" r="1.4" fill="url(#hiltGold)" />
        </g>

        {/* Talwar 2 (bottom-right hilt -> top-left tip) */}
        <g className="talwar-blade talwar-2">
          {/* Curved Steel Blade */}
          <path
            d="M30,29.5 Q22,19 7.5,6.5 Q9.5,14.5 21,26.5 L27.8,31.6 Z"
            fill="url(#bladeSteel)"
            stroke="#3a414c"
            strokeWidth="0.45"
          />
          {/* Crossguard */}
          <rect x="24.8" y="29.4" width="9" height="2.1" rx="1" transform="rotate(45 29.3 30.4)" fill="url(#hiltGold)" />
          {/* Hilt & Knuckle Guard */}
          <path
            d="M30.8,31.6 L35.5,36.3 C37.5,38.3 39,36.8 37,34.4 L33.8,30.8"
            fill="none"
            stroke="url(#hiltGold)"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="35.8" cy="36.8" r="1.4" fill="url(#hiltGold)" />
        </g>
      </g>
    </svg>
  );
}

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
        className={menuOpen ? "mobile-menu-btn is-open" : "mobile-menu-btn"}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((prev) => !prev)}
      >
        <WeaponMenuIcon open={menuOpen} />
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
