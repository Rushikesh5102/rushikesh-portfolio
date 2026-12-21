import "./Services.css";
import { FaCode, FaBrain, FaMicrochip, FaCloud } from "react-icons/fa";

const expertiseCategories = [
  {
    icon: <FaCode className="service-icon" />,
    title: "Software & Web Development",
    items: [
      "React",
      "Next.js",
      "JavaScript",
      "TypeScript",
      "Node.js",
      "Express.js",
      "Python",
      "FastAPI",
      "REST APIs",
      "PostgreSQL",
      "Supabase",
      "Prisma",
    ],
  },
  {
    icon: <FaBrain className="service-icon" />,
    title: "AI & Intelligent Systems",
    items: [
      "Artificial Intelligence",
      "AI Agents",
      "RAG",
      "Semantic Search",
      "Vector Search",
      "FAISS",
      "Intelligent Automation",
    ],
  },
  {
    icon: <FaMicrochip className="service-icon" />,
    title: "Robotics & Embedded Systems",
    items: [
      "Arduino",
      "Embedded Systems",
      "IoT",
      "Robotics",
      "Sensors",
      "Microcontrollers",
      "Motor Controllers",
      "Electrical Systems",
    ],
  },
  {
    icon: <FaCloud className="service-icon" />,
    title: "Cloud, Infrastructure & Emerging Tech",
    items: [
      "Cloud Computing",
      "Git & GitHub",
      "CI/CD Concepts",
      "Web3",
      "Blockchain",
      "DEX Research",
      "AR / VR / MR",
    ],
  },
];

function Services() {
  return (
    <section className="services" id="serv" aria-labelledby="expertise-heading">
      <div className="title">
        <h2 id="expertise-heading">Technical Expertise</h2>
      </div>

      <div className="services-container">
        {expertiseCategories.map((cat) => (
          <article className="service-card" key={cat.title}>
            {cat.icon}
            <h3>{cat.title}</h3>
            <div className="service-tags">
              {cat.items.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Services;
