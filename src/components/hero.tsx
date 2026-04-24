import React from 'react';
import { Button } from '@/components/ui/button';
import { Apple } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-mobile');

  return (
    <section className="pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden relative">
      {/* Background blobs for visual interest */}
      <div className="absolute top-0 right-0 -z-10 w-1/2 h-full opacity-10 blur-3xl bg-accent rounded-full translate-x-1/2 -translate-y-1/2" />
      
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <div className="flex-1 text-center lg:text-left space-y-8 animate-in fade-in slide-in-from-left-8 duration-700">
            <div className="inline-block px-4 py-1.5 rounded-full bg-secondary/20 text-primary text-sm font-bold uppercase tracking-wider">
              Health & Safety First
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-bold text-primary leading-[1.1] tracking-tight">
              The Safest Way to <br /> Shop for Groceries
            </h1>
            
            <p className="text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium">
              Join thousands of families using Internship(Olive) to scan, analyze, and discover the healthiest choices for their home. Simple, fast, and secure.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Button className="rounded-full h-16 px-8 text-lg font-bold bg-primary hover:bg-primary/90 flex items-center gap-3">
                <Apple className="w-6 h-6 fill-current" />
                Download for iOS
              </Button>
              <div className="text-sm text-muted-foreground font-semibold flex flex-col items-center lg:items-start">
                <span className="flex items-center gap-1 text-primary">
                  <span className="flex -space-x-2 mr-2">
                    {[1, 2, 3, 4].map(i => (
                      <div key={i} className="w-8 h-8 rounded-full border-2 border-background overflow-hidden bg-muted">
                        <img 
                          src={`https://picsum.photos/seed/${i + 100}/32/32`} 
                          alt="User" 
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                  </span>
                  4.9/5 Rating
                </span>
                <span>Trusted by thousands of healthy families</span>
              </div>
            </div>
          </div>

          <div className="flex-1 relative animate-in fade-in slide-in-from-right-8 duration-1000">
            <div className="relative z-10 animate-float">
              <div className="relative mx-auto w-full max-w-[320px] lg:max-w-[400px] aspect-[9/18.5] bg-black rounded-[3rem] p-3 shadow-2xl border-[8px] border-slate-900">
                <div className="w-full h-full rounded-[2.5rem] overflow-hidden bg-muted relative">
                  {heroImage && (
                    <Image
                      src={heroImage.imageUrl}
                      alt={heroImage.description}
                      fill
                      className="object-cover"
                      priority
                      data-ai-hint={heroImage.imageHint}
                    />
                  )}
                  {/* Mock app UI overlay */}
                  <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/80 to-transparent text-white">
                    <p className="text-xs font-bold uppercase tracking-widest opacity-70 mb-1">Scanning Now</p>
                    <p className="text-xl font-bold">Organic Avocado</p>
                    <div className="flex gap-2 mt-3">
                      <div className="px-2 py-1 rounded bg-secondary text-primary text-[10px] font-bold">HIGH NUTRITION</div>
                      <div className="px-2 py-1 rounded bg-primary text-white text-[10px] font-bold">SAFE CHOISE</div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Decorative elements behind phone */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] -z-10">
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent/40 rounded-full blur-2xl animate-pulse" />
                <div className="absolute bottom-10 left-0 w-48 h-48 bg-primary/10 rounded-full blur-3xl" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
