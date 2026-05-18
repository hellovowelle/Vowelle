import { Button } from "@/components/ui/button";

export function Reviews() {
  const reviews = [
    {
      name: "Eleonore Cappellaro",
      text: "We had our wedding website created by Webgency in both German and Italian, and we are absolutely thrilled! Their pricing was completely transparent. We chose Template 4 and also requested a custom additional page — everything was implemented perfectly and exactly as we envisioned. The final website looks beautiful and works flawlessly. Highly recommend to anyone looking for a professional, reliable, and creative team!"
    },
    {
      name: "Dea Saflan",
      text: "EXCELLENT SERVICE 😍 I came across Webgency by coincidence and quickly realized they provide everything you could need for a perfect wedding invitation. Anna was incredibly responsive, supportive, and accommodating to all my requests. She was always on time and so patient. Out of everything you have to plan for a wedding, this was by far the easiest part — and that's all thanks to them."
    },
    {
      name: "Deborah Osong",
      text: "We really want to say thank you, thank you! You've been so helpful and more than available. We needed to make different adjustments and over and over again you proved to be reliable, efficient and patient. Our guests adore the way the invitation came out and we received lots of compliments."
    },
    {
      name: "Vette Smith",
      text: "Flawless service and beautiful results! Webgency exceeded our expectations at every step. Communication was clear and professional, proofs arrived quickly, and edits — big or small — were made almost immediately with great attention to detail. The final digital invitations looked stunning."
    }
  ];

  return (
    <section id="reviews" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold tracking-[0.2em] text-muted-foreground uppercase">LOVED WORLDWIDE</span>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold font-serif text-foreground mb-6">Customer Feedback</h2>
          
          <div className="flex flex-col items-center justify-center gap-2">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-white shadow-sm border border-gray-100 flex items-center justify-center font-bold text-blue-600">
                G
              </div>
              <span className="text-2xl font-bold text-foreground">5.0</span>
              <div className="flex text-yellow-400 text-xl tracking-widest">
                ★★★★★
              </div>
            </div>
            <span className="text-sm font-medium text-muted-foreground">Google Reviews</span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((review, idx) => (
            <div key={idx} className="bg-gray-50 rounded-2xl p-6 border border-gray-100 flex flex-col">
              <div className="flex text-yellow-400 text-sm mb-4">★★★★★</div>
              <p className="text-muted-foreground text-sm leading-relaxed flex-grow italic mb-6">"{review.text}"</p>
              <div className="mt-auto">
                <p className="font-bold text-foreground text-sm">{review.name}</p>
                <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                  <span className="w-3 h-3 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-[8px] font-bold">G</span>
                  Posted on Google
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button variant="outline" className="rounded-full px-8 py-5 text-foreground hover:bg-gray-50 transition-all border-gray-200">
            See all reviews on Google
          </Button>
        </div>
      </div>
    </section>
  );
}
