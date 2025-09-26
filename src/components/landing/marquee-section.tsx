import { Infinity, Brain, Scale, Languages, Beaker, Users, PenTool } from 'lucide-react';

const contributors = [
  { name: "Mathematicians", icon: <Infinity className="h-5 w-5" /> },
  { name: "Psychologists", icon: <Brain className="h-5 w-5" /> },
  { name: "Ethicists", icon: <Scale className="h-5 w-5" /> },
  { name: "Law Experts", icon: <Scale className="h-5 w-5" /> },
  { name: "Cognitive Experts", icon: <Brain className="h-5 w-5" /> },
  { name: "Linguists", icon: <Languages className="h-5 w-5" /> },
  { name: "Sociologists", icon: <Users className="h-5 w-5" /> },
  { name: "Domain Specialists", icon: <Beaker className="h-5 w-5" /> },
  { name: "Designers", icon: <PenTool className="h-5 w-5" /> }
];

const MarqueeItem = ({ text, icon }: { text: string, icon: React.ReactNode }) => (
    <div className="flex-shrink-0 flex items-center gap-2 px-6 py-3 text-lg font-medium text-foreground/80 whitespace-nowrap">
      {icon}
      <span className="font-bold">{text}</span>
    </div>
);

export function MarqueeSection() {
  return (
    <section className="py-12 sm:py-16 bg-background overflow-hidden border-y">
        <div className="relative w-full overflow-hidden">
            <div className="flex animate-scroll hover:[animation-play-state:paused]">
                {contributors.map((item, index) => (
                    <div key={index} className="flex-shrink-0 px-4 flex items-center">
                        <MarqueeItem text={item.name} icon={item.icon} />
                        {<span className="text-primary text-2xl">•</span>}
                    </div>
                ))}
                 {contributors.map((item, index) => (
                    <div key={`dup-${index}`} className="flex-shrink-0 px-4 flex items-center" aria-hidden="true">
                        <MarqueeItem text={item.name} icon={item.icon} />
                        {<span className="text-primary text-2xl">•</span>}
                    </div>
                ))}
            </div>
        </div>
    </section>
  );
}
