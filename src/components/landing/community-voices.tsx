import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const testimonials = [
  {
    name: "Dr. Alena Petrov",
    role: "Cognitive Scientist",
    quote: "OpenMinds provided a platform where my research in human-computer interaction could be directly applied. It's rewarding to see academic knowledge translate into real-world AI improvements.",
    imageId: "testimonial-1"
  },
  {
    name: "Marcus Thorne",
    role: "Ethics Advisor",
    quote: "The AI sandbox is a game-changer. It allowed me to rigorously test models for bias in a structured way, providing actionable feedback to developers.",
    imageId: "testimonial-2"
  },
  {
    name: "Jian Li",
    role: "Mathematician",
    quote: "I never thought my skills in abstract algebra could help an AI project. OpenMinds connected me with a team that needed exactly that. A truly unique and fulfilling experience.",
    imageId: "testimonial-3"
  },
];

export function CommunityVoices() {
  return (
    <section id="community-voices" className="py-16 sm:py-24 bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold font-headline sm:text-4xl">Community Voices</h2>
          <p className="mt-4 text-muted-foreground md:text-lg">
            Hear from contributors and organizations who are part of our growing ecosystem.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial) => {
            const image = PlaceHolderImages.find(p => p.id === testimonial.imageId);
            return (
              <Card key={testimonial.name} className="bg-background flex flex-col">
                <CardContent className="pt-6 flex flex-col flex-grow">
                  <p className="italic text-muted-foreground flex-grow">"{testimonial.quote}"</p>
                  <div className="mt-6 flex items-center gap-4 border-t pt-6">
                    <Avatar>
                      {image && <AvatarImage src={image.imageUrl} alt={testimonial.name} data-ai-hint={image.imageHint} />}
                      <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
