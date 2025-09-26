'use client';

import type { PersonalizedCareerPathwayOutput } from '@/ai/flows/personalized-career-pathway';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BookOpen, Briefcase, CheckCircle, GraduationCap, Map, Star } from 'lucide-react';

interface CareerDashboardProps {
    data: PersonalizedCareerPathwayOutput;
    onReset: () => void;
}

const TimelineItem = ({ icon, title, isLast }: { icon: React.ReactNode, title: string; isLast: boolean }) => (
    <div className="flex items-start">
        <div className="flex flex-col items-center mr-4">
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 text-primary">
                {icon}
            </div>
            {!isLast && <div className="w-px h-16 bg-border" />}
        </div>
        <div className="pt-1.5">
            <p className="font-medium text-foreground">{title}</p>
        </div>
    </div>
);

export default function CareerDashboard({ data, onReset }: CareerDashboardProps) {
    const milestoneIcons = [
        <GraduationCap key={1} className="w-5 h-5" />,
        <Briefcase key={2} className="w-5 h-5" />,
        <Star key={3} className="w-5 h-5" />,
        <CheckCircle key={4} className="w-5 h-5" />
    ];

    return (
        <div className="w-full max-w-5xl mx-auto animate-fade-in">
            <div className="text-center mb-12">
                <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Your Personalized Career Pathways</h1>
                <p className="mt-2 text-lg text-muted-foreground">Based on your profile, here are some career pathways we recommend.</p>
            </div>
            <div className="space-y-8">
                {data.careerPathways.map((pathway, index) => (
                    <Card key={index} className="overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300">
                        <CardHeader className="bg-secondary/50">
                            <div className="flex justify-between items-start">
                                <div>
                                    <CardTitle className="text-2xl font-bold text-primary">{pathway.careerName}</CardTitle>
                                    <CardDescription className="mt-1">
                                        <Badge variant="outline">NSQF Level: {pathway.nsqfLevel}</Badge>
                                    </CardDescription>
                                </div>
                                {index === 0 && <Badge variant="default" className="bg-accent text-accent-foreground">Top Match</Badge>}
                            </div>
                        </CardHeader>
                        <CardContent className="p-6 grid md:grid-cols-2 gap-8">
                            <div>
                                <h3 className="font-semibold text-lg mb-4 flex items-center">
                                    <Map className="w-5 h-5 mr-2 text-primary" />
                                    Job Milestones
                                </h3>
                                <div className="space-y-2">
                                    {pathway.jobMilestones.map((milestone, mIndex) => (
                                        <TimelineItem
                                            key={mIndex}
                                            icon={milestoneIcons[mIndex % milestoneIcons.length]}
                                            title={milestone}
                                            isLast={mIndex === pathway.jobMilestones.length - 1}
                                        />
                                    ))}
                                </div>
                            </div>
                            <div>
                                <h3 className="font-semibold text-lg mb-4 flex items-center">
                                    <BookOpen className="w-5 h-5 mr-2 text-primary" />
                                    Training Recommendations
                                </h3>
                                <Accordion type="single" collapsible className="w-full">
                                    {pathway.trainingRecommendations.map((rec, rIndex) => (
                                        <AccordionItem key={rIndex} value={`item-${rIndex}`}>
                                            <AccordionTrigger>Course {rIndex + 1}</AccordionTrigger>
                                            <AccordionContent>{rec}</AccordionContent>
                                        </AccordionItem>
                                    ))}
                                </Accordion>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
            <div className="mt-12 text-center">
                <Button variant="outline" onClick={onReset}>Start a New Assessment</Button>
            </div>
        </div>
    );
}
