import { Button } from "@/components/ui/button";

export function WhatsIncluded() {
  const items = [
    { icon: "✏️", text: "Personalised design with your event details, colors and 3 photos" },
    { icon: "📅", text: "5 sections of your choice" },
    { icon: "🔄", text: "Unlimited updates until your event day" },
    { icon: "🌐", text: "Available in any language" },
    { icon: "📧", text: "Smart RSVP tracking" },
    { icon: "⭐", text: "Opening animation" },
    { icon: "👤", text: "Your personal designer, by your side" },
    { icon: "📱", text: "QR code included for physical display" },
  ];

  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold tracking-[0.2em] text-muted-foreground uppercase">EVERYTHING YOU NEED</span>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold font-serif text-foreground">What's Included In Every Invitation</h2>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 items-stretch">
          <div className="lg:col-span-3 grid sm:grid-cols-2 gap-x-8 gap-y-6">
            {items.map((item, idx) => (
              <div key={idx} className="flex gap-4">
                <span className="text-xl flex-shrink-0">{item.icon}</span>
                <span className="text-foreground font-medium leading-snug">{item.text}</span>
              </div>
            ))}
          </div>

          <div className="lg:col-span-2">
            <div className="border-2 border-primary rounded-3xl p-8 bg-white shadow-xl relative overflow-hidden h-full flex flex-col justify-center">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -z-10" />
              
              <span className="text-sm font-bold tracking-widest text-primary uppercase mb-4">NO LIMITS. EVER.</span>
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-6xl font-bold font-serif text-foreground">1,172+</span>
              </div>
              <p className="text-lg font-medium text-foreground mb-6">invitations created and counting</p>
              
              <h4 className="text-xl font-bold text-foreground mb-4">Send to 10 guests or 10,000. Same price.</h4>
              <p className="text-muted-foreground mb-8">
                One link, any number of guests. No per-guest pricing, no extra fees. One-time payment only.
              </p>

              <div className="flex flex-wrap gap-2 mt-auto">
                <span className="px-3 py-1 bg-gray-100 rounded-full text-xs font-medium text-gray-600">Unlimited guests</span>
                <span className="px-3 py-1 bg-gray-100 rounded-full text-xs font-medium text-gray-600">One link</span>
                <span className="px-3 py-1 bg-gray-100 rounded-full text-xs font-medium text-gray-600">One-time payment</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 text-center">
          <Button size="lg" className="rounded-full px-10 py-6 text-lg shadow-lg hover:shadow-xl transition-all">
            Let's Get Started!
          </Button>
        </div>
      </div>
    </section>
  );
}
