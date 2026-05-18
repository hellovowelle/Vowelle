import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

const TYPEWRITER_PHRASES = [
  "designed to enjoy",
  "designed to impress",
  "designed to share",
];

export function Hero() {
  const [text, setText] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentPhrase = TYPEWRITER_PHRASES[phraseIndex];
    const typeSpeed = isDeleting ? 50 : 100;
    const pauseTime = 2000;

    const timeout = setTimeout(() => {
      if (!isDeleting && text === currentPhrase) {
        setTimeout(() => setIsDeleting(true), pauseTime);
      } else if (isDeleting && text === "") {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % TYPEWRITER_PHRASES.length);
      } else {
        setText((prev) =>
          isDeleting
            ? currentPhrase.substring(0, prev.length - 1)
            : currentPhrase.substring(0, prev.length + 1)
        );
      }
    }, typeSpeed);

    return () => clearTimeout(timeout);
  }, [text, isDeleting, phraseIndex]);

  return (
    <section className="relative pt-12 pb-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Content */}
        <div className="max-w-xl">
          <h1 className="text-5xl md:text-7xl font-bold text-foreground leading-[1.1] mb-6 font-serif">
            Digital Invitations
            <br />
            <span className="text-accent italic">
              {text}
              <span className="animate-pulse">|</span>
            </span>
          </h1>
          
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            With smart RSVP, interactive maps, music, and more. Unlimited revisions. 
            In any language, anywhere in the world.
          </p>

          <div className="flex items-center gap-3 mb-10">
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-white shadow-sm border border-gray-100">
              <span className="font-bold text-blue-600">G</span>
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1 text-yellow-400 text-sm">
                <span>5.0</span>
                <span>★★★★★</span>
              </div>
              <a href="#reviews" className="text-xs font-medium text-foreground hover:underline">
                Google Reviews &rarr;
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 mb-12">
            <Button className="rounded-full px-8 py-6 text-base shadow-lg hover:shadow-xl transition-all" size="lg">
              Create My Invitation
            </Button>
            <Button variant="outline" className="rounded-full px-8 py-6 text-base border-2 border-primary text-primary hover:bg-primary/5 transition-all" size="lg">
              View Examples
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-muted-foreground">
            <span className="flex items-center gap-2">
              <span className="text-green-500">✓</span> 1000+ invitations made
            </span>
            <span className="flex items-center gap-2">
              <span>🌍</span> 35+ countries
            </span>
            <span className="flex items-center gap-2">
              <span>⏱</span> 24h express delivery
            </span>
          </div>
        </div>

        {/* Right Images */}
        <div className="relative h-[600px] flex items-center justify-center">
          {/* Background Arch */}
          <div className="absolute inset-0 bg-primary/5 rounded-t-full max-w-[400px] mx-auto h-[110%] -top-[10%] -z-10" />
          
          <div className="relative w-full max-w-[500px] h-[600px]">
            <img 
              src="/images/hero-1.png" 
              alt="Invitation design" 
              className="absolute left-0 top-10 w-[240px] rounded-[2rem] shadow-2xl z-10 rotate-[-5deg] border-4 border-gray-900 object-cover h-[500px]"
            />
            <img 
              src="/images/hero-2.png" 
              alt="Invitation design" 
              className="absolute right-0 top-0 w-[260px] rounded-[2rem] shadow-2xl z-20 rotate-[3deg] border-4 border-gray-900 object-cover h-[540px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
