import "./Activities.css";
import {
  FaFlagCheckered,
  FaUsers,
  FaLaptopCode,
  FaHandsHelping,
  FaHeart,
  FaCar,
} from "react-icons/fa";

const activities = [
  {
    icon: <FaCar />,
    category: "Student Engineering Team",
    title: "Team Avinya / Open Throttle Racing Club",
    desc: "Active contributor and web platform developer for ADYPU Pune's electric all-terrain vehicle team.",
  },
  {
    icon: <FaFlagCheckered />,
    category: "Engineering Competition",
    title: "eBAJA SAEINDIA",
    desc: "Participation within the eBAJA SAEINDIA electric off-road vehicle ecosystem alongside Team Avinya.",
  },
  {
    icon: <FaLaptopCode />,
    category: "Technical Community",
    title: "IEEE Activities",
    desc: "Involvement in IEEE technical community events, collaborative learning, and engineering discussions.",
  },
  {
    icon: <FaUsers />,
    category: "Developer Community",
    title: "Google Developer Group (GDG)",
    desc: "Participation in GDG developer community activities focused on modern software and cloud technologies.",
  },
  {
    icon: <FaHandsHelping />,
    category: "Volunteering",
    title: "Pune Comic Con",
    desc: "Event volunteering supporting visitor coordination, operations, and community engagement.",
  },
  {
    icon: <FaHeart />,
    category: "Social Volunteering",
    title: "Sitar for Mental Health",
    desc: "Volunteering involvement supporting mental health awareness and community wellness initiatives.",
  },
];

export default function Activities() {
  return (
    <section className="activities" id="activities" aria-labelledby="activities-heading">
      <div className="title">
        <h2 id="activities-heading">Activities &amp; Involvement</h2>
      </div>

      <div className="activities-grid">
        {activities.map((item, idx) => (
          <article className="activity-card" key={idx}>
            <div className="activity-top">
              <span className="activity-icon" aria-hidden="true">
                {item.icon}
              </span>
              <span className="activity-category">{item.category}</span>
            </div>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
