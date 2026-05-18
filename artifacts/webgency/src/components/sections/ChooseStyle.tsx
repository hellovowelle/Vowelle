import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export function ChooseStyle() {
  const styles = [
    {
      name: "Vibrant Vows",
      badge: "NEW ✨",
      image: "/images/style-vibrant-vows.png"
    },
    {
      name: "Dolce Vita",
      badge: "NEW ✨",
      image: "/images/style-dolce-vita.png"
    },
    {
      name: "Destination Love",
      badge: "Most Popular 🔥",
      image: "/images/style-destination.png"
    },
    {
      name: "Eternal Romance",
      badge: "Client Favorite 💜",
      image: "/images/style-eternal.png"
    },
    {
      name: "Royal Gold",
      image: "/images/style-royal.png"
    },
    {
      name: "Minimalist",
      image: "/images/style-minimalist.png"
    }
  ];

  return (
    <section id="designs" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <span className="text-sm font-semibold tracking-[0.2em] text-muted-foreground uppercase">EXCLUSIVE DESIGNS</span>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold font-serif text-foreground">Choose Your Style</h2>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            Each template is personalized - we'll adjust the text, photos, and colors to match your event style, whether it's a birthday, wedding, or corporate celebration.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {styles.map((style, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-gray-50 rounded-2xl p-6 flex flex-col items-center text-center group hover:shadow-xl transition-all duration-300 border border-gray-100"
            >
              <div className="relative w-[220px] h-[450px] mb-8 overflow-hidden rounded-[1.5rem] shadow-md border-4 border-white group-hover:-translate-y-2 transition-transform duration-300">
                <img src={style.image} alt={style.name} className="w-full h-full object-cover" />
              </div>
              
              {style.badge && (
                <span className="inline-block px-3 py-1 bg-white shadow-sm border border-gray-100 rounded-full text-xs font-semibold text-foreground mb-3">
                  {style.badge}
                </span>
              )}
              
              <h3 className="text-2xl font-serif font-bold text-foreground mb-6">{style.name}</h3>
              
              <div className="flex gap-3 w-full justify-center">
                <Button className="rounded-full flex-1">Preview</Button>
                <Button variant="outline" className="rounded-full flex-1 border-primary text-primary hover:bg-primary/5">Order</Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
