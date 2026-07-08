'use client';

import Image from 'next/image';

export function About() {
  return (
    <section id="about" className="py-20 bg-muted/30 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative h-96 md:h-full min-h-96 rounded-lg overflow-hidden">
            <Image
              src="/arby-portrait.jpg"
              alt="Arby - Hair Designer"
              fill
              className="object-cover"
            />
          </div>

          <div className="space-y-6">
            <div>
              <p className="text-primary text-sm font-semibold mb-2">ABOUT ME</p>
              <h2 className="text-5xl md:text-6xl font-serif font-bold mb-6">
                Hey! I&apos;m Arby
              </h2>
            </div>

            <div className="space-y-4 text-lg text-muted-foreground">
              <p>
                I&apos;m obsessed with transforming my clients into the most confident versions of themselves through the art of hair design.
              </p>
              <p>
                With over 12 years of experience as a hairstylist and color specialist, I&apos;ve mastered the craft of creating luxurious transformations that go beyond expectations. My journey began in Tunisia, where I discovered my passion for elevating beauty through expert color work, innovative cutting techniques, and transformative styling.
              </p>
              <p>
                Beyond working behind the chair, I&apos;m an educator, content creator, and entrepreneur dedicated to sharing knowledge and empowering both clients and fellow stylists. Whether you&apos;re here for a personal transformation or to learn my techniques, I&apos;m grateful to connect with you.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border">
              <div>
                <p className="text-3xl font-serif font-bold text-primary">12+</p>
                <p className="text-sm text-muted-foreground">Years Experience</p>
              </div>
              <div>
                <p className="text-3xl font-serif font-bold text-primary">500+</p>
                <p className="text-sm text-muted-foreground">Clients Transformed</p>
              </div>
              <div>
                <p className="text-3xl font-serif font-bold text-primary">30+</p>
                <p className="text-sm text-muted-foreground">Workshops Hosted</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
