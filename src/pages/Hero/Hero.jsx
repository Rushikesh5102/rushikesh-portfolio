import UnicornScene from "unicornstudio-react";
import "./Hero.css";

// Hero section with split 3D text and interactive character
export default function Hero() {
  const scrollTo = (id) => (e) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="hero" id="hero">
      <UnicornScene
        jsonFilePath={import.meta.env.BASE_URL + "scene.json"}
        width="100%"
        height="900px"
        scale={1}
        dpi={1.5}
        sdkUrl="https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@2.1.3/dist/unicornStudio.umd.js"
      />
      <div className="hero-content">
        <div className="buttn">
          <a href="#contact" onClick={scrollTo("contact")}>Contact</a>
          <a href="#about" onClick={scrollTo("about")}>About Me</a>
        </div>
      </div>
    </div>
    
  );
}