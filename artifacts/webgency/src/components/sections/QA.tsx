import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function QA() {
  const faqs = [
    {
      q: "What can be changed in the template for free?",
      a: "We can update texts, photos/images, colors, and customize the RSVP form by adding or removing questions based on your needs. Also, small design changes, such as adding/removing an element is also free of charge."
    },
    {
      q: "How can I see the RSVP responses from my guests?",
      a: "All RSVP responses are automatically collected and organized in a clear, structured Google Sheet. You'll receive access as soon as your invitation is ready, making it easy to track every response in real time! Access can also be shared with your event planner for seamless coordination."
    },
    {
      q: "Is this cheaper than paper invitations?",
      a: "For 50 guests, paper invitations typically cost €150-€400 when you factor in design, print, and postage. Our digital invitation starts at €65 and works for any number of guests."
    },
    {
      q: "What if we need changes after we see the first version?",
      a: "Make as many changes as you want. Unlimited revisions are included - we make adjustments within 1-2 days. And even after your invitation is live and guests are RSVPing, you can still message us with updates. We're here until your wedding day."
    },
    {
      q: "We're not sure what design we want - can you help?",
      a: "Absolutely. Just tell us your wedding colors, venue vibe, and any photos you love - and we'll suggest the perfect direction. Many of our favorite invitations started with 'we have no idea, surprise us.'"
    },
    {
      q: "What if our guests aren't tech-savvy?",
      a: "All they need is a phone and a tap. No app, no download, no account. The invitation is a web link - simply share it with your guests via message, email, or even a QR code."
    },
    {
      q: "Is it possible to make an invitation without our photos?",
      a: "Absolutely! We can use wedding-related images like rings, your venue, or other elegant details. If you prefer, our designers can create illustrations of you instead — just contact us before placing your order. We offer different illustration styles, and pricing depends on the complexity."
    },
    {
      q: "How is this different from making one ourselves on Canva?",
      a: "Such tools give everyone the same starting point. We start with you - your theme, your photos, your music, your story. The result is something your guests have never seen before. Plus, we handle all the technical work, the RSVP setup, and every update along the way."
    },
    {
      q: "How long will the invitation be available?",
      a: "Your digital invitation will remain active until your wedding date and two months after, no matter when we started working on it."
    },
    {
      q: "Do you collaborate with event planners or organizers?",
      a: "Yes, we're happy to collaborate! We offer two partnership options: Your couples get a 10% discount on our invitations; You receive a 10% referral commission for every client you send our way. If you're interested in working together, feel free to reach out!"
    }
  ];

  return (
    <section id="qa" className="py-24 bg-background">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold tracking-[0.2em] text-muted-foreground uppercase">EVERYTHING EXPLAINED</span>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold font-serif text-foreground">Common Questions</h2>
        </div>

        <Accordion type="single" collapsible defaultValue="item-0" className="w-full space-y-4">
          {faqs.map((faq, idx) => (
            <AccordionItem key={idx} value={`item-${idx}`} className="bg-white rounded-xl border border-gray-100 px-6 shadow-sm">
              <AccordionTrigger className="text-left font-bold text-foreground py-6 hover:no-underline hover:text-primary transition-colors">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-6 leading-relaxed">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
