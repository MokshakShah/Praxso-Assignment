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
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-background/80 backdrop-blur-md shadow-sm py-2' : 'bg-transparent py-4'
    }`}>
      <div className="container mx-auto px-4 flex items-center justify-between">
        <Link href="/">
          <OliveLogo />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            link.items ? (
              <NavDropdown key={link.label} label={link.label} items={link.items} />
            ) : (
              <Link 
                key={link.label} 
                href={link.href!} 
                className="text-sm font-medium transition-colors hover:text-primary"
              >
                {link.label}
              </Link>
            )
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-4">
          <Button variant="ghost" className="text-sm font-semibold hover:bg-primary/5">
            Sign in
          </Button>
          <Button className="rounded-full px-6 py-6 font-semibold bg-primary hover:bg-primary/90">
            Get Olive
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="lg:hidden p-2 text-primary"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-background border-b border-border p-4 animate-in fade-in slide-in-from-top-4">
          <div className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <div key={link.label} className="py-2">
                <div className="font-semibold text-primary mb-2">{link.label}</div>
                {link.items && (
                  <div className="pl-4 flex flex-col gap-2">
                    {link.items.map(item => (
                      <div key={item} className="text-sm text-muted-foreground">{item}</div>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <hr className="border-border" />
            <div className="flex flex-col gap-2 pt-2">
              <Button variant="outline" className="w-full">Sign in</Button>
              <Button className="w-full bg-primary">Get Olive</Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
