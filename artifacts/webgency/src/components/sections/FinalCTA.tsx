import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

export function FinalCTA() {
  const [cursorVisible, setCursorVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setCursorVisible((v) => !v);
    }, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="start" className="py-32 bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-primary/5 rounded-[4rem] mx-4 my-8 -z-10" />
      
      <div className="max-w-4xl mx-auto px-6 text-center">
        <span className="text-sm font-semibold tracking-[0.2em] text-primary uppercase">BEGIN YOUR EXPERIENCE</span>
        
        <h2 className="mt-6 text-5xl md:text-6xl font-bold font-serif text-primary leading-tight mb-8">
          Ready to create something unforgettable<span className={`text-accent ${cursorVisible ? 'opacity-100' : 'opacity-0'}`}>|</span>
        </h2>
        
        <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
          Your guests' first impression of your event starts with your invitation. Let's make it one they'll never forget.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <Button size="lg" className="rounded-full px-10 py-7 text-lg shadow-lg hover:shadow-xl transition-all bg-primary hover:bg-primary/90 text-white">
            Let's Get Started!
          </Button>
          <Button variant="outline" size="lg" className="rounded-full px-10 py-7 text-lg border-2 border-primary text-primary hover:bg-primary/5 transition-all">
            See Real Examples
          </Button>
        </div>
      </div>
    </section>
  );
}
