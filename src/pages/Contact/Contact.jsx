import { useState } from "react";
import "./Contact.css";
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaLinkedin, FaGithub } from "react-icons/fa";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );
    window.location.href = `mailto:pattiwarrushikesh5102@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div className="contact" id="contact">
      <div className="title">
        <h2>Contact Me</h2>
      </div>

      <div className="contact-container">
        {/* LEFT INFO */}
        <div className="contact-info">
          <h3>Get In Touch</h3>

          <p>
            Open to software &amp; AI engineering roles, freelance builds,
            hackathons, and collaborations. Feel free to reach out!
          </p>

          <div className="info-item">
            <FaEnvelope className="contact-icon" />
            <a href="mailto:pattiwarrushikesh5102@gmail.com">
              pattiwarrushikesh5102@gmail.com
            </a>
          </div>

          <div className="info-item">
            <FaPhone className="contact-icon" />
            <a href="tel:+919373095149">+91 9373095149</a>
          </div>

          <div className="info-item">
            <FaLinkedin className="contact-icon" />
            <a
              href="https://www.linkedin.com/in/rushikeshpattiwar"
              target="_blank"
              rel="noopener noreferrer"
            >
              linkedin.com/in/rushikeshpattiwar
            </a>
          </div>

          <div className="info-item">
            <FaGithub className="contact-icon" />
            <a
              href="https://github.com/Rushikesh5102"
              target="_blank"
              rel="noopener noreferrer"
            >
              github.com/Rushikesh5102
            </a>
          </div>

          <div className="info-item">
            <FaMapMarkerAlt className="contact-icon" />
            <span>Pune, Maharashtra, India</span>
          </div>
        </div>

        {/* RIGHT FORM */}
        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="Your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <textarea
            placeholder="Your Message"
            rows="6"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          ></textarea>

          <button type="submit">Send Message</button>

          {sent && (
            <p style={{ color: "#22c55e", marginTop: "10px", fontSize: "14px" }}>
              Opening your email app with your message pre-filled — thanks for
              reaching out!
            </p>
          )}
        </form>
      </div>
    </div>
  );
}

export default Contact;
