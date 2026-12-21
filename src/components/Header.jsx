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
      {/* Horizontal Maratha / Bhavani Talwar SVG Blade Background */}
      <svg
        className="talwar-svg"
        viewBox="0 0 1280 96"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="talwarGold" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f5dc93" />
            <stop offset="35%" stopColor="#c99636" />
            <stop offset="72%" stopColor="#7a5418" />
            <stop offset="100%" stopColor="#d9ad52" />
          </linearGradient>
          <linearGradient id="talwarSteel" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#464a52" />
            <stop offset="28%" stopColor="#262930" />
            <stop offset="68%" stopColor="#5c626d" />
            <stop offset="88%" stopColor="#c8cfd8" />
            <stop offset="100%" stopColor="#eef2f6" />
          </linearGradient>
          <linearGradient id="talwarGlint" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="50%" stopColor="#fff7df" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
          <clipPath id="bladeClip">
            <path d="M222,22 Q680,14 1085,20 Q1195,22 1274,30 Q1205,56 1060,68 Q680,82 222,74 Z" />
          </clipPath>
        </defs>

        {/* Curved Talwar Steel Blade */}
        <path
          d="M222,22 Q680,14 1085,20 Q1195,22 1274,30 Q1205,56 1060,68 Q680,82 222,74 Z"
          fill="url(#talwarSteel)"
          stroke="#1a1c20"
          strokeWidth="1.5"
        />

        {/* Polished Lower Cutting Edge */}
        <path
          d="M226,69 Q680,78 1060,64 Q1192,52 1270,31"
          fill="none"
          stroke="#f5f8fc"
          strokeOpacity="0.8"
          strokeWidth="1.8"
        />

        {/* Blade Fuller Groove */}
        <path
          d="M268,36 Q660,29 980,34"
          fill="none"
          stroke="#15171b"
          strokeOpacity="0.55"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M268,38 Q660,31 980,36"
          fill="none"
          stroke="#aeb7c4"
          strokeOpacity="0.28"
          strokeWidth="1"
        />

        {/* Subtle Engraved Trishul Emblem near the Forte */}
        <g transform="translate(278, 45) rotate(90) scale(0.55)" opacity="0.28" fill="none" stroke="#f2e6c9" strokeWidth="2.4">
          <line x1="0" y1="-26" x2="0" y2="28" />
          <path d="M-12,-4 Q-12,-18 0,-22 Q12,-18 12,-4" />
          <circle cx="0" cy="-2" r="3" />
        </g>

        {/* Hover Steel Glint Sweep */}
        <g clipPath="url(#bladeClip)">
          <rect
            className="talwar-glint-bar"
            x="-220"
            y="0"
            width="160"
            height="96"
            fill="url(#talwarGlint)"
            transform="skewX(-22)"
          />
        </g>

        {/* Ornate Maratha / Bhavani Talwar Hilt (Left) */}
        <g>
          {/* Curved Pommel Hook & Knuckle Bow */}
          <path
            d="M42,20 C12,18 6,36 8,54 C10,74 30,86 72,88 C126,90 176,88 214,82 L214,76 C174,80 126,82 76,80 C44,78 24,70 22,54 C21,42 26,31 44,30 Z"
            fill="url(#talwarGold)"
            stroke="#3a2609"
            strokeWidth="1.4"
          />
          {/* Decorative Small Spikes on Knuckle Guard */}
          <path d="M18,75 L8,84 L26,81 Z" fill="url(#talwarGold)" stroke="#3a2609" strokeWidth="1" />
          <path d="M84,89 L78,94 L94,89 Z" fill="url(#talwarGold)" stroke="#3a2609" strokeWidth="1" />

          {/* Grip Body behind Logo */}
          <path
            d="M32,20 C75,14 155,14 212,20 L212,76 C155,82 75,82 32,76 C18,62 18,34 32,20 Z"
            fill="url(#talwarGold)"
            stroke="#3a2609"
            strokeWidth="1.5"
          />
          {/* Dark Engraved Grip Panel for crisp logo readability */}
          <path
            d="M42,25 C84,20 152,20 202,25 L202,71 C152,76 84,76 42,71 C30,60 30,36 42,25 Z"
            fill="#1f1710"
            fillOpacity="0.88"
            stroke="#e5b960"
            strokeOpacity="0.45"
            strokeWidth="1"
          />

          {/* Crossguard (Quillons) */}
          <rect
            x="208"
            y="8"
            width="14"
            height="80"
            rx="6"
            fill="url(#talwarGold)"
            stroke="#3a2609"
            strokeWidth="1.4"
          />
          {/* Langet Extending onto the Blade */}
          <path
            d="M222,36 L256,48 L222,60 Z"
            fill="url(#talwarGold)"
            stroke="#3a2609"
            strokeWidth="1.2"
          />
        </g>
      </svg>

      {/* Content positioned cleanly inside the hilt and along the blade */}
      <div className="talwar-inner">
        <div className="logo">
          <h1>
            <a
              href="https://rushikesh5102.github.io/"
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
          <li><a href="#serv" onClick={handleNav("serv")}>Services</a></li>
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
      </div>

      {menuOpen && (
        <div className="mobile-drawer">
          <ul className="mobile-links">
            <li><a href="#hero" onClick={handleNav("hero")}>Home</a></li>
            <li><a href="#about" onClick={handleNav("about")}>About</a></li>
            <li><a href="#project" onClick={handleNav("project")}>Project</a></li>
            <li><a href="#serv" onClick={handleNav("serv")}>Services</a></li>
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
