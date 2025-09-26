'use client';

import { useState } from 'react';
import { useForm, FormProvider, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { assessmentFormSchema, type AssessmentFormValues } from '../schema';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Progress } from '@/components/ui/progress';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const TOTAL_STEPS = 5;

const skillOptions = [
  { id: 'communication', label: 'Communication' },
  { id: 'teamwork', label: 'Teamwork' },
  { id: 'problem-solving', label: 'Problem Solving' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'data-analysis', label: 'Data Analysis' },
  { id: 'customer-service', label: 'Customer Service' },
  { id: 'marketing', label: 'Marketing' },
  { id: 'sales', label: 'Sales' },
  { id: 'software-development', label: 'Software Development' },
  { id: 'project-management', label: 'Project Management' },
];

export default function AssessmentForm({ onSubmit }: { onSubmit: (data: AssessmentFormValues) => void }) {
  const [currentStep, setCurrentStep] = useState(1);
  const form = useForm<AssessmentFormValues>({
    resolver: zodResolver(assessmentFormSchema),
    defaultValues: {
      education: '',
      aspirations: '',
      socioeconomic: '',
      skills: [],
      aptitude1: '',
      aptitude2: '',
      interest1: '',
      interest2: '',
      digital1: '',
      digital2: '',
    },
  });

  const { trigger, handleSubmit } = form;

  const nextStep = async () => {
    let isValid = false;
    if (currentStep === 1) isValid = await trigger(['education', 'aspirations', 'socioeconomic']);
    if (currentStep === 2) isValid = await trigger(['skills']);
    if (currentStep === 3) isValid = await trigger(['aptitude1', 'aptitude2']);
    if (currentStep === 4) isValid = await trigger(['interest1', 'interest2']);
    if (currentStep === 5) isValid = await trigger(['digital1', 'digital2']);
    
    if (isValid) {
      if (currentStep < TOTAL_STEPS) {
        setCurrentStep(currentStep + 1);
      }
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <Card className="w-full max-w-3xl mx-auto">
      <CardHeader>
        <CardTitle>Find Your Future Career</CardTitle>
        <CardDescription>Complete the following steps to get your personalized career recommendations.</CardDescription>
        <div className="pt-4 space-y-2">
            <Progress value={(currentStep / TOTAL_STEPS) * 100} />
            <p className="text-sm text-muted-foreground text-center">Step {currentStep} of {TOTAL_STEPS}</p>
        </div>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <CardContent className="space-y-8">
            {currentStep === 1 && (
              <div className="space-y-4 animate-fade-in">
                <FormField control={form.control} name="education" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Educational Background</FormLabel>
                    <FormControl><Input placeholder="e.g., High School Diploma, B.Sc. in Computer Science" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="aspirations" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Career Aspirations</FormLabel>
                    <FormControl><Textarea placeholder="Describe your dream job or what you'd like to achieve in your career." {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="socioeconomic" render={({ field }) => (
                    <FormItem>
                        <FormLabel>Socioeconomic Context</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl><SelectTrigger><SelectValue placeholder="Select your area type" /></SelectTrigger></FormControl>
                        <SelectContent>
                            <SelectItem value="Urban">Urban</SelectItem>
                            <SelectItem value="Rural">Rural</SelectItem>
                            <SelectItem value="Semi-Urban">Semi-Urban</SelectItem>
                        </SelectContent>
                        </Select>
                        <FormMessage />
                    </FormItem>
                )} />
              </div>
            )}
            {currentStep === 2 && (
              <FormField control={form.control} name="skills" render={() => (
                <FormItem className="animate-fade-in">
                    <FormLabel>Your Skills</FormLabel>
                    <div className="space-y-2">
                        <p className="text-sm text-muted-foreground">Select all skills that apply to you.</p>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {skillOptions.map((item) => (
                            <FormField key={item.id} control={form.control} name="skills" render={({ field }) => (
                                <FormItem key={item.id} className="flex flex-row items-start space-x-3 space-y-0">
                                <FormControl>
                                    <Checkbox checked={field.value?.includes(item.id)} onCheckedChange={(checked) => {
                                        return checked
                                        ? field.onChange([...(field.value || []), item.id])
                                        : field.onChange(field.value?.filter((value) => value !== item.id));
                                    }}/>
                                </FormControl>
                                <FormLabel className="font-normal">{item.label}</FormLabel>
                                </FormItem>
                            )}/>
                        ))}
                        </div>
                    </div>
                    <FormMessage />
                </FormItem>
              )} />
            )}
             {currentStep === 3 && (
                <div className="space-y-6 animate-fade-in">
                    <h3 className="text-lg font-medium">Aptitude Assessment</h3>
                    <FormField control={form.control} name="aptitude1" render={({ field }) => (
                        <FormItem className="space-y-3">
                            <FormLabel>Do you enjoy creative problem-solving?</FormLabel>
                            <FormControl>
                                <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex flex-col space-y-1">
                                    <FormItem className="flex items-center space-x-3 space-y-0"><FormControl><RadioGroupItem value="Yes" /></FormControl><FormLabel className="font-normal">Yes</FormLabel></FormItem>
                                    <FormItem className="flex items-center space-x-3 space-y-0"><FormControl><RadioGroupItem value="No" /></FormControl><FormLabel className="font-normal">No</FormLabel></FormItem>
                                </RadioGroup>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )} />
                    <FormField control={form.control} name="aptitude2" render={({ field }) => (
                        <FormItem className="space-y-3">
                            <FormLabel>Which do you prefer?</FormLabel>
                            <FormControl>
                                <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex flex-col space-y-1">
                                    <FormItem className="flex items-center space-x-3 space-y-0"><FormControl><RadioGroupItem value="Working with data and facts" /></FormControl><FormLabel className="font-normal">Working with data and facts</FormLabel></FormItem>
                                    <FormItem className="flex items-center space-x-3 space-y-0"><FormControl><RadioGroupItem value="Working with people and ideas" /></FormControl><FormLabel className="font-normal">Working with people and ideas</FormLabel></FormItem>
                                </RadioGroup>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )} />
                </div>
            )}
            {currentStep === 4 && (
                <div className="space-y-6 animate-fade-in">
                    <h3 className="text-lg font-medium">Interest Assessment</h3>
                    <FormField control={form.control} name="interest1" render={({ field }) => (
                        <FormItem className="space-y-3">
                            <FormLabel>I prefer to work:</FormLabel>
                             <FormControl>
                                <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex flex-col space-y-1">
                                    <FormItem className="flex items-center space-x-3 space-y-0"><FormControl><RadioGroupItem value="Alone" /></FormControl><FormLabel className="font-normal">Alone</FormLabel></FormItem>
                                    <FormItem className="flex items-center space-x-3 space-y-0"><FormControl><RadioGroupItem value="In a team" /></FormControl><FormLabel className="font-normal">In a team</FormLabel></FormItem>
                                </RadioGroup>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )} />
                     <FormField control={form.control} name="interest2" render={({ field }) => (
                        <FormItem className="space-y-3">
                            <FormLabel>I feel most energized by:</FormLabel>
                            <FormControl>
                                <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex flex-col space-y-1">
                                    <FormItem className="flex items-center space-x-3 space-y-0"><FormControl><RadioGroupItem value="Building tangible things" /></FormControl><FormLabel className="font-normal">Building tangible things</FormLabel></FormItem>
                                    <FormItem className="flex items-center space-x-3 space-y-0"><FormControl><RadioGroupItem value="Developing strategies and plans" /></FormControl><FormLabel className="font-normal">Developing strategies and plans</FormLabel></FormItem>
                                </RadioGroup>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )} />
                </div>
            )}
            {currentStep === 5 && (
                <div className="space-y-6 animate-fade-in">
                    <h3 className="text-lg font-medium">Digital Skills Assessment</h3>
                     <FormField control={form.control} name="digital1" render={({ field }) => (
                        <FormItem className="space-y-3">
                            <FormLabel>How comfortable are you with spreadsheet software (e.g., Excel, Google Sheets)?</FormLabel>
                            <FormControl>
                                <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex flex-col space-y-1">
                                    <FormItem className="flex items-center space-x-3 space-y-0"><FormControl><RadioGroupItem value="Beginner" /></FormControl><FormLabel className="font-normal">Beginner</FormLabel></FormItem>
                                    <FormItem className="flex items-center space-x-3 space-y-0"><FormControl><RadioGroupItem value="Intermediate" /></FormControl><FormLabel className="font-normal">Intermediate</FormLabel></FormItem>
                                    <FormItem className="flex items-center space-x-3 space-y-0"><FormControl><RadioGroupItem value="Advanced" /></FormControl><FormLabel className="font-normal">Advanced</FormLabel></FormItem>
                                </RadioGroup>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )} />
                    <FormField control={form.control} name="digital2" render={({ field }) => (
                        <FormItem className="space-y-3">
                            <FormLabel>Have you ever written code (e.g., Python, JavaScript, HTML)?</FormLabel>
                             <FormControl>
                                <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex flex-col space-y-1">
                                    <FormItem className="flex items-center space-x-3 space-y-0"><FormControl><RadioGroupItem value="Never" /></FormControl><FormLabel className="font-normal">Never</FormLabel></FormItem>
                                    <FormItem className="flex items-center space-x-3 space-y-0"><FormControl><RadioGroupItem value="A little for fun or a school project" /></FormControl><FormLabel className="font-normal">A little for fun or a school project</FormLabel></FormItem>
                                    <FormItem className="flex items-center space-x-3 space-y-0"><FormControl><RadioGroupItem value="Yes, I have professional or extensive experience" /></FormControl><FormLabel className="font-normal">Yes, I have professional or extensive experience</FormLabel></FormItem>
                                </RadioGroup>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )} />
                </div>
            )}
          </CardContent>
          <CardFooter className="flex justify-between">
            <Button type="button" variant="outline" onClick={prevStep} disabled={currentStep === 1}>
                <ArrowLeft className="mr-2 h-4 w-4" /> Previous
            </Button>
            {currentStep < TOTAL_STEPS ? (
              <Button type="button" onClick={nextStep}>
                Next <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            ) : (
              <Button type="submit" className="bg-accent hover:bg-accent/90">
                Generate My Pathway
              </Button>
            )}
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
