'use client';

import { ArrowDown } from 'lucide-react';

export function Hero() {
  return (
    <section className="min-h-screen bg-gradient-to-b from-background via-background to-muted/20 flex items-center justify-center pt-20 px-4 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center space-y-8">
        <h1 className="text-6xl md:text-7xl font-serif font-bold text-foreground tracking-tight">
          Elevate Your
          <span className="block text-primary mt-2">Hair Artistry</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-muted-foreground font-light max-w-2xl mx-auto">
          Premium hair transformation and education by Tunisia&apos;s most innovative hair designer. Where timeless artistry meets modern innovation.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
          <button className="px-8 py-4 bg-primary text-primary-foreground rounded-full font-semibold hover:opacity-90 transition text-lg">
            Book Consultation
          </button>
          <button className="px-8 py-4 border border-primary text-primary rounded-full font-semibold hover:bg-primary hover:text-primary-foreground transition text-lg">
            Explore Portfolio
          </button>
        </div>

        {/* Scroll indicator */}
        <div className="pt-12 animate-bounce">
          <ArrowDown className="mx-auto text-primary" size={32} />
        </div>
      </div>
    </section>
  );
}
