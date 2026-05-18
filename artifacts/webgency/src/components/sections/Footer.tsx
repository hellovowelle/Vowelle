import { FaInstagram, FaTiktok, FaWhatsapp } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-background pt-24 pb-8 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-24">
          <h2 className="text-3xl font-bold font-serif text-foreground mb-4">Do you have questions?</h2>
          <p className="text-muted-foreground mb-8">Contact us:</p>
          
          <div className="flex items-center justify-center gap-6">
            <a href="#" className="w-14 h-14 rounded-full bg-white shadow-md border border-gray-100 flex items-center justify-center text-primary hover:-translate-y-1 transition-transform">
              <FaInstagram size={28} />
            </a>
            <a href="#" className="w-14 h-14 rounded-full bg-white shadow-md border border-gray-100 flex items-center justify-center text-primary hover:-translate-y-1 transition-transform">
              <FaTiktok size={28} />
            </a>
            <a href="#" className="w-14 h-14 rounded-full bg-white shadow-md border border-gray-100 flex items-center justify-center text-primary hover:-translate-y-1 transition-transform">
              <FaWhatsapp size={28} />
            </a>
            <a href="#" className="w-14 h-14 rounded-full bg-white shadow-md border border-gray-100 flex items-center justify-center text-primary hover:-translate-y-1 transition-transform">
              <MdEmail size={28} />
            </a>
          </div>
        </div>
      </div>

      <div className="bg-gray-100 py-6 mt-auto">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="font-serif text-2xl font-bold text-foreground">
            Webgency
          </div>
          
          <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-muted-foreground">
            <a href="#designs" className="hover:text-primary transition-colors">Choose Your Design</a>
            <a href="#how-it-works" className="hover:text-primary transition-colors">How It Works</a>
            <a href="#qa" className="hover:text-primary transition-colors">Q&A</a>
            <span className="hidden md:inline text-gray-300">|</span>
            <span>© 2026 Webgency</span>
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms & Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
