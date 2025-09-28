import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Building } from 'lucide-react';

export default function DashboardPage() {
  return (
    <div className="bg-secondary flex min-h-[calc(100vh-theme(spacing.14))] items-center justify-center py-12">
      <div className="container mx-auto max-w-4xl px-4 md:px-6">
        <div className="text-center">
          <h1 className="text-4xl font-bold font-headline sm:text-5xl">
            Unlock Your Dashboard
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Join a global community of experts or bring your organization's challenges to the forefront of AI innovation.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <Card className="flex flex-col text-center shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader className="items-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
                    <Users className="h-8 w-8 text-primary" />
                </div>
              <CardTitle className="font-headline text-2xl">For Contributors</CardTitle>
              <CardDescription>
                Lend your expertise, solve challenges, and earn recognition in the AI community.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-grow flex-col justify-end">
              <div className="flex flex-col gap-4">
                <Button asChild size="lg">
                  <Link href="#">Sign In as Contributor</Link>
                </Button>
                <Button asChild variant="secondary" size="lg">
                  <Link href="#">Create Contributor Account</Link>
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="flex flex-col text-center shadow-lg hover:shadow-xl transition-shadow">
            <CardHeader className="items-center">
                 <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
                    <Building className="h-8 w-8 text-primary" />
                </div>
              <CardTitle className="font-headline text-2xl">For Organizations</CardTitle>
              <CardDescription>
                Post your projects, find diverse talent, and accelerate your open-source AI development.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-grow flex-col justify-end">
              <div className="flex flex-col gap-4">
                <Button asChild size="lg">
                  <Link href="#">Organization Sign In</Link>
                </Button>
                 <Button asChild variant="secondary" size="lg">
                  <Link href="#">Register Your Organization</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
