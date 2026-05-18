export function CategoryBar() {
  const categories = [
    "Weddings", "Birthdays", "Baby Showers", "Corporate Events", 
    "Quinceañeras", "Engagement Parties", "Anniversaries", "Graduation", "Bridal Showers"
  ];

  return (
    <div className="w-full bg-white border-y border-gray-100 overflow-hidden py-4">
      <div className="flex w-fit animate-marquee whitespace-nowrap">
        {/* Double the array for seamless looping */}
        {[...categories, ...categories, ...categories].map((cat, i) => (
          <div key={i} className="flex items-center text-sm font-medium tracking-wide text-muted-foreground uppercase px-4">
            <span>{cat}</span>
            <span className="mx-4 text-gray-300">•</span>
          </div>
        ))}
      </div>
    </div>
  );
}
