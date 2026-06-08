import './index.css';
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Portfolio from './components/Portfolio';
import Experience from './components/Experience';
import About from './components/About';
import Tools from './components/Tools';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Portfolio />
        <Experience />
        <About />
        <Tools />
      </main>
    </>
  );
}
