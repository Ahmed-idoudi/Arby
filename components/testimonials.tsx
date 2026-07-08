'use client';

import { Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Fatima M.',
    role: 'Client',
    content: 'Working with Arby transformed my confidence. Not only did I get the hair of my dreams, but I felt truly seen and understood throughout the process. Exceptional artistry!',
    rating: 5,
    highlight: 'Hair Transformation'
  },
  {
    id: 2,
    name: 'Sofia T.',
    role: 'Stylist',
    content: 'The shadow day experience was life-changing. Arby\'s approach to color and her business insights helped me elevate my salon and attract dream clients. Highly recommend!',
    rating: 5,
    highlight: 'Education Workshop'
  },
  {
    id: 3,
    name: 'Amira L.',
    role: 'Client',
    content: 'I came in unsure about a major change, and Arby listened, advised, and delivered perfection. The expertise combined with genuine care is unmatched. Best decision ever!',
    rating: 5,
    highlight: 'Color Transformation'
  },
  {
    id: 4,
    name: 'Leila K.',
    role: 'Stylist',
    content: 'The extensions certification course was thorough and practical. I left confident and equipped with real skills. Arby\'s teaching style is clear, engaging, and empowering.',
    rating: 5,
    highlight: 'Extensions Training'
  },
];

export function Testimonials() {
  return (
    <section className="py-20 bg-background px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-serif font-bold mb-4">
            Kindest Words
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Hear from clients and stylists who have experienced transformations through our work.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="p-8 border border-border rounded-lg bg-card hover:shadow-lg transition">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-serif font-bold text-lg">{testimonial.name}</h3>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
                <div className="text-right">
                  <div className="flex gap-1 mb-2">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} size={16} className="fill-accent text-accent" />
                    ))}
                  </div>
                  <p className="text-xs font-semibold text-primary">{testimonial.highlight}</p>
                </div>
              </div>

              <p className="text-muted-foreground italic">"{testimonial.content}"</p>
            </div>
          ))}
        </div>

        <div className="mt-12 p-8 bg-primary/5 border border-primary/20 rounded-lg text-center">
          <p className="text-lg text-muted-foreground mb-4">Join hundreds of satisfied clients and stylists</p>
          <div className="flex justify-center items-center gap-8 flex-wrap">
            <div className="text-center">
              <p className="text-3xl font-serif font-bold text-primary">500+</p>
              <p className="text-sm text-muted-foreground">Happy Clients</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-serif font-bold text-primary">4.9</p>
              <p className="text-sm text-muted-foreground">Average Rating</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-serif font-bold text-primary">95%</p>
              <p className="text-sm text-muted-foreground">Return Rate</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
