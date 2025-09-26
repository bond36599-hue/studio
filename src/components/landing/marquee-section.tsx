const contributors = [
  "Mathematicians",
  "Psychologists",
  "Ethicists",
  "Law Experts",
  "Cognitive Experts",
  "Linguists",
  "Sociologists",
  "Domain Specialists"
];

const MarqueeItem = ({ text }: { text: string }) => (
    <div className="flex-shrink-0 px-8 py-3 text-2xl font-semibold font-headline text-center rounded-full border-2 border-primary/20 bg-primary/5 text-primary whitespace-nowrap">
      {text}
    </div>
);

export function MarqueeSection() {
  const marqueeContent = [...contributors, ...contributors]; // Duplicate for seamless loop

  return (
    <section className="py-12 sm:py-16 bg-background overflow-hidden">
        <div className="relative w-full overflow-hidden">
            <div className="flex w-max animate-scroll hover:[animation-play-state:paused]">
                {marqueeContent.map((item, index) => (
                    <div key={index} className="flex-shrink-0 px-4">
                        <MarqueeItem text={item} />
                    </div>
                ))}
            </div>
        </div>
    </section>
  );
}
