
'use client';

import { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Crown, Globe, MapPin } from 'lucide-react';

type Contributor = {
  id: string;
  rank: number;
  name: string;
  avatarId: string;
  points: number;
  topics: string[];
  expertise: string;
  issuesReported: number;
  issuesFixed: number;
  country: string;
};

const demoData: Contributor[] = [
  {
    id: '1',
    rank: 1,
    name: 'Elena Petrova',
    avatarId: 'leader-1',
    points: 15200,
    topics: ['Bias Detection', 'NLP'],
    expertise: 'Cognitive Science',
    issuesReported: 45,
    issuesFixed: 32,
    country: 'USA',
  },
  {
    id: '2',
    name: 'Marcus Chen',
    avatarId: 'leader-2',
    rank: 2,
    points: 14800,
    topics: ['Model Explainability'],
    expertise: 'AI Ethics',
    issuesReported: 30,
    issuesFixed: 40,
    country: 'Canada',
  },
  {
    id: '3',
    name: 'Aisha Khan',
    avatarId: 'leader-3',
    rank: 3,
    points: 13500,
    topics: ['Data Privacy', 'GANs'],
    expertise: 'Law',
    issuesReported: 55,
    issuesFixed: 20,
    country: 'UK',
  },
  {
    id: '4',
    name: 'Kenji Tanaka',
    avatarId: 'leader-4',
    rank: 4,
    points: 12100,
    topics: ['Abstract Algebra'],
    expertise: 'Mathematics',
    issuesReported: 15,
    issuesFixed: 18,
    country: 'Japan',
  },
  {
    id: '5',
    name: 'Sofia Rossi',
    avatarId: 'leader-5',
    rank: 5,
    points: 11500,
    topics: ['UI/UX for AI', 'HCI'],
    expertise: 'Design',
    issuesReported: 25,
    issuesFixed: 28,
    country: 'Italy',
  },
];

const LeaderboardTable = ({ data }: { data: Contributor[] }) => {
  return (
    <Card className="shadow-lg">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[80px]">Rank</TableHead>
            <TableHead>Contributor</TableHead>
            <TableHead>Points</TableHead>
            <TableHead>Expertise</TableHead>
            <TableHead>Topics</TableHead>
            <TableHead className="text-center">Issues Reported</TableHead>
            <TableHead className="text-center">Issues Fixed</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((contributor) => {
            const avatarImage = PlaceHolderImages.find(p => p.id === contributor.avatarId);
            return (
              <TableRow key={contributor.id}>
                <TableCell className="font-bold text-lg text-primary">
                  <div className="flex items-center gap-2">
                    {contributor.rank <= 3 && <Crown className={`w-5 h-5 ${
                        contributor.rank === 1 ? 'text-yellow-500' :
                        contributor.rank === 2 ? 'text-gray-400' :
                        'text-yellow-700'
                    }`} />}
                    {contributor.rank}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-4">
                    <Avatar>
                      {avatarImage && <AvatarImage src={avatarImage.imageUrl} data-ai-hint={avatarImage.imageHint} />}
                      <AvatarFallback>{contributor.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold">{contributor.name}</p>
                      <p className="text-sm text-muted-foreground">{contributor.country}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="font-semibold">{contributor.points.toLocaleString()}</TableCell>
                <TableCell>{contributor.expertise}</TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-2">
                    {contributor.topics.map((topic) => (
                      <Badge key={topic} variant="secondary">
                        {topic}
                      </Badge>
                    ))}
                  </div>
                </TableCell>
                <TableCell className="text-center">{contributor.issuesReported}</TableCell>
                <TableCell className="text-center">{contributor.issuesFixed}</TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </Card>
  );
};

export default function LeaderboardPage() {
  const [scope, setScope] = useState('global'); // 'global' or 'country'
  
  // This is just a simulation. In a real app, you'd fetch data based on filters.
  const filteredData = scope === 'country' 
    ? [...demoData].sort((a,b) => b.points - a.points).slice(0, 3) 
    : [...demoData].sort((a, b) => b.points - a.points);

  return (
    <div className="container mx-auto px-4 py-12 md:px-6">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold font-headline tracking-tight">
          Community Leaderboard
        </h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
          Celebrating our top contributors making AI better for everyone.
        </p>
      </div>

      <Tabs defaultValue="all-time">
        <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
            <TabsList>
                <TabsTrigger value="weekly">Weekly</TabsTrigger>
                <TabsTrigger value="monthly">Monthly</TabsTrigger>
                <TabsTrigger value="all-time">All Time</TabsTrigger>
            </TabsList>
            <Tabs value={scope} onValueChange={setScope} className="w-full sm:w-auto">
                <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="global"><Globe className="w-4 h-4 mr-2"/>Global</TabsTrigger>
                    <TabsTrigger value="country"><MapPin className="w-4 h-4 mr-2"/>Country</TabsTrigger>
                </TabsList>
            </Tabs>
        </div>
        
        <TabsContent value="weekly">
            <LeaderboardTable data={filteredData.map(d => ({...d, points: Math.floor(d.points/52) })).sort((a,b) => b.points - a.points)} />
        </TabsContent>
        <TabsContent value="monthly">
            <LeaderboardTable data={filteredData.map(d => ({...d, points: Math.floor(d.points/12) })).sort((a,b) => b.points - a.points)} />
        </TabsContent>
        <TabsContent value="all-time">
            <LeaderboardTable data={filteredData} />
        </TabsContent>
      </Tabs>
    </div>
  );
}

// Minimal Card component for styling container
const Card = ({ className, children }: { className?: string, children: React.ReactNode }) => (
    <div className={`bg-card text-card-foreground rounded-xl border ${className}`}>
        {children}
    </div>
)
