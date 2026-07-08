'use client';

import Image from 'next/image';

const portfolioItems = [
  {
    id: 1,
    title: 'Blonde Transformation',
    category: 'Color & Styling',
    image: '/portfolio-1.jpg',
    description: 'Expert blonde balayage with seamless color transitions'
  },
  {
    id: 2,
    title: 'Rich Brunette',
    category: 'Color Treatment',
    image: '/portfolio-2.jpg',
    description: 'Luxurious brunette with caramel highlights and depth'
  },
  {
    id: 3,
    title: 'Volume Extensions',
    category: 'Extensions & Styling',
    image: '/portfolio-3.jpg',
    description: 'Beautiful hair extensions installation for maximum volume'
  },
  {
    id: 4,
    title: 'Modern Cut',
    category: 'Cutting Technique',
    image: '/portfolio-4.jpg',
    description: 'Textured contemporary haircut with professional finishing'
  },
];

export function Portfolio() {
  return (
    <section id="portfolio" className="py-20 bg-background px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-serif font-bold mb-4">
            My Portfolio
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A collection of transformative hair artistry that showcases expertise in color, cutting, and styling.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {portfolioItems.map((item) => (
            <div key={item.id} className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-lg mb-4 h-96">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
                  <button className="px-6 py-3 bg-primary text-primary-foreground rounded-full font-semibold">
                    View Details
                  </button>
                </div>
              </div>
              <h3 className="text-2xl font-serif font-bold mb-2">{item.title}</h3>
              <p className="text-primary text-sm font-semibold mb-2">{item.category}</p>
              <p className="text-muted-foreground">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="px-8 py-4 border border-primary text-primary rounded-full font-semibold hover:bg-primary hover:text-primary-foreground transition text-lg">
            View Full Portfolio
          </button>
        </div>
      </div>
    </section>
  );
}
