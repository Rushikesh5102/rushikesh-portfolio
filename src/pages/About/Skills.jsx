import "./Skills.css";

import {
  FaPython,
  FaJava,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaCss3Alt
} from "react-icons/fa";

import {
  SiNextdotjs,
  SiFastapi,
  SiExpress,
  SiPostgresql,
  SiSupabase,
  SiArduino,
  SiTailwindcss,
  SiPrisma
} from "react-icons/si";

function Skills() {
  const skillIcons = [
    <FaPython key="py" title="Python" />,
    <FaJava key="java" title="Java" />,
    <FaJs key="js" title="JavaScript" />,
    <FaReact key="react" title="React" />,
    <SiNextdotjs key="next" title="Next.js" />,
    <FaNodeJs key="node" title="Node.js" />,
    <SiExpress key="express" title="Express.js" />,
    <SiFastapi key="fastapi" title="FastAPI" />,
    <SiPostgresql key="postgres" title="PostgreSQL" />,
    <SiSupabase key="supabase" title="Supabase" />,
    <SiPrisma key="prisma" title="Prisma" />,
    <SiArduino key="arduino" title="Arduino" />,
    <SiTailwindcss key="tailwind" title="Tailwind CSS" />,
    <FaGitAlt key="git" title="Git" />,
    <FaGithub key="github" title="GitHub" />,
    <FaHtml5 key="html" title="HTML5" />,
    <FaCss3Alt key="css" title="CSS3" />
  ];

  return (
    <div className="skills">
      <div className="skills-slider">
        <div className="skills-track">
          {skillIcons}
          {skillIcons.map((icon, idx) => (
            <span key={`dup-${idx}`}>{icon}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Skills;