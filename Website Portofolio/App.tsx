import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Portfolio } from './components/Portfolio';
import { Tools } from './components/Tools';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-black antialiased">
      <Header />
      <Hero />
      <About />
      <Services />
      <Portfolio />
      <Tools />
      <Contact />
      <Footer />
    </div>
  );
}
