import Header from "./components/Header"

import Hero from "./pages/Hero/Hero"
import About from "./pages/About/About"
import Project from "./pages/Project/Project"
import Services from "./pages/Services/Services"
import Contact from "./pages/Contact/Contact"
import BlendedMap from "./components/BlendedMap"
import Footer from "./pages/Footer/Footer"

function App() {
  return (
    <>
      <Header />

      <Hero />
      <About />
      <Project />
      <Services />
      <Contact />
      <BlendedMap />
      <Footer />
    </>
  )
}

export default App