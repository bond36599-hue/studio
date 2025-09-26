import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Users, Puzzle, BarChart3, CheckCircle, Scale, BrainCircuit } from "lucide-react";

const howItWorksSteps = [
    {
        icon: <Users className="h-8 w-8 text-primary" />,
        title: "Join as a Contributor or Org",
        description: "Sign up to offer your expertise or post challenges your AI project is facing.",
    },
    {
        icon: <Puzzle className="h-8 w-8 text-primary" />,
        title: "Find or Post an Issue",
        description: "Contributors browse the issue board. Orgs post tasks from model testing to dataset annotation.",
    },

    {
        icon: <BarChart3 className="h-8 w-8 text-primary" />,
        title: "Contribute & Earn Points",
        description: "Submit your work, get it reviewed by the organization, and earn leaderboard points for valid contributions.",
    }
]

const whyChooseUsPoints = [
    {
        icon: <BrainCircuit className="h-8 w-8 text-accent" />,
        title: "Diverse Expertise",
        description: "Bridge the gap between technical AI development and crucial non-technical insights.",
    },
    {
        icon: <CheckCircle className="h-8 w-8 text-accent" />,
        title: "Real-World Impact",
        description: "Your contributions directly help open-source AI organizations solve complex problems.",
    },
    {
        icon: <Scale className="h-8 w-8 text-accent" />,
        title: "Structured Contribution",
        description: "From sandbox testing to data annotation, we provide the tools you need to make a difference.",
    }
]

export function FeatureSections() {
    return (
        <>
            <section id="how-it-works" className="py-16 sm:py-24 bg-secondary">
                <div className="container px-4 md:px-6">
                    <div className="text-center max-w-3xl mx-auto">
                        <h2 className="text-3xl font-bold font-headline sm:text-4xl">How It Works</h2>
                        <p className="mt-4 text-muted-foreground md:text-lg">
                            A simple, streamlined process to connect, contribute, and create impact.
                        </p>
                    </div>
                    <div className="mt-12 grid gap-8 md:grid-cols-3">
                        {howItWorksSteps.map((step, index) => (
                            <Card key={index} className="text-center bg-background shadow-md hover:shadow-lg transition-shadow">
                                <CardHeader className="p-8">
                                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
                                        {step.icon}
                                    </div>
                                    <CardTitle className="font-headline">{step.title}</CardTitle>
                                    <CardDescription className="pt-2">{step.description}</CardDescription>
                                </CardHeader>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>
            <section id="why-choose-us" className="py-16 sm:py-24 bg-background">
                 <div className="container px-4 md:px-6">
                    <div className="text-center max-w-3xl mx-auto">
                        <h2 className="text-3xl font-bold font-headline sm:text-4xl">Why Choose OpenMinds?</h2>
                        <p className="mt-4 text-muted-foreground md:text-lg">
                            We empower a new class of contributors to shape a more responsible and intelligent AI.
                        </p>
                    </div>
                    <div className="mt-12 grid gap-8 md:grid-cols-3">
                         {whyChooseUsPoints.map((point, index) => (
                            <Card key={index} className="text-center border-accent/20 bg-accent/5 hover:border-accent/50 transition-colors shadow-md hover:shadow-lg">
                                <CardHeader className="p-8">
                                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent/10 mb-4">
                                        {point.icon}
                                    </div>
                                    <CardTitle className="font-headline">{point.title}</CardTitle>
                                    <CardDescription className="pt-2 text-foreground/80">{point.description}</CardDescription>
                                </CardHeader>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>
        </>
    )
}
