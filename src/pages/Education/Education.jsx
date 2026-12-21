import "./Education.css";
import { FaGraduationCap, FaBolt, FaTools, FaCertificate } from "react-icons/fa";

const qualifications = [
  {
    icon: <FaGraduationCap />,
    period: "2023 – 2026 · Completed",
    title: "Bachelor of Technology (B.Tech)",
    subtitle: "Computer Science and Engineering (Software Engineering)",
    detail: "Minor: Robotics · Ajeenkya DY Patil University, Pune",
  },
  {
    icon: <FaBolt />,
    period: "Completed in 2023",
    title: "Diploma in Electrical Engineering",
    subtitle: "Core Electrical Systems & Engineering Foundation",
    detail: "Foundation in power systems, wiring, electrical machines, and safety standards.",
  },
  {
    icon: <FaTools />,
    period: "Trade Qualification",
    title: "Industrial Training Institute (ITI)",
    subtitle: "Electrician Trade",
    detail: "Practical hands-on training in electrical installation, troubleshooting, and circuitry.",
  },
  {
    icon: <FaCertificate />,
    period: "Professional Licences",
    title: "Electrical Licences",
    subtitle: "Wireman Licence · Electrical Supervisor Licence",
    detail: "Authorised technical credentials supporting real-world electrical engineering practice.",
  },
];

export default function Education() {
  return (
    <section className="education" id="education" aria-labelledby="education-heading">
      <div className="title">
        <h2 id="education-heading">Education &amp; Qualifications</h2>
      </div>

      <div className="edu-timeline">
        {qualifications.map((item, idx) => (
          <article className="edu-card" key={idx}>
            <div className="edu-marker" aria-hidden="true">
              {item.icon}
            </div>
            <div className="edu-body">
              <span className="edu-period">{item.period}</span>
              <h3>{item.title}</h3>
              <h4>{item.subtitle}</h4>
              <p>{item.detail}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
