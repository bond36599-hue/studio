import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function Hero() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-background');

  return (
    <section className="relative w-full h-[85vh] min-h-[600px] flex items-center justify-center text-center">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          data-ai-hint={heroImage.imageHint}
          priority
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/20"></div>
      
      <div className="container relative z-10 px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-extrabold tracking-tight font-headline sm:text-5xl md:text-6xl lg:text-7xl">
            Connecting Minds, Building a Better AI Future.
          </h1>
          <p className="mt-6 max-w-3xl mx-auto text-lg text-foreground/80 md:text-xl">
            OpenMinds is the bridge between non-technical experts and open-source AI. Contribute your unique skills in mathematics, ethics, law, and more to solve real-world problems and shape the future of artificial intelligence.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button size="lg" asChild>
              <Link href="#">Find Issues</Link>
            </Button>
            <Button size="lg" variant="secondary" asChild>
              <Link href="#">Join Contributor Waitlist</Link>
            </Button>
            <Button size="lg" variant="outline" className="bg-background/50" asChild>
              <Link href="#">Join Organization Waitlist</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
