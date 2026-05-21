import { useEffect, useState } from "react";
import { Link } from "wouter";
import { FaInstagram, FaTiktok, FaWhatsapp } from "react-icons/fa";

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-300 ${
        scrolled ? "bg-white/95 backdrop-blur-sm border-b border-gray-200" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/">
          <img src="/logo.png" alt="Logo" className="h-12 w-12 object-contain" />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#designs" className="text-sm font-medium text-foreground hover:text-primary transition-colors">Choose Your Design</a>
          <a href="#start" className="text-sm font-medium text-foreground hover:text-primary transition-colors">Let's Get Started</a>
          <a href="#reviews" className="text-sm font-medium text-foreground hover:text-primary transition-colors">Reviews</a>
          <a href="#how-it-works" className="text-sm font-medium text-foreground hover:text-primary transition-colors">How It Works</a>
          <a href="#qa" className="text-sm font-medium text-foreground hover:text-primary transition-colors">Q&A</a>
        </nav>

        {/* Social Icons */}
        <div className="flex items-center gap-4 text-foreground">
          <a href="#" className="hover:text-primary transition-colors"><FaInstagram size={20} /></a>
          <a href="#" className="hover:text-primary transition-colors"><FaTiktok size={20} /></a>
          <a href="#" className="hover:text-primary transition-colors"><FaWhatsapp size={20} /></a>
        </div>
      </div>
    </header>
  );
}
