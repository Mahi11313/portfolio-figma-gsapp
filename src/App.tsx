import { Hero } from './components/Hero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { Contact } from './components/Contact';

export default function App() {
  return (
    <div className="min-h-screen">
      {/* Import fonts */}
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,500;1,600&family=Inter:wght@300;400;500;600;700&family=Satisfy&family=Space+Grotesk:wght@300;400;500;600;700&display=swap');

          /* Global body typography */
          html, body {
            font-family: 'Inter', system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, 'Noto Sans', 'Helvetica Neue', Arial, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol', sans-serif;
            letter-spacing: 0.01em; /* soft tracking */
            line-height: 1.5; /* comfortable body */
          }
        `}
      </style>

      <Hero />
      <About />
      <Projects />
      <Contact />
    </div>
  );
}
