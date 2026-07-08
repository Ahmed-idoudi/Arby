'use client';

import { GraduationCap, Users, Calendar, Award } from 'lucide-react';

const programs = [
  {
    id: 1,
    title: 'Blonde Mastery Workshop',
    icon: GraduationCap,
    duration: '2 Days',
    level: 'Intermediate to Advanced',
    description: 'Deep dive into my signature blonde techniques, foiling methods, and color theory.',
    includes: [
      'Live model demonstrations',
      'Interactive hands-on training',
      'Business building strategies',
      'Lunch and goodie bag',
      'Certificate of completion'
    ]
  },
  {
    id: 2,
    title: 'Shadow Day Experience',
    icon: Users,
    duration: 'Half or Full Day',
    level: 'All Levels',
    description: 'Work directly with me and observe real client transformations behind the chair.',
    includes: [
      'Personalized mentoring',
      '2-3 model demonstrations',
      'Business insights',
      'Coffee and lunch provided',
      'One-on-one coaching'
    ]
  },
  {
    id: 3,
    title: 'Color Theory Masterclass',
    icon: Award,
    duration: '3 Days',
    level: 'All Levels',
    description: 'Master the science of color, corrective color, and creating custom formulations.',
    includes: [
      'Color theory fundamentals',
      'Advanced correction techniques',
      'Product knowledge',
      'Client consultation skills',
      'Practical application drills'
    ]
  },
  {
    id: 4,
    title: 'Extensions Certification',
    icon: Calendar,
    duration: '1 Week',
    level: 'Beginner to Intermediate',
    description: 'Complete training in hair extension application, maintenance, and client care.',
    includes: [
      'Installation techniques',
      'Blending and styling',
      'Maintenance protocols',
      'Product recommendations',
      'Business operations'
    ]
  },
];

export function Education() {
  return (
    <section id="education" className="py-20 bg-muted/30 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-serif font-bold mb-4">
            Education & Workshops
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Elevate your skills and business through comprehensive education programs designed by industry experts.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {programs.map((program) => {
            const IconComponent = program.icon;
            return (
              <div key={program.id} className="p-8 bg-background border border-border rounded-lg hover:shadow-lg transition">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-serif font-bold mb-2">{program.title}</h3>
                    <p className="text-primary text-sm font-semibold">{program.level}</p>
                  </div>
                  <IconComponent className="text-primary" size={28} />
                </div>

                <p className="text-muted-foreground mb-6">{program.description}</p>

                <div className="mb-6 p-4 bg-primary/5 rounded-lg">
                  <p className="text-sm font-semibold text-primary">{program.duration}</p>
                </div>

                <div className="space-y-2 mb-6">
                  <p className="font-semibold text-sm mb-3">Program Includes:</p>
                  {program.includes.map((item, idx) => (
                    <div key={idx} className="flex items-start text-sm text-muted-foreground">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full mr-3 mt-1.5 flex-shrink-0"></span>
                      {item}
                    </div>
                  ))}
                </div>

                <button className="w-full px-4 py-3 border border-primary text-primary rounded-lg hover:bg-primary hover:text-primary-foreground transition font-semibold">
                  Learn More
                </button>
              </div>
            );
          })}
        </div>

        <div className="bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-lg p-12 text-center">
          <h3 className="text-3xl font-serif font-bold mb-4">Ready to Level Up Your Skills?</h3>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join stylists from across Tunisia and beyond in transforming their careers through hands-on, expert-led education.
          </p>
          <button className="px-8 py-4 bg-primary text-primary-foreground rounded-full font-semibold hover:opacity-90 transition text-lg">
            Enroll Now
          </button>
        </div>
      </div>
    </section>
  );
}
