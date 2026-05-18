import { FaInstagram, FaWhatsapp } from "react-icons/fa";

export function MoreLove() {
  const testimonials = [
    {
      handle: "@daniella",
      text: "Omg Anna I love it 😍 Amazing job really. You just made our invitation more special, Im emotional now hahaha 😊😊 I just wanna share with you that I have been receiving a lot of nice comments on the invitation and everyone is in awe of it and how special it is. Thank you again 🥹",
      source: "instagram"
    },
    {
      handle: "@daria.in",
      text: "Wow, it's beautiful 😍 Thank you so much!! You did outstanding work really ❤️ ❤️",
      source: "instagram"
    },
    {
      handle: "@amy.canadian",
      text: "It's so perfect I'm very very happy about the result. You did absolutely perfect and amazing I am excited to send those out. You did an awesome job on the first invitation everyone loved it and asked where I get it from! ❤️ ❤️",
      source: "whatsapp"
    },
    {
      handle: "@tanysha21dti",
      text: "We are very pleased, this is a modern alternative to paper invitations...",
      source: "instagram"
    }
  ];

  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold font-serif text-foreground mb-4">More Love From Our Clients</h2>
          <p className="text-muted-foreground">Collected from Instagram and WhatsApp</p>
          
          <div className="flex justify-center gap-4 mt-6">
            <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border border-gray-100 text-sm font-medium">
              <FaInstagram className="text-pink-600" size={16} /> Instagram
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border border-gray-100 text-sm font-medium">
              <FaWhatsapp className="text-green-500" size={16} /> WhatsApp
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                  <span className="text-gray-500 font-bold text-sm">{t.handle.charAt(1).toUpperCase()}</span>
                </div>
                <div>
                  <p className="font-bold text-sm text-foreground">{t.handle}</p>
                </div>
                <div className="ml-auto">
                  {t.source === "instagram" ? (
                    <FaInstagram className="text-pink-600" size={16} />
                  ) : (
                    <FaWhatsapp className="text-green-500" size={16} />
                  )}
                </div>
              </div>
              <p className="text-sm text-foreground leading-relaxed">{t.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
