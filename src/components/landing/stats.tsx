const stats = [
  { value: "1,200+", label: "Contributors" },
  { value: "50+", label: "Orgs Connected" },
  { value: "800+", label: "Issues Solved" },
  { value: "300+", label: "Experts Online" },
];

export function Stats() {
  return (
    <section className="py-16 sm:py-20 bg-background">
      <div className="container px-4 md:px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-2 gap-y-10 gap-x-8 md:grid-cols-4">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <p className="text-4xl sm:text-5xl font-bold font-headline text-primary">
                {stat.value}
              </p>
              <p className="mt-2 text-sm sm:text-base text-muted-foreground">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
