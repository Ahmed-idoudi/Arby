'use client';

import { Sparkles, Scissors, Zap, BookOpen } from 'lucide-react';

const services = [
  {
    id: 1,
    icon: Sparkles,
    title: 'Color Transformation',
    description: 'Expert blonde balayage, brunette depth, and custom color treatments tailored to your skin tone.',
    price: 'From 150 TND',
    items: ['Balayage', 'Highlights', 'Color Correction', 'Toning']
  },
  {
    id: 2,
    icon: Scissors,
    title: 'Precision Cutting',
    description: 'Modern cuts and styles designed to complement your features and lifestyle.',
    price: 'From 80 TND',
    items: ['Bobs', 'Layered Cuts', 'Texture Work', 'Men\'s Cuts']
  },
  {
    id: 3,
    icon: Zap,
    title: 'Hair Extensions',
    description: 'Seamless extensions installation for volume, length, and density transformation.',
    price: 'From 200 TND',
    items: ['Tape-In Extensions', 'Bonded Extensions', 'Installation', 'Maintenance']
  },
  {
    id: 4,
    icon: BookOpen,
    title: 'Education Programs',
    description: 'Master classes and shadow days for stylists wanting to elevate their craft.',
    price: 'From 250 TND',
    items: ['Group Workshops', 'Private Coaching', 'Online Courses', 'Shadow Days']
  },
];

export function Services() {
  return (
    <section id="services" className="py-20 bg-background px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-serif font-bold mb-4">
            Services & Offerings
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive hair services from transformation to education, all designed to elevate your experience.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service) => {
            const IconComponent = service.icon;
            return (
              <div key={service.id} className="p-8 border border-border rounded-lg hover:border-primary/50 transition group">
                <div className="mb-4 inline-block p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition">
                  <IconComponent className="text-primary" size={28} />
                </div>
                
                <h3 className="text-2xl font-serif font-bold mb-2">{service.title}</h3>
                <p className="text-muted-foreground mb-4">{service.description}</p>
                
                <div className="grid grid-cols-2 gap-2 mb-6">
                  {service.items.map((item, idx) => (
                    <div key={idx} className="flex items-center text-sm">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></span>
                      {item}
                    </div>
                  ))}
                </div>

                <div className="flex justify-between items-center pt-4 border-t border-border">
                  <span className="font-semibold text-primary">{service.price}</span>
                  <button className="px-4 py-2 border border-primary text-primary rounded-full text-sm hover:bg-primary hover:text-primary-foreground transition">
                    Learn More
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 p-8 bg-primary/5 border border-primary/20 rounded-lg text-center">
          <h3 className="text-2xl font-serif font-bold mb-3">Special Packages</h3>
          <p className="text-muted-foreground mb-6">
            Combine services for exclusive discounts. Color + Cut packages, Extension packages, and Education bundles available.
          </p>
          <button className="px-8 py-3 bg-primary text-primary-foreground rounded-full font-semibold hover:opacity-90 transition">
            View Packages
          </button>
        </div>
      </div>
    </section>
  );
}
