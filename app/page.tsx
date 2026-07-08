import { Navbar } from '@/components/navbar';
import { Hero } from '@/components/hero';
import { Portfolio } from '@/components/portfolio';
import { About } from '@/components/about';
import { Services } from '@/components/services';
import { Education } from '@/components/education';
import { Testimonials } from '@/components/testimonials';
import { ContactFooter } from '@/components/contact-footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <Portfolio />
      <About />
      <Services />
      <Education />
      <Testimonials />
      <ContactFooter />
    </main>
  );
}
