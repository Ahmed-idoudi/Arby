'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full bg-background/95 backdrop-blur-md z-50 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-2xl font-serif font-bold text-primary">Arby</span>
            <span className="text-sm text-muted-foreground">HAIRDESIGN</span>
          </Link>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="#portfolio" className="text-foreground hover:text-primary transition">
              Portfolio
            </Link>
            <Link href="#about" className="text-foreground hover:text-primary transition">
              About
            </Link>
            <Link href="#services" className="text-foreground hover:text-primary transition">
              Services
            </Link>
            <Link href="#education" className="text-foreground hover:text-primary transition">
              Education
            </Link>
            <Link href="#contact" className="text-foreground hover:text-primary transition">
              Contact
            </Link>
            <button className="px-6 py-2 bg-primary text-primary-foreground rounded-full hover:opacity-90 transition">
              Book Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link href="#portfolio" className="block px-4 py-2 hover:bg-muted rounded">
              Portfolio
            </Link>
            <Link href="#about" className="block px-4 py-2 hover:bg-muted rounded">
              About
            </Link>
            <Link href="#services" className="block px-4 py-2 hover:bg-muted rounded">
              Services
            </Link>
            <Link href="#education" className="block px-4 py-2 hover:bg-muted rounded">
              Education
            </Link>
            <Link href="#contact" className="block px-4 py-2 hover:bg-muted rounded">
              Contact
            </Link>
            <button className="w-full px-4 py-2 bg-primary text-primary-foreground rounded">
              Book Now
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
