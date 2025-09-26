import Link from "next/link";
import { Button } from "@/components/ui/button";

export function CallToAction() {
  return (
    <section id="cta" className="py-16 sm:py-24 bg-background">
      <div className="container px-4 md:px-6">
        <div className="bg-primary text-primary-foreground rounded-3xl p-8 md:p-12 text-center shadow-xl">
          <h2 className="text-3xl font-bold font-headline sm:text-4xl">
            Ready to Make an Impact?
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-primary-foreground/80">
            Join a community of innovators, thinkers, and experts dedicated to building better AI. Your unique perspective is needed.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button size="lg" variant="secondary" asChild className="rounded-full bg-primary-foreground text-primary hover:bg-primary-foreground/90">
              <Link href="#">Start Contributing</Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="rounded-full border-primary-foreground/50 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
              <Link href="#">Register Your Organization</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
