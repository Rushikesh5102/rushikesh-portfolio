import { HashRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Hero from "./pages/Hero/Hero";
import About from "./pages/About/About";
import Education from "./pages/Education/Education";
import Project from "./pages/Project/Project";
import AllProjects from "./pages/Project/AllProjects";
import Services from "./pages/Services/Services";
import Activities from "./pages/Activities/Activities";
import Contact from "./pages/Contact/Contact";
import BlendedMap from "./components/BlendedMap";
import Footer from "./pages/Footer/Footer";

function HomePage() {
  return (
    <main>
      <Hero />
      <About />
      <Education />
      <Project />
      <Services />
      <Activities />
      <Contact />
      <BlendedMap />
    </main>
  );
}

function App() {
  return (
    <HashRouter>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/projects" element={<AllProjects />} />
      </Routes>
      <Footer />
    </HashRouter>
  );
}

export default App;
