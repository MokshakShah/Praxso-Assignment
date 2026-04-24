"use client"

import React, { useState, useEffect } from 'react';
import { OliveLogo } from './olive-logo';
import { NavDropdown } from './nav-dropdown';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';

const NAV_LINKS = [
  { label: 'Solutions', items: ['Personal Health', 'Family Safety', 'Business Enterprise', 'Retail Partners'] },
  { label: 'Features', items: ['Food Scanning', 'Ingredient Analysis', 'Price Comparison', 'Healthy Recipes'] },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Blog', href: '/blog' },
  { label: 'Restaurants', items: ['Nearby Healthy', 'Certified Kitchens', 'Menu Analysis'] },
  { label: 'Food', items: ['Organic Produce', 'Gluten Free', 'Vegan Options'] },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled ? 'bg-background/80 backdrop-blur-xl shadow-lg shadow-black/5 py-3' : 'bg-transparent py-6'
    }`}>
      <div className="container mx-auto px-4 flex items-center justify-between">
        <Link href="/">
          <OliveLogo />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-10">
          {NAV_LINKS.map((link) => (
            link.items ? (
              <NavDropdown key={link.label} label={link.label} items={link.items} />
            ) : (
              <Link 
                key={link.label} 
                href={link.href!} 
                className="text-sm font-bold tracking-tight transition-all hover:text-primary hover:scale-105"
              >
                {link.label}
              </Link>
            )
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-6">
          <Button variant="ghost" className="text-sm font-black hover:bg-primary/5 px-6">
            Sign in
          </Button>
          <Button className="rounded-full px-8 py-6 font-black bg-primary hover:bg-primary/95 transition-transform hover:scale-105 shadow-lg shadow-primary/20">
            Get Olive
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="lg:hidden p-2 text-primary"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-[72px] bg-background/95 backdrop-blur-xl z-40 p-8 animate-in fade-in slide-in-from-top-10 duration-500 overflow-y-auto">
          <div className="flex flex-col gap-10">
            {NAV_LINKS.map((link) => (
              <div key={link.label} className="space-y-4">
                <div className="font-black text-2xl text-primary">{link.label}</div>
                {link.items && (
                  <div className="grid grid-cols-2 gap-4">
                    {link.items.map(item => (
                      <div key={item} className="text-sm font-bold text-muted-foreground bg-primary/5 p-3 rounded-xl">{item}</div>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="flex flex-col gap-4 pt-10">
              <Button variant="outline" className="w-full h-16 rounded-2xl font-black text-lg border-primary/20">Sign in</Button>
              <Button className="w-full h-16 rounded-2xl font-black text-lg bg-primary">Get Olive</Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
