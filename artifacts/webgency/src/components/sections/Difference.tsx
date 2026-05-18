import { motion } from "framer-motion";

export function Difference() {
  const features = [
    {
      title: "Unlimited revisions",
      desc: "Not happy with something? We change it. And again. And again. There's no limit. Your invitation is done when you say it's done."
    },
    {
      title: "Your designer, by your side",
      desc: "From the first message to the morning of your wedding, your personal designer is available for updates, tweaks, and last-minute changes. Real people, real care."
    },
    {
      title: "Delivered in as little as 24 hours",
      desc: "Standard delivery is 4-7 days. But if your wedding is very soon - our express option means your invitation is ready in less than 24-48 hours."
    },
    {
      title: "Unlimited guests, one link",
      desc: "Send it to 50 guests or 50,000. There's no per-guest cost, no extra fees, no limits. Share by social media, email, WhatsApp, text messages or QR code - instantly, for free."
    },
    {
      title: "Bring Your Ideas to Life",
      desc: "Custom illustrations, moving animations, a video of your proposal, your favourite song, and a photo of your cat! No idea is too wild. If you can imagine it, we can create it."
    }
  ];

  return (
    <section id="how-it-works" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold tracking-[0.2em] text-muted-foreground uppercase">OUR DIFFERENCE</span>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold font-serif text-foreground">What You Won't Find Anywhere Else</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-primary/5 rounded-[2.5rem] transform -rotate-3 scale-105" />
              <img 
                src="/images/difference-mockup.png" 
                alt="Invitation details" 
                className="relative z-10 w-[300px] rounded-[2rem] shadow-2xl border-[6px] border-gray-900 object-cover h-[600px]"
              />
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {features.map((feature, idx) => (
              <div key={idx} className="flex gap-4">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-primary text-sm">
                    ✓
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground font-serif mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
