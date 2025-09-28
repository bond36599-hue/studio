
'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import {
  Activity,
  Award,
  BookMarked,
  CheckCircle,
  CircleHelp,
  Clock,
  Github,
  Linkedin,
  Settings,
  Star,
  Users,
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter
} from '@/components/ui/dialog';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

const user = {
  name: 'Dr. Sarah Chen',
  avatarId: 'leader-1',
  expertise: 'AI Ethics & Cognitive Science',
  rank: 12,
  points: 8450,
  contributions: 42,
};

const recentActivity = [
  {
    title: 'AI Bias Assessment',
    org: 'OpenAI Commons',
    status: 'Completed',
    points: 250,
    icon: <CheckCircle className="w-5 h-5 text-green-500" />,
  },
  {
    title: 'Natural Language Processing Model Validation',
    org: 'LinguaTech',
    status: 'Completed',
    points: 400,
    icon: <CheckCircle className="w-5 h-5 text-green-500" />,
  },
  {
    title: 'Dataset Annotation - Medical',
    org: 'HealthAI',
    status: 'Completed',
    points: 180,
    icon: <CheckCircle className="w-5 h-5 text-green-500" />,
  },
];

const issues = [
    { title: "Review Language Model for Toxic Speech Patterns", org: "Civic AI", points: 350, tags: ["NLP", "Ethics", "Urgent"] },
    { title: "Annotate Legal Documents for Summarization AI", org: "LexiCore", points: 500, tags: ["Law", "Annotation", "Beginner-Friendly"] },
    { title: "Test UI/UX for a New AI-Powered Design Tool", org: "Creativ.ai", points: 200, tags: ["Design", "UX", "Testing"] },
    { title: "Validate Mathematical Proofs in a Theorem Solver", org: "ProofWorks", points: 600, tags: ["Mathematics", "Expert"] },
];

const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export default function ContributorDemoPage() {
  const [contributionData, setContributionData] = useState<{ date: string; count: number; }[]>([]);
  const [monthLabels, setMonthLabels] = useState<{ month: string; index: number; }[]>([]);
  const [showTourDialog, setShowTourDialog] = useState(false);

  useEffect(() => {
    // Only show the dialog if it hasn't been seen before in this session
    if (!sessionStorage.getItem('hasSeenTourPrompt')) {
        setShowTourDialog(true);
        sessionStorage.setItem('hasSeenTourPrompt', 'true');
    }
    
    const today = new Date();
    const data = Array.from({ length: 365 }, (_, i) => {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        const contributions = Math.random() > 0.3 ? Math.floor(Math.random() * 10) + 1 : 0;
        return { date: date.toISOString().split('T')[0], count: contributions };
    }).reverse();
    setContributionData(data);

    const getMonthLabels = (startDate: Date) => {
        const labels: { month: string; index: number; }[] = [];
        const monthTracker: {[key: string]: boolean} = {};
        let weekIndex = 0;

        for (let i = 0; i < 53; i++) {
          const date = new Date(startDate);
          date.setDate(date.getDate() + (i * 7));
          const month = date.getMonth();
          const year = date.getFullYear();
          const monthKey = `${year}-${month}`;

          if (!monthTracker[monthKey]) {
            labels.push({ month: monthNames[month], index: weekIndex });
            monthTracker[monthKey] = true;
          }
          weekIndex++;
        }
        return labels;
    }

    const dayOfYear = (date: Date) => (Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) - Date.UTC(date.getFullYear(), 0, 0)) / 24 / 60 / 60 / 1000;
    const dayIndex = dayOfYear(new Date());
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - 364 - (startDate.getDay()));
    
    setMonthLabels(getMonthLabels(startDate));

  }, []);

  const avatarImage = PlaceHolderImages.find((p) => p.id === user.avatarId);

  return (
    <>
    <div className="bg-secondary/50 min-h-[calc(100vh-theme(spacing.14))]">
      <div className="container mx-auto px-4 py-8 md:px-6 md:py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold font-headline">Welcome back, {user.name}</h1>
          <p className="text-muted-foreground">Here&apos;s your mission control for making an impact.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Contribution Graph */}
            <Card>
                <CardHeader>
                    <CardTitle>Contribution Activity</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="relative">
                         <div className="flex gap-x-2.5 text-xs text-muted-foreground mb-2">
                           {monthLabels.map(({ month, index }) => (
                                <div key={`${month}-${index}`} style={{ minWidth: `${(4*14)}px`}}>
                                    {month}
                                 </div>
                           ))}
                        </div>
                        <div className="grid grid-flow-col grid-rows-7 gap-1">
                             <TooltipProvider>
                                {contributionData.map(({ date, count }) => (
                                    <Tooltip key={date}>
                                    <TooltipTrigger asChild>
                                        <div
                                        className="w-3.5 h-3.5 rounded-sm"
                                        style={{ backgroundColor: `hsla(var(--primary), ${count > 0 ? 0.2 + (count / 12) * 0.8 : 0.05})` }}
                                        />
                                    </TooltipTrigger>
                                    <TooltipContent>
                                        <p>{count} contributions on {new Date(date).toLocaleDateString()}</p>
                                    </TooltipContent>
                                    </Tooltip>
                                ))}
                            </TooltipProvider>
                        </div>
                    </div>
                </CardContent>
            </Card>
            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivity.map((activity, index) => (
                    <div key={index} className="flex items-center p-4 rounded-lg bg-secondary/50">
                      <div className="mr-4">{activity.icon}</div>
                      <div className="flex-grow">
                        <p className="font-semibold">{activity.title}</p>
                        <p className="text-sm text-muted-foreground">{activity.org}</p>
                      </div>
                      <div className="text-right">
                         <Badge
                          variant={
                            activity.status === 'Completed' ? 'default' :
                            activity.status === 'In Progress' ? 'secondary' : 'outline'
                          }
                          className={
                             activity.status === 'Completed' ? 'bg-green-500/10 text-green-700 border-transparent' :
                             activity.status === 'In Progress' ? 'bg-blue-500/10 text-blue-700 border-transparent' : 'bg-yellow-500/10 text-yellow-700 border-transparent'
                          }
                        >
                          {activity.status}
                        </Badge>
                        <p className="text-sm font-semibold mt-1">{activity.points} pts</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

             {/* Issue Board */}
            <Card>
                <CardHeader>
                    <CardTitle>Live Issue Board</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {issues.map((issue, index) => (
                        <div key={index} className="flex items-center p-4 rounded-lg border hover:bg-secondary/50 transition-colors">
                            <div className="flex-grow">
                                <p className="font-semibold">{issue.title}</p>
                                <p className="text-sm text-muted-foreground">{issue.org}</p>
                                 <div className="flex flex-wrap gap-2 mt-2">
                                    {issue.tags.map(tag => (
                                        <Badge key={tag} variant="secondary">{tag}</Badge>
                                    ))}
                                </div>
                            </div>
                            <div className="text-right ml-4">
                               <p className="text-lg font-bold text-primary">{issue.points} pts</p>
                               <Button size="sm" variant="outline" className="mt-1">View Issue</Button>
                            </div>
                        </div>
                        ))}
                    </div>
                </CardContent>
            </Card>

          </div>

          {/* Right Sidebar */}
          <div className="space-y-8">
            {/* Profile Card */}
            <Card>
              <CardContent className="pt-6 text-center">
                <Avatar className="w-24 h-24 mx-auto mb-4 border-4 border-primary/20">
                  {avatarImage && <AvatarImage src={avatarImage.imageUrl} />}
                  <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <h2 className="text-xl font-bold font-headline">{user.name}</h2>
                <p className="text-muted-foreground">{user.expertise}</p>
                <div className="mt-4 flex justify-center gap-4">
                   <Button variant="ghost" size="icon" disabled>
                        <Github className="w-5 h-5 text-muted-foreground" />
                   </Button>
                   <Button variant="ghost" size="icon" disabled>
                        <Linkedin className="w-5 h-5 text-muted-foreground" />
                   </Button>
                </div>
              </CardContent>
            </Card>

            {/* Stats Card */}
             <Card>
                <CardContent className="pt-6">
                    <div className="grid grid-cols-3 gap-4 text-center">
                        <div>
                            <p className="text-2xl font-bold text-primary">#{user.rank}</p>
                            <p className="text-xs text-muted-foreground">Rank</p>
                        </div>
                         <div>
                            <p className="text-2xl font-bold text-primary">{user.points.toLocaleString()}</p>
                            <p className="text-xs text-muted-foreground">Points</p>
                        </div>
                         <div>
                            <p className="text-2xl font-bold text-primary">{user.contributions}</p>
                            <p className="text-xs text-muted-foreground">Contributions</p>
                        </div>
                    </div>
                </CardContent>
             </Card>

            {/* My Skills */}
             <Card>
                <CardHeader>
                    <CardTitle>My Skills</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex flex-wrap gap-2">
                        {['AI Ethics', 'Cognitive Science', 'NLP', 'Data Privacy', 'HCI'].map(skill => (
                             <Badge key={skill} variant="secondary">{skill}</Badge>
                        ))}
                    </div>
                </CardContent>
             </Card>
          </div>
        </div>
      </div>
    </div>

    {/* Guided Tour Dialog */}
     <Dialog open={showTourDialog} onOpenChange={setShowTourDialog}>
        <DialogContent>
            <DialogHeader>
                <DialogTitle>Welcome to the Contributor Dashboard!</DialogTitle>
                <DialogDescription>
                    This is an interactive preview of the contributor experience. Would you like a quick tour of the key features?
                </DialogDescription>
            </DialogHeader>
            <DialogFooter>
                <Button variant="outline" onClick={() => setShowTourDialog(false)}>Skip for now</Button>
                <Button onClick={() => { /* Implement tour logic here */ setShowTourDialog(false); }}>Start Guided Tour</Button>
            </DialogFooter>
        </DialogContent>
    </Dialog>
    </>
  );
}
