import { Header } from '@/app/components/Header';
import { Hero } from '@/app/components/Hero';
import { About } from '@/app/components/About';
import { Courses } from '@/app/components/Courses';
import { Faculty } from '@/app/components/Faculty';
import { Testimonials } from '@/app/components/Testimonials';
import { Contact } from '@/app/components/Contact';
import { Footer } from '@/app/components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <About />
        <Courses />
        <Faculty />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
