import { useState } from "react";
import "./Contact.css";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaLinkedin,
  FaGithub,
  FaInstagram,
  FaCopy,
  FaCheck,
} from "react-icons/fa";

const EMAIL = "pattiwarrushikesh5102@gmail.com";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState({ type: "", text: "" });
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setStatus({
        type: "error",
        text: `Could not copy automatically. Please email ${EMAIL} directly.`,
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMsg = message.trim();

    if (trimmedName.length < 2) {
      setStatus({ type: "error", text: "Please enter your name (at least 2 characters)." });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setStatus({ type: "error", text: "Please enter a valid email address." });
      return;
    }
    if (trimmedMsg.length < 10) {
      setStatus({ type: "error", text: "Please write a brief message (at least 10 characters)." });
      return;
    }

    setSubmitting(true);
    setStatus({ type: "", text: "" });

    try {
      const subject = encodeURIComponent(`Portfolio Inquiry from ${trimmedName}`);
      const body = encodeURIComponent(
        `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMsg}`
      );
      window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
      setStatus({
        type: "info",
        text: "Your email app should open with this message pre-filled. Please press Send there to deliver it.",
      });
    } catch {
      setStatus({
        type: "error",
        text: `Unable to open your email client automatically. Please email ${EMAIL} directly.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="contact" id="contact" aria-labelledby="contact-heading">
      <div className="title">
        <h2 id="contact-heading">Contact Me</h2>
      </div>

      <div className="contact-container">
        <div className="contact-info">
          <h3>Get In Touch</h3>

          <p>
            Open to software engineering, AI, and multidisciplinary roles,
            collaborations, and project inquiries.
          </p>

          <div className="info-item">
            <FaEnvelope className="contact-icon" aria-hidden="true" />
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              title="Copy email"
              style={{
                background: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(212,169,78,0.45)",
                color: "#f2d594",
                borderRadius: "6px",
                padding: "4px 7px",
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                fontSize: "12px",
              }}
            >
              {copied ? <FaCheck /> : <FaCopy />}
            </button>
          </div>

          <div className="info-item">
            <FaPhone className="contact-icon" aria-hidden="true" />
            <a href="tel:+919373095149">+91 9373095149</a>
          </div>

          <div className="info-item">
            <FaLinkedin className="contact-icon" aria-hidden="true" />
            <a
              href="https://www.linkedin.com/in/rushikeshpattiwar"
              target="_blank"
              rel="noopener noreferrer"
            >
              linkedin.com/in/rushikeshpattiwar
            </a>
          </div>

          <div className="info-item">
            <FaGithub className="contact-icon" aria-hidden="true" />
            <a
              href="https://github.com/Rushikesh5102"
              target="_blank"
              rel="noopener noreferrer"
            >
              github.com/Rushikesh5102
            </a>
          </div>

          <div className="info-item">
            <FaInstagram className="contact-icon" aria-hidden="true" />
            <a
              href="https://www.instagram.com/rushikeshpattiwar"
              target="_blank"
              rel="noopener noreferrer"
            >
              instagram.com/rushikeshpattiwar
            </a>
          </div>

          <div className="info-item">
            <FaMapMarkerAlt className="contact-icon" aria-hidden="true" />
            <span>Pune, Maharashtra, India</span>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <input
            type="text"
            placeholder="Your Name"
            aria-label="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="Your Email"
            aria-label="Your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <textarea
            placeholder="Your Message"
            aria-label="Your Message"
            rows="6"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          ></textarea>

          <button type="submit" disabled={submitting}>
            {submitting ? "Preparing Email..." : "Compose Email"}
          </button>

          {status.text && (
            <p
              role="status"
              style={{
                color: status.type === "error" ? "#fca5a5" : "#f2d594",
                background: "rgba(18, 16, 14, 0.85)",
                border: `1px solid ${
                  status.type === "error"
                    ? "rgba(248, 113, 113, 0.5)"
                    : "rgba(212, 169, 78, 0.45)"
                }`,
                borderRadius: "8px",
                padding: "10px 14px",
                fontSize: "13.5px",
                lineHeight: "1.5",
                margin: 0,
              }}
            >
              {status.text}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

export default Contact;
