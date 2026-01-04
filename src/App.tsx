import { HelmetProvider, Helmet } from 'react-helmet-async';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <HelmetProvider>
      <Helmet>
        <title>Vipul Kumar Kewat - MERN Stack & Front-End Developer</title>
        <meta
          name="description"
          content="Portfolio of Vipul Kumar Kewat - Full-Stack MERN Developer and Front-End Engineer specializing in React.js, Node.js, and modern web technologies."
        />
        <meta name="keywords" content="MERN Stack Developer, React Developer, Full-Stack Developer, Front-End Engineer, Vipul Kumar Kewat" />
        <meta name="author" content="Vipul Kumar Kewat" />
      </Helmet>

      <div className="min-h-screen bg-white">
        <Navbar />
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Services />
        
        <Education />
        <Contact />
        <Footer />
      </div>
    </HelmetProvider>
  );
}

export default App;
