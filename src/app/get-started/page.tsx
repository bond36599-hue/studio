import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Building } from 'lucide-react';

export default function GetStartedPage() {
  return (
    <div className="bg-secondary flex min-h-[calc(100vh-theme(spacing.14))] items-center justify-center py-12">
      <div className="container mx-auto max-w-4xl px-4 md:px-6">
        <div className="text-center">
          <h1 className="text-4xl font-bold font-headline sm:text-5xl">
            How would you like to explore OpenMinds?
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Choose a role to see how our platform connects expertise with open-source AI projects.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <Card className="flex flex-col text-center shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader className="items-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
                    <Users className="h-8 w-8 text-primary" />
                </div>
              <CardTitle className="font-headline text-2xl">As a Contributor</CardTitle>
              <CardDescription>
                See how you can lend your expertise, solve challenges, and earn recognition.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-grow flex-col justify-end">
                <Button asChild size="lg">
                  <Link href="/get-started/contributor">Explore Contributor Dashboard</Link>
                </Button>
            </CardContent>
          </Card>

          <Card className="flex flex-col text-center shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader className="items-center">
                 <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
                    <Building className="h-8 w-8 text-primary" />
                </div>
              <CardTitle className="font-headline text-2xl">As an Organization</CardTitle>
              <CardDescription>
                Discover how to post projects, find diverse talent, and accelerate your AI development.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-grow flex-col justify-end">
                <Button asChild size="lg">
                  <Link href="/get-started/organization">Explore Organization Dashboard</Link>
                </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
