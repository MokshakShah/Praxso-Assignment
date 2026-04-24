
"use client"

import React, { useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Apple, Star, Shield, Zap } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import gsap from 'gsap';

export function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-mobile');
  const heroRef = useRef(null);
  const textRef = useRef(null);
  const imageContainerRef = useRef(null);
  const badgeRef1 = useRef(null);
  const badgeRef2 = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance animation for text
      gsap.from(".hero-animate-text", {
        y: 40,
        opacity: 0,
        stagger: 0.15,
        duration: 1,
        ease: "power4.out",
        delay: 0.2
      });

      // Entrance animation for image
      gsap.from(imageContainerRef.current, {
        scale: 0.8,
        opacity: 0,
        duration: 1.2,
        ease: "elastic.out(1, 0.75)",
        delay: 0.5
      });

      // Floating badges reveal
      gsap.from([badgeRef1.current, badgeRef2.current], {
        x: (i) => i === 0 ? -100 : 100,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        delay: 1
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Dynamic Background Elements */}
      <div className="absolute top-0 right-0 -z-10 w-full h-full opacity-30">
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-accent/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[10%] left-[-10%] w-[400px] h-[400px] bg-primary/10 rounded-full blur-[100px]" />
      </div>
      
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
          <div ref={textRef} className="flex-1 text-center lg:text-left space-y-8">
            <div className="hero-animate-text inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/5 border border-primary/10 text-primary text-sm font-bold">
              <Star className="w-4 h-4 fill-secondary text-secondary" />
              <span>The world's first safety-first shopping app</span>
            </div>
            
            <h1 className="hero-animate-text text-6xl lg:text-[5.5rem] font-extrabold text-primary leading-[1] tracking-tight">
              The Safest <br /> Way to Shop <br /> For Groceries
            </h1>
            
            <p className="hero-animate-text text-xl lg:text-2xl text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
              Join thousands of families using Internship(Olive) to scan, analyze, and discover the healthiest choices for their home.
            </p>
            
            <div className="hero-animate-text flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6 pt-4">
              <Button className="rounded-full h-16 px-10 text-xl font-bold bg-primary hover:bg-primary/95 transition-all hover:scale-105 shadow-xl shadow-primary/20 flex items-center gap-3">
                <Apple className="w-6 h-6 fill-current" />
                Download for iOS
              </Button>
              
              <div className="flex flex-col items-center lg:items-start">
                <div className="flex -space-x-3 mb-2">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full border-4 border-background overflow-hidden bg-muted shadow-sm">
                      <img 
                        src={`https://picsum.photos/seed/${i + 200}/40/40`} 
                        alt="User profile" 
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                  <div className="w-10 h-10 rounded-full border-4 border-background bg-secondary flex items-center justify-center text-[10px] font-black text-primary shadow-sm">
                    +50K
                  </div>
                </div>
                <p className="text-xs font-bold text-muted-foreground tracking-wide uppercase">
                  Trusted by <span className="text-primary">thousands of healthy families</span>
                </p>
              </div>
            </div>
          </div>

          <div className="flex-1 relative lg:h-[700px] w-full max-w-[500px] mx-auto">
            {/* Floating UI Elements */}
            <div ref={badgeRef1} className="absolute top-[20%] -left-8 lg:-left-16 z-20 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-2xl animate-float flex items-center gap-3 border border-white/20">
              <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center">
                <Shield className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-muted-foreground uppercase">Ingredients</p>
                <p className="text-sm font-bold text-primary">100% Certified Safe</p>
              </div>
            </div>

            <div ref={badgeRef2} className="absolute bottom-[30%] -right-4 lg:-right-8 z-20 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-2xl animate-float-delayed flex items-center gap-3 border border-white/20">
              <div className="w-10 h-10 rounded-xl bg-secondary/20 flex items-center justify-center">
                <Zap className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-muted-foreground uppercase">Instant Result</p>
                <p className="text-sm font-bold text-primary">Under 1 second</p>
              </div>
            </div>

            {/* Phone Mockup */}
            <div ref={imageContainerRef} className="relative z-10 mx-auto w-full max-w-[340px] aspect-[9/18.5] bg-slate-950 rounded-[3.5rem] p-3 shadow-2xl border-[12px] border-slate-900">
              <div className="w-full h-full rounded-[2.8rem] overflow-hidden bg-muted relative">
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
                {/* Mock UI Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
                <div className="absolute inset-x-0 bottom-0 p-8 text-white">
                  <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-secondary mb-1">Product Identified</p>
                    <p className="text-2xl font-black mb-2">Organic Baby Spinach</p>
                    <div className="flex gap-2">
                      <div className="px-2 py-1 rounded-md bg-green-500 text-white text-[9px] font-black uppercase tracking-tighter">No Additives</div>
                      <div className="px-2 py-1 rounded-md bg-secondary text-primary text-[9px] font-black uppercase tracking-tighter">Bio-Certified</div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Camera cutout */}
              <div className="absolute top-6 left-1/2 -translate-x-1/2 w-24 h-6 bg-slate-900 rounded-full" />
            </div>

            {/* Background Aura */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[110%] -z-10 bg-gradient-to-br from-accent/20 to-primary/5 rounded-[50%] blur-[100px]" />
          </div>
        </div>
      </div>
    </section>
  );
}
