import NavBar from "./components/NavBar";
import Home from "./components/Home";
import About from "./components/About";
import Education from "./components/Education";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Certifications from "./components/Certifications";
import Footer from "./components/Footer";
import Freelancing from "./components/Freelancing";

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <NavBar />
      <main className="flex-1">
        <Home />
        <About />
        <Education />
        <Projects />
        <Skills />
        <Certifications />
        <Freelancing />
      </main>
      <Footer />
    </div>
  );
}

export default App;
