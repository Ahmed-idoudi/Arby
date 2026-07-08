'use client';

import { Mail, Phone, MapPin, Instagram, Facebook, MessageCircle } from 'lucide-react';
import { useState } from 'react';

export function ContactFooter() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Reset form
    setFormData({ name: '', email: '', service: '', message: '' });
    alert('Thank you for your message! We\'ll be in touch soon.');
  };

  return (
    <footer id="contact" className="bg-primary text-primary-foreground">
      {/* Contact Section */}
      <div className="px-4 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-5xl md:text-6xl font-serif font-bold mb-4">
              Let&apos;s Connect
            </h2>
            <p className="text-lg opacity-90 max-w-2xl mx-auto">
              Ready to transform your hair or elevate your skills? Get in touch with me today.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <div className="space-y-6">
                <h3 className="text-2xl font-serif font-bold">Contact Info</h3>
                
                <div className="flex gap-4 items-start">
                  <Phone className="flex-shrink-0 mt-1" size={24} />
                  <div>
                    <p className="font-semibold">Phone</p>
                    <p className="opacity-90">+216 XXXX XXX XX</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <Mail className="flex-shrink-0 mt-1" size={24} />
                  <div>
                    <p className="font-semibold">Email</p>
                    <p className="opacity-90">info@arbyhairdesign.com</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <MapPin className="flex-shrink-0 mt-1" size={24} />
                  <div>
                    <p className="font-semibold">Location</p>
                    <p className="opacity-90">Tunis, Tunisia</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-primary-foreground/20">
                <h3 className="font-semibold mb-4">Follow Me</h3>
                <div className="flex gap-4">
                  <a href="#" className="p-3 bg-primary-foreground/10 rounded-full hover:bg-primary-foreground/20 transition">
                    <Instagram size={20} />
                  </a>
                  <a href="#" className="p-3 bg-primary-foreground/10 rounded-full hover:bg-primary-foreground/20 transition">
                    <Facebook size={20} />
                  </a>
                  <a href="#" className="p-3 bg-primary-foreground/10 rounded-full hover:bg-primary-foreground/20 transition">
                    <MessageCircle size={20} />
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <h3 className="text-2xl font-serif font-bold mb-6">Send a Message</h3>
              
              <input
                type="text"
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 bg-primary-foreground/10 border border-primary-foreground/20 rounded-lg text-primary-foreground placeholder:text-primary-foreground/60 focus:outline-none focus:border-primary-foreground/40"
                required
              />

              <input
                type="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 bg-primary-foreground/10 border border-primary-foreground/20 rounded-lg text-primary-foreground placeholder:text-primary-foreground/60 focus:outline-none focus:border-primary-foreground/40"
                required
              />

              <select
                value={formData.service}
                onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                className="w-full px-4 py-3 bg-primary-foreground/10 border border-primary-foreground/20 rounded-lg text-primary-foreground placeholder:text-primary-foreground/60 focus:outline-none focus:border-primary-foreground/40"
              >
                <option value="">Select a Service</option>
                <option value="color">Color Transformation</option>
                <option value="cutting">Precision Cutting</option>
                <option value="extensions">Hair Extensions</option>
                <option value="education">Education Program</option>
                <option value="other">Other Inquiry</option>
              </select>

              <textarea
                placeholder="Your Message"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows={4}
                className="w-full px-4 py-3 bg-primary-foreground/10 border border-primary-foreground/20 rounded-lg text-primary-foreground placeholder:text-primary-foreground/60 focus:outline-none focus:border-primary-foreground/40 resize-none"
                required
              ></textarea>

              <button
                type="submit"
                className="w-full px-6 py-3 bg-primary-foreground text-primary rounded-lg font-semibold hover:opacity-90 transition"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-primary-foreground/20 px-4 py-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm opacity-80">
            <p>&copy; 2024 Arby Hairdesign. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:opacity-100">Privacy Policy</a>
              <a href="#" className="hover:opacity-100">Terms of Service</a>
              <a href="#" className="hover:opacity-100">Booking Terms</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
