
'use client';

import { useState, useEffect, useRef } from 'react';
import { useInView } from 'react-intersection-observer';

const stats = [
  { value: 1200, label: "Contributors", suffix: "+" },
  { value: 50, label: "Orgs Connected", suffix: "+" },
  { value: 800, label: "Issues Solved", suffix: "+" },
  { value: 300, label: "Experts Online", suffix: "+" },
];

const AnimatedStat = ({ value, label, suffix }: { value: number, label: string, suffix?: string }) => {
  const [count, setCount] = useState(0);
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.5,
  });
  const duration = 1000; // 1 second for animation

  useEffect(() => {
    if (inView) {
      let start = 0;
      const end = value;
      const startTime = Date.now();

      const frame = () => {
        const now = Date.now();
        const progress = Math.min((now - startTime) / duration, 1);
        const current = Math.floor(progress * end);
        setCount(current);

        if (progress < 1) {
          requestAnimationFrame(frame);
        }
      };
      requestAnimationFrame(frame);
    }
  }, [inView, value]);

  return (
    <div ref={ref} className="text-center">
      <p className="text-4xl sm:text-5xl font-bold font-headline text-primary">
        {count.toLocaleString()}{suffix}
      </p>
      <p className="mt-2 text-sm sm:text-base text-muted-foreground">
        {label}
      </p>
    </div>
  );
};


export function Stats() {
  return (
    <section className="py-16 sm:py-20 bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl font-bold font-headline sm:text-4xl">Making Real Impact</h2>
          <p className="mt-4 text-muted-foreground md:text-lg">
            Join a thriving community of experts collaborating to solve the world&apos;s most challenging problems.
          </p>
        </div>
        <div className="max-w-5xl mx-auto grid grid-cols-2 gap-y-10 gap-x-8 md:grid-cols-4">
          {stats.map((stat, index) => (
            <AnimatedStat key={index} value={stat.value} label={stat.label} suffix={stat.suffix} />
          ))}
        </div>
      </div>
    </section>
  );
}
