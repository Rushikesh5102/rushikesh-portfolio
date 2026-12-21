import "./Services.css"
import { FaCode, FaBrain, FaMicrochip } from "react-icons/fa";

function Services(){

  return(
    <div className="services" id="serv">

      <div className="title">
        <h2>Services</h2>
      </div>

      <div className="services-container">

        <div className="service-card">
          <FaCode className="service-icon"/>
          <h3>Software & Web Development</h3>
          <p>Building full-stack web applications, scalable backends, and responsive interfaces using React, Next.js, Node.js, Python, and modern APIs.</p>
        </div>

        <div className="service-card">
          <FaBrain className="service-icon"/>
          <h3>AI & Intelligent Systems</h3>
          <p>Developing AI-assisted applications, AI agents, semantic search systems, vector search (FAISS), and intelligent automation workflows.</p>
        </div>

        <div className="service-card">
          <FaMicrochip className="service-icon"/>
          <h3>Robotics & Embedded Systems</h3>
          <p>Engineering IoT and Arduino solutions combining sensor-based navigation, hardware automation, microcontrollers, and electrical systems.</p>
        </div>

      </div>

    </div>
  )

}

export default Services;