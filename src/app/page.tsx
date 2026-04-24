import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ShieldCheck, Zap, Heart, Search, ChevronRight, CheckCircle2 } from "lucide-react";

export default function Home() {
  const scanningImage = PlaceHolderImages.find(img => img.id === 'grocery-scanning');
  const healthyFoodImage = PlaceHolderImages.find(img => img.id === 'healthy-food');

  return (
    <div className="min-h-screen selection:bg-accent selection:text-primary">
      <Navbar />
      
      <main>
        <Hero />

        {/* Partners Section */}
        <section className="py-12 border-y border-primary/5 bg-background">
          <div className="container mx-auto px-4">
            <p className="text-center text-xs font-black uppercase tracking-[0.2em] text-muted-foreground mb-10">Works with your favorite retailers</p>
            <div className="flex flex-wrap justify-center items-center gap-8 lg:gap-20 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
              {['Whole Foods', 'Trader Joe\'s', 'Sprouts', 'Erewhon', 'Wegmans', 'Publix'].map((brand) => (
                <span key={brand} className="text-xl font-black text-primary tracking-tighter cursor-default hover:text-secondary transition-colors">{brand}</span>
              ))}
            </div>
          </div>
        </section>

        {/* Value Proposition Grid */}
        <section className="py-24 lg:py-40 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mb-20">
              <h2 className="text-4xl lg:text-6xl font-black text-primary mb-6 leading-tight">We help you find <br /> what's actually good.</h2>
              <p className="text-lg lg:text-xl text-muted-foreground font-medium">Grocery labels are designed to sell, not to inform. Internship(Olive) cuts through the noise to give you the truth.</p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
              {[
                { 
                  icon: <ShieldCheck className="w-10 h-10" />, 
                  title: "Allergen Alerts", 
                  desc: "Never miss a hidden ingredient. We flag exactly what matters to your family's safety profile.",
                  color: "bg-red-50 text-red-600"
                },
                { 
                  icon: <Zap className="w-10 h-10" />, 
                  title: "Real-time Scoring", 
                  desc: "Get an Olive Score from 1-100 instantly for any product, based on clean label standards.",
                  color: "bg-yellow-50 text-yellow-600"
                },
                { 
                  icon: <Heart className="w-10 h-10" />, 
                  title: "Personal Health", 
                  desc: "Connect your fitness data to see how each grocery item impacts your specific wellness goals.",
                  color: "bg-green-50 text-green-600"
                }
              ].map((feature, idx) => (
                <div key={idx} className="group p-10 rounded-[2.5rem] bg-background border border-primary/5 hover:border-primary/20 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/5">
                  <div className={`w-16 h-16 rounded-2xl ${feature.color} flex items-center justify-center mb-8 transition-transform group-hover:scale-110`}>
                    {feature.icon}
                  </div>
                  <h3 className="text-2xl font-black text-primary mb-4">{feature.title}</h3>
                  <p className="text-muted-foreground font-medium leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Feature Detail: Image + Text Split */}
        <section className="py-24 lg:py-40 relative overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="flex flex-col lg:flex-row items-center gap-20">
              <div className="flex-1 space-y-10">
                <div className="space-y-4">
                  <span className="text-secondary font-black uppercase tracking-[0.2em] text-xs">Deep Analysis</span>
                  <h2 className="text-4xl lg:text-7xl font-black text-primary leading-[0.9] tracking-tighter">
                    Ingredient <br /> Transparency.
                  </h2>
                </div>
                <p className="text-xl text-muted-foreground font-medium leading-relaxed">
                  Most "natural" labels aren't natural at all. Our proprietary database tracks over 400 additives that other apps ignore.
                </p>
                <div className="grid sm:grid-cols-2 gap-6">
                  {[
                    "Artificial Sweeteners",
                    "Hidden Sugars",
                    "Seed Oils",
                    "Harmful Dyes",
                    "GMO Components",
                    "Microplastics"
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-secondary" />
                      <span className="font-bold text-primary">{item}</span>
                    </div>
                  ))}
                </div>
                <Button className="h-16 px-10 rounded-full text-lg font-black group">
                  Explore our Database
                  <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
              <div className="flex-1">
                <div className="relative rounded-[3rem] overflow-hidden shadow-2xl group">
                  {scanningImage && (
                    <Image 
                      src={scanningImage.imageUrl} 
                      alt={scanningImage.description} 
                      width={800}
                      height={600}
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      data-ai-hint={scanningImage.imageHint}
                    />
                  )}
                  <div className="absolute inset-0 bg-primary/10 mix-blend-overlay" />
                  <div className="absolute bottom-10 left-10 right-10 p-8 bg-white/90 backdrop-blur-xl rounded-3xl border border-white/20 shadow-xl">
                    <p className="text-xs font-black uppercase text-secondary mb-2 tracking-widest">Olive Score</p>
                    <div className="flex items-end gap-4">
                      <span className="text-6xl font-black text-primary">94</span>
                      <span className="text-lg font-bold text-green-600 mb-2">Excellent Choice</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* High-Impact CTA */}
        <section className="py-32 lg:py-56 bg-primary relative overflow-hidden">
          {/* Abstract blobs */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-secondary opacity-10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-white opacity-5 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2" />
          
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto text-center space-y-12">
              <h2 className="text-5xl lg:text-[6rem] font-black text-white leading-[0.9] tracking-tighter">
                Shop safer. <br /> Live better.
              </h2>
              <p className="text-xl lg:text-3xl text-primary-foreground/70 font-medium max-w-2xl mx-auto">
                Join 50,000+ healthy families who have scanned over 2 million products.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-8">
                <Button className="h-20 px-12 rounded-full bg-secondary text-primary hover:bg-white text-2xl font-black transition-all shadow-2xl shadow-black/20">
                  Get Olive App Free
                </Button>
                <Button variant="ghost" className="h-20 px-10 rounded-full text-white hover:bg-white/10 text-xl font-bold">
                  View Demo
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-24 bg-white border-t border-primary/5">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-16">
            <div className="lg:col-span-2 space-y-8">
              <div className="flex items-center gap-2 font-headline font-bold text-2xl text-primary">
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                   <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="w-5 h-5 text-secondary">
                    <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 21 2c-2.5 4-3 5.5-4.1 11.2A7 7 0 0 1 11 20Z" />
                  </svg>
                </div>
                <span>Internship<span className="text-secondary font-black">(Olive)</span></span>
              </div>
              <p className="text-muted-foreground text-lg font-medium leading-relaxed max-w-sm">
                The world's first safety-first grocery companion. Empowering families to make healthier choices since 2024.
              </p>
              <div className="flex gap-4">
                {['Twitter', 'Instagram', 'LinkedIn'].map(social => (
                  <div key={social} className="w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center text-primary font-bold text-xs cursor-pointer hover:bg-secondary transition-colors">
                    {social[0]}
                  </div>
                ))}
              </div>
            </div>
            {['Product', 'Resources', 'Legal'].map((title, i) => (
              <div key={i} className="space-y-6">
                <h4 className="font-black text-primary text-sm uppercase tracking-[0.2em]">{title}</h4>
                <ul className="space-y-4">
                  {(title === 'Product' ? ['Scanning', 'Pricing', 'API', 'App Store'] : 
                    title === 'Resources' ? ['Blog', 'Support', 'Newsletter', 'Press'] : 
                    ['Privacy', 'Terms', 'Security', 'Compliance']).map(link => (
                    <li key={link} className="text-muted-foreground font-bold hover:text-primary transition-colors cursor-pointer">{link}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-24 pt-10 border-t border-primary/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-muted-foreground text-sm font-bold">© {new Date().getFullYear()} Internship(Olive). All rights reserved.</p>
            <div className="flex gap-8 text-sm font-bold text-muted-foreground">
              <span className="hover:text-primary cursor-pointer transition-colors">Status</span>
              <span className="hover:text-primary cursor-pointer transition-colors">System</span>
              <span className="hover:text-primary cursor-pointer transition-colors">Contact</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
