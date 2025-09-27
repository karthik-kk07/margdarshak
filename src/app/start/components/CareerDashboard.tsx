'use client';

import type { PersonalizedCareerPathwayOutput } from '@/ai/flows/personalized-career-pathway';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BookOpen, Briefcase, CheckCircle, GraduationCap, Map, Star, IndianRupee, Building, ExternalLink } from 'lucide-react';
import Link from 'next/link';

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
        <div className="w-full max-w-6xl mx-auto animate-fade-in">
            <div className="text-center mb-12">
                <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Your Personalized Career Pathways</h1>
                <p className="mt-2 text-lg text-muted-foreground">Based on your profile, here are some career pathways we recommend.</p>
            </div>
            <div className="space-y-8">
                {data.careerPathways.map((pathway, index) => (
                    <Card key={index} className="overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300">
                        <CardHeader className="bg-secondary/50 p-6">
                            <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
                                <div className="flex-1">
                                    <CardTitle className="text-2xl font-bold text-primary">{pathway.careerName}</CardTitle>
                                    <div className="flex items-center gap-4 mt-2">
                                        <Badge variant="outline">NSQF Level: {pathway.nsqfLevel}</Badge>
                                        <div className="flex items-center text-sm text-muted-foreground">
                                            <IndianRupee className="w-4 h-4 mr-1 text-green-600"/>
                                            <span className="font-semibold">{pathway.expectedSalary}</span>
                                        </div>
                                    </div>
                                </div>
                                {index === 0 && <Badge variant="default" className="bg-accent text-accent-foreground self-start md:self-center">Top Match</Badge>}
                            </div>
                        </CardHeader>
                        <CardContent className="p-6">
                            <div className="grid md:grid-cols-2 gap-8">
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
                                    <div className="space-y-2">
                                        {pathway.trainingRecommendations.map((rec, rIndex) => (
                                            <Link href={rec.courseUrl} target="_blank" rel="noopener noreferrer" key={rIndex} className="block group">
                                              <Card className="bg-background/50 group-hover:bg-accent/10 transition-colors">
                                                <CardContent className="p-4 flex items-center justify-between">
                                                  <p className="font-medium text-foreground group-hover:text-primary">{rec.courseName}</p>
                                                  <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors"/>
                                                </CardContent>
                                              </Card>
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            </div>
                             <div className="mt-8">
                                <h3 className="font-semibold text-lg mb-4 flex items-center">
                                    <Building className="w-5 h-5 mr-2 text-primary" />
                                    Potential Recruiters
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {pathway.recruitingCompanies.map((company, cIndex) => (
                                        <Badge key={cIndex} variant="secondary">{company}</Badge>
                                    ))}
                                </div>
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
