import Link from "next/link";
import { Icons } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { Github, Linkedin, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full border-t bg-secondary/50">
      <div className="container grid max-w-screen-2xl grid-cols-1 gap-8 px-4 py-14 sm:grid-cols-2 md:grid-cols-5 md:px-6">
        <div className="flex flex-col items-start gap-4 md:col-span-2">
          <Link href="/" className="flex items-center space-x-2">
            <Icons.logo className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold font-headline">OpenMinds</span>
          </Link>
          <p className="max-w-xs text-muted-foreground">
            Connecting brilliant minds to shape the future of AI.
          </p>
          <div className="flex gap-1">
            <Button variant="ghost" size="icon" asChild>
              <Link href="#" aria-label="Twitter"><Twitter className="h-5 w-5" /></Link>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <Link href="#" aria-label="GitHub"><Github className="h-5 w-5" /></Link>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <Link href="#" aria-label="LinkedIn"><Linkedin className="h-5 w-5" /></Link>
            </Button>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-8 text-sm sm:grid-cols-3 md:col-span-3">
          <div className="flex flex-col gap-3">
            <h4 className="font-semibold font-headline">Platform</h4>
            <Link href="/dashboard" className="text-muted-foreground hover:text-foreground">Dashboard</Link>
            <Link href="/issues" className="text-muted-foreground hover:text-foreground">Issues</Link>
            <Link href="/leaderboard" className="text-muted-foreground hover:text-foreground">Leaderboard</Link>
          </div>
          <div className="flex flex-col gap-3">
            <h4 className="font-semibold font-headline">Company</h4>
            <Link href="#" className="text-muted-foreground hover:text-foreground">About Us</Link>
            <Link href="#" className="text-muted-foreground hover:text-foreground">Our Mission</Link>
            <Link href="#" className="text-muted-foreground hover:text-foreground">Suggest Feature</Link>
          </div>
          <div className="flex flex-col gap-3">
            <h4 className="font-semibold font-headline">Legal</h4>
            <Link href="#" className="text-muted-foreground hover:text-foreground">Privacy Policy</Link>
            <Link href="#" className="text-muted-foreground hover:text-foreground">Terms of Service</Link>
          </div>
        </div>
      </div>
      <div className="border-t">
        <div className="container flex max-w-screen-2xl items-center justify-between py-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} OpenMinds, Inc. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
