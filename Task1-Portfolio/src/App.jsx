
import './App.css';

import Navbar from './Components/Navbar';
import About from './Components/About';
import Skills from './Components/Skills';
import Projects from './Components/Projects';
import Contact from './Components/Contact';
import Footer from './Components/Footer';

import Home from './Pages/Home';

function App() {
  return (
    <div className="app">

      <Navbar />

      <Home />

      <About />

      <Skills />

      <Projects />

      <Contact />

      <Footer />

    </div>
  );
}

export default App;
