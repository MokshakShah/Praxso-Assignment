import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ShieldCheck, Zap, Heart, Search } from "lucide-react";

export default function Home() {
  const scanningImage = PlaceHolderImages.find(img => img.id === 'grocery-scanning');
  const healthyFoodImage = PlaceHolderImages.find(img => img.id === 'healthy-food');

  return (
    <div className="min-h-screen selection:bg-accent selection:text-primary">
      <Navbar />
      
      <main>
        <Hero />

        {/* Features Preview Section */}
        <section className="py-20 bg-primary/5">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: <ShieldCheck className="w-8 h-8" />, title: "Safety First", desc: "Real-time verification of ingredients and allergens." },
                { icon: <Zap className="w-8 h-8" />, title: "Instant Scan", desc: "Just point your camera and get full nutritional data." },
                { icon: <Heart className="w-8 h-8" />, title: "Personalized", desc: "Tailored recommendations based on your health goals." },
                { icon: <Search className="w-8 h-8" />, title: "Discovery", desc: "Find new healthy alternatives to your favorite snacks." }
              ].map((feature, idx) => (
                <div key={idx} className="bg-background p-8 rounded-2xl shadow-sm border border-black/5 hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 rounded-xl bg-secondary/20 text-primary flex items-center justify-center mb-6">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-primary mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground font-medium leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Feature Detail 1 */}
        <section className="py-20 lg:py-32">
          <div className="container mx-auto px-4">
            <div className="flex flex-col lg:flex-row items-center gap-16">
              <div className="flex-1 order-2 lg:order-1">
                <div className="relative rounded-[2rem] overflow-hidden shadow-2xl aspect-[4/3]">
                  {scanningImage && (
                    <Image 
                      src={scanningImage.imageUrl} 
                      alt={scanningImage.description} 
                      fill 
                      className="object-cover"
                      data-ai-hint={scanningImage.imageHint}
                    />
                  )}
                  <div className="absolute inset-0 bg-primary/10" />
                </div>
              </div>
              <div className="flex-1 order-1 lg:order-2 space-y-6">
                <h2 className="text-4xl lg:text-5xl font-bold text-primary leading-tight">
                  Know exactly what's <br /> in your shopping cart
                </h2>
                <p className="text-lg text-muted-foreground font-medium">
                  Our advanced AI database analyzes thousands of products every day. We don't just show labels, we interpret them so you can make informed decisions in seconds.
                </p>
                <ul className="space-y-4 pt-4">
                  {['Detect hidden sugars and additives', 'Identify local organic alternatives', 'Compare prices across 100+ retailers'].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 font-semibold text-primary">
                      <div className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center">
                        <div className="w-2 h-2 rounded-full bg-primary" />
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="pt-6">
                  <Button variant="outline" className="rounded-full px-8 py-6 font-bold border-2">Learn more about scanning</Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-20 lg:py-32 relative overflow-hidden">
          <div className="absolute inset-0 -z-10">
            {healthyFoodImage && (
              <Image 
                src={healthyFoodImage.imageUrl} 
                alt={healthyFoodImage.description} 
                fill 
                className="object-cover opacity-10"
                data-ai-hint={healthyFoodImage.imageHint}
              />
            )}
          </div>
          <div className="container mx-auto px-4 text-center">
            <div className="max-w-3xl mx-auto space-y-8">
              <h2 className="text-4xl lg:text-6xl font-bold text-primary">Ready to shop healthier?</h2>
              <p className="text-xl text-muted-foreground font-medium">
                Join our community of over 50,000 families making better choices every day.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <Button className="rounded-full h-16 px-10 text-lg font-bold bg-primary hover:bg-primary/90">Get Started for Free</Button>
                <Button variant="ghost" className="rounded-full h-16 px-10 text-lg font-bold">Contact Sales</Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
            <div className="col-span-2 space-y-6">
              <div className="flex items-center gap-2 font-headline font-bold text-2xl">
                <span className="tracking-tight text-white">Internship<span className="text-secondary">(Olive)</span></span>
              </div>
              <p className="text-primary-foreground/70 max-w-xs font-medium">
                The world's first safety-first grocery shopping companion. Empowering families since 2024.
              </p>
            </div>
            {['Product', 'Company', 'Legal'].map((title, i) => (
              <div key={i} className="space-y-4">
                <h4 className="font-bold text-lg text-secondary">{title}</h4>
                <ul className="space-y-2 opacity-70 font-medium">
                  {['Overview', 'Features', 'Pricing', 'Security'].map(link => (
                    <li key={link} className="hover:text-white transition-colors cursor-pointer">{link}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-20 pt-8 border-t border-white/10 text-center opacity-50 text-sm font-medium">
            © {new Date().getFullYear()} Internship(Olive). All rights reserved. Built for healthy families.
          </div>
        </div>
      </footer>
    </div>
  );
}
