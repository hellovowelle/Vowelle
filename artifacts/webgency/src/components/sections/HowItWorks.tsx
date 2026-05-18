import { Button } from "@/components/ui/button";

export function HowItWorks() {
  const steps = [
    {
      num: 1,
      title: "Choose & Pay",
      desc: "Select your preferred design and features, then place your order in just a few clicks with secure payment."
    },
    {
      num: 2,
      title: "Share Event Details",
      desc: "We'll send you a short questionnaire where you can add your event details and design preferences. If anything's unclear, we'll get in touch."
    },
    {
      num: 3,
      title: "Get Your Invitation",
      desc: "You'll get the first version to review. Need changes? We refine everything quickly until it's perfect. Then you're ready to share and receive RSVPs effortlessly 📲"
    }
  ];

  return (
    <section className="py-24 bg-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <span className="text-sm font-semibold tracking-[0.2em] text-muted-foreground uppercase">SIMPLE PROCESS</span>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold font-serif text-foreground mb-4">How It Works</h2>
          <p className="text-lg text-muted-foreground">From idea to stunning invitation in 3 easy steps</p>
        </div>

        <div className="relative">
          {/* Dashed Line Background */}
          <div className="hidden md:block absolute top-8 left-[10%] right-[10%] h-[2px] border-t-2 border-dashed border-gray-200 -z-10" />

          <div className="grid md:grid-cols-3 gap-12 relative">
            {steps.map((step) => (
              <div key={step.num} className="relative flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center text-2xl font-bold font-serif shadow-lg mb-6 mx-auto ring-8 ring-white">
                  {step.num}
                </div>
                <h3 className="text-2xl font-bold font-serif text-foreground mb-4">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed max-w-sm">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 text-center">
          <Button size="lg" className="rounded-full px-10 py-6 text-lg shadow-lg hover:shadow-xl transition-all">
            Let's Get Started!
          </Button>
        </div>
      </div>
    </section>
  );
}
