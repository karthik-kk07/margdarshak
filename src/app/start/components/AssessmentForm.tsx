'use client';

import { useState } from 'react';
import { useForm, FormProvider, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { assessmentFormSchema, type AssessmentFormValues } from '../schema';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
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

const educationLevels = {
    '8-10th': '8-10th',
    'Inter/diploma/ITI': 'Inter/diploma/ITI',
    'btech/degree': 'B.Tech/Degree',
};

export default function AssessmentForm({ onSubmit }: { onSubmit: (data: AssessmentFormValues) => void }) {
  const [currentStep, setCurrentStep] = useState(1);
  const form = useForm<AssessmentFormValues>({
    resolver: zodResolver(assessmentFormSchema),
    defaultValues: {
      education: '',
      aspirations: '',
      socioeconomic: '',
      skills: [],
    },
  });

  const { trigger, handleSubmit, watch } = form;
  const education = watch('education');

  const nextStep = async () => {
    let fieldsToValidate: (keyof AssessmentFormValues)[] = [];
    
    switch (currentStep) {
        case 1:
            fieldsToValidate = ['education', 'aspirations', 'socioeconomic'];
            break;
        case 2:
            fieldsToValidate = ['skills'];
            break;
        case 3:
            if (education === '8-10th') fieldsToValidate = ['aptitude1_basic', 'aptitude2_basic'];
            else if (education === 'Inter/diploma/ITI') fieldsToValidate = ['aptitude1_inter', 'aptitude2_inter'];
            else if (education === 'btech/degree') fieldsToValidate = ['aptitude1_adv', 'aptitude2_adv'];
            break;
        case 4:
            if (education === '8-10th') fieldsToValidate = ['interest1_basic', 'interest2_basic'];
            else if (education === 'Inter/diploma/ITI') fieldsToValidate = ['interest1_inter', 'interest2_inter'];
            else if (education === 'btech/degree') fieldsToValidate = ['interest1_adv', 'interest2_adv'];
            break;
        case 5:
            if (education === '8-10th') fieldsToValidate = ['digital1_basic', 'digital2_basic'];
            else if (education === 'Inter/diploma/ITI') fieldsToValidate = ['digital1_inter', 'digital2_inter'];
            else if (education === 'btech/degree') fieldsToValidate = ['digital1_adv', 'digital2_adv'];
            break;
    }

    const isValid = await trigger(fieldsToValidate);
    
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
  
  const renderAptitudeQuestions = () => {
    if (!education) return null;
    switch(education) {
        case '8-10th':
            return <>
                <FormField control={form.control} name="aptitude1_basic" render={({ field }) => (
                    <FormItem className="space-y-3"><FormLabel>When you see a new phone, what do you want to do first?</FormLabel><FormControl><RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex flex-col space-y-1"><FormItem className="flex items-center space-x-3 space-y-0"><FormControl><RadioGroupItem value="Play a game" /></FormControl><FormLabel className="font-normal">Play a game</FormLabel></FormItem><FormItem className="flex items-center space-x-3 space-y-0"><FormControl><RadioGroupItem value="Understand its features" /></FormControl><FormLabel className="font-normal">Understand its features</FormLabel></FormItem></RadioGroup></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="aptitude2_basic" render={({ field }) => (
                    <FormItem className="space-y-3"><FormLabel>Do you prefer tasks that have clear, step-by-step instructions?</FormLabel><FormControl><RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex flex-col space-y-1"><FormItem className="flex items-center space-x-3 space-y-0"><FormControl><RadioGroupItem value="Yes" /></FormControl><FormLabel className="font-normal">Yes</FormLabel></FormItem><FormItem className="flex items-center space-x-3 space-y-0"><FormControl><RadioGroupItem value="No, I like to figure things out" /></FormControl><FormLabel className="font-normal">No, I like to figure things out</FormLabel></FormItem></RadioGroup></FormControl><FormMessage /></FormItem>
                )} />
            </>
        case 'Inter/diploma/ITI':
            return <>
                <FormField control={form.control} name="aptitude1_inter" render={({ field }) => (
                    <FormItem className="space-y-3"><FormLabel>A machine stops working. What is your first instinct?</FormLabel><FormControl><RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex flex-col space-y-1"><FormItem className="flex items-center space-x-3 space-y-0"><FormControl><RadioGroupItem value="Analyze the manual to diagnose the issue" /></FormControl><FormLabel className="font-normal">Analyze the manual to diagnose the issue</FormLabel></FormItem><FormItem className="flex items-center space-x-3 space-y-0"><FormControl><RadioGroupItem value="Ask for help from a senior technician" /></FormControl><FormLabel className="font-normal">Ask for help from a senior technician</FormLabel></FormItem></RadioGroup></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="aptitude2_inter" render={({ field }) => (
                     <FormItem className="space-y-3"><FormLabel>Which environment do you prefer for learning?</FormLabel><FormControl><RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex flex-col space-y-1"><FormItem className="flex items-center space-x-3 space-y-0"><FormControl><RadioGroupItem value="Hands-on workshop or lab" /></FormControl><FormLabel className="font-normal">Hands-on workshop or lab</FormLabel></FormItem><FormItem className="flex items-center space-x-3 space-y-0"><FormControl><RadioGroupItem value="Classroom with lectures" /></FormControl><FormLabel className="font-normal">Classroom with lectures</FormLabel></FormItem></RadioGroup></FormControl><FormMessage /></FormItem>
                )} />
            </>
        case 'btech/degree':
            return <>
                <FormField control={form.control} name="aptitude1_adv" render={({ field }) => (
                    <FormItem className="space-y-3"><FormLabel>You are given a large dataset. What is your approach?</FormLabel><FormControl><RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex flex-col space-y-1"><FormItem className="flex items-center space-x-3 space-y-0"><FormControl><RadioGroupItem value="Look for patterns and build a predictive model" /></FormControl><FormLabel className="font-normal">Look for patterns and build a predictive model</FormLabel></FormItem><FormItem className="flex items-center space-x-3 space-y-0"><FormControl><RadioGroupItem value="Summarize the key findings in a report" /></FormControl><FormLabel className="font-normal">Summarize the key findings in a report</FormLabel></FormItem></RadioGroup></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="aptitude2_adv" render={({ field }) => (
                    <FormItem className="space-y-3"><FormLabel>When faced with a complex, open-ended problem, you are more likely to:</FormLabel><FormControl><RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex flex-col space-y-1"><FormItem className="flex items-center space-x-3 space-y-0"><FormControl><RadioGroupItem value="Break it down into smaller, logical components to solve systematically" /></FormControl><FormLabel className="font-normal">Break it down into smaller, logical components to solve systematically</FormLabel></FormItem><FormItem className="flex items-center space-x-3 space-y-0"><FormControl><RadioGroupItem value="Brainstorm innovative, out-of-the-box solutions" /></FormControl><FormLabel className="font-normal">Brainstorm innovative, out-of-the-box solutions</FormLabel></FormItem></RadioGroup></FormControl><FormMessage /></FormItem>
                )} />
            </>
        default: return null;
    }
  }

  const renderInterestQuestions = () => {
    if (!education) return null;
    switch(education) {
        case '8-10th':
            return <>
                <FormField control={form.control} name="interest1_basic" render={({ field }) => (
                    <FormItem className="space-y-3"><FormLabel>Would you rather work with your hands or with a computer?</FormLabel><FormControl><RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex flex-col space-y-1"><FormItem className="flex items-center space-x-3 space-y-0"><FormControl><RadioGroupItem value="Hands" /></FormControl><FormLabel className="font-normal">Hands</FormLabel></FormItem><FormItem className="flex items-center space-x-3 space-y-0"><FormControl><RadioGroupItem value="Computer" /></FormControl><FormLabel className="font-normal">Computer</FormLabel></FormItem></RadioGroup></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="interest2_basic" render={({ field }) => (
                    <FormItem className="space-y-3"><FormLabel>Do you enjoy talking to new people?</FormLabel><FormControl><RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex flex-col space-y-1"><FormItem className="flex items-center space-x-3 space-y-0"><FormControl><RadioGroupItem value="Yes, I find it exciting" /></FormControl><FormLabel className="font-normal">Yes, I find it exciting</FormLabel></FormItem><FormItem className="flex items-center space-x-3 space-y-0"><FormControl><RadioGroupItem value="No, I prefer to keep to myself" /></FormControl><FormLabel className="font-normal">No, I prefer to keep to myself</FormLabel></FormItem></RadioGroup></FormControl><FormMessage /></FormItem>
                )} />
            </>
        case 'Inter/diploma/ITI':
            return <>
                <FormField control={form.control} name="interest1_inter" render={({ field }) => (
                    <FormItem className="space-y-3"><FormLabel>Which activity sounds more appealing?</FormLabel><FormControl><RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex flex-col space-y-1"><FormItem className="flex items-center space-x-3 space-y-0"><FormControl><RadioGroupItem value="Assembling and troubleshooting electronic circuits" /></FormControl><FormLabel className="font-normal">Assembling and troubleshooting electronic circuits</FormLabel></FormItem><FormItem className="flex items-center space-x-3 space-y-0"><FormControl><RadioGroupItem value="Managing inventory and supply chain for a small business" /></FormControl><FormLabel className="font-normal">Managing inventory and supply chain for a small business</FormLabel></FormItem></RadioGroup></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="interest2_inter" render={({ field }) => (
                    <FormItem className="space-y-3"><FormLabel>Are you more interested in the 'how' or the 'why' of things?</FormLabel><FormControl><RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex flex-col space-y-1"><FormItem className="flex items-center space-x-3 space-y-0"><FormControl><RadioGroupItem value="How things work (practical application)" /></FormControl><FormLabel className="font-normal">How things work (practical application)</FormLabel></FormItem><FormItem className="flex items-center space-x-3 space-y-0"><FormControl><RadioGroupItem value="Why things work (theoretical principles)" /></FormControl><FormLabel className="font-normal">Why things work (theoretical principles)</FormLabel></FormItem></RadioGroup></FormControl><FormMessage /></FormItem>
                )} />
            </>
        case 'btech/degree':
            return <>
                <FormField control={form.control} name="interest1_adv" render={({ field }) => (
                    <FormItem className="space-y-3"><FormLabel>Which project would you find more engaging?</FormLabel><FormControl><RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex flex-col space-y-1"><FormItem className="flex items-center space-x-3 space-y-0"><FormControl><RadioGroupItem value="Developing a new algorithm to solve a complex computational problem" /></FormControl><FormLabel className="font-normal">Developing a new algorithm to solve a complex computational problem</FormLabel></FormItem><FormItem className="flex items-center space-x-3 space-y-0"><FormControl><RadioGroupItem value="Leading a team to launch a new software product and defining its market strategy" /></FormControl><FormLabel className="font-normal">Leading a team to launch a new software product and defining its market strategy</FormLabel></FormItem></RadioGroup></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="interest2_adv" render={({ field }) => (
                    <FormItem className="space-y-3"><FormLabel>You are motivated more by:</FormLabel><FormControl><RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex flex-col space-y-1"><FormItem className="flex items-center space-x-3 space-y-0"><FormControl><RadioGroupItem value="Conducting in-depth research and analysis" /></FormControl><FormLabel className="font-normal">Conducting in-depth research and analysis</FormLabel></FormItem><FormItem className="flex items-center space-x-3 space-y-0"><FormControl><RadioGroupItem value="Applying existing knowledge to create innovative products or solutions" /></FormControl><FormLabel className="font-normal">Applying existing knowledge to create innovative products or solutions</FormLabel></FormItem></RadioGroup></FormControl><FormMessage /></FormItem>
                )} />
            </>
        default: return null;
    }
  }

  const renderDigitalSkillsQuestions = () => {
    if (!education) return null;
    switch(education) {
        case '8-10th':
            return <>
                <FormField control={form.control} name="digital1_basic" render={({ field }) => (
                    <FormItem className="space-y-3"><FormLabel>Have you used a smartphone for more than just calls (e.g., apps, internet)?</FormLabel><FormControl><RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex flex-col space-y-1"><FormItem className="flex items-center space-x-3 space-y-0"><FormControl><RadioGroupItem value="Yes" /></FormControl><FormLabel className="font-normal">Yes</FormLabel></FormItem><FormItem className="flex items-center space-x-3 space-y-0"><FormControl><RadioGroupItem value="No" /></FormControl><FormLabel className="font-normal">No</FormLabel></FormItem></RadioGroup></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="digital2_basic" render={({ field }) => (
                    <FormItem className="space-y-3"><FormLabel>Can you send an email?</FormLabel><FormControl><RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex flex-col space-y-1"><FormItem className="flex items-center space-x-3 space-y-0"><FormControl><RadioGroupItem value="Yes" /></FormControl><FormLabel className="font-normal">Yes</FormLabel></FormItem><FormItem className="flex items-center space-x-3 space-y-0"><FormControl><RadioGroupItem value="No" /></FormControl><FormLabel className="font-normal">No</FormLabel></FormItem></RadioGroup></FormControl><FormMessage /></FormItem>
                )} />
            </>
        case 'Inter/diploma/ITI':
            return <>
                <FormField control={form.control} name="digital1_inter" render={({ field }) => (
                    <FormItem className="space-y-3"><FormLabel>How comfortable are you with using specific software for tasks (e.g., Tally, AutoCAD, Photoshop)?</FormLabel><FormControl><RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex flex-col space-y-1"><FormItem className="flex items-center space-x-3 space-y-0"><FormControl><RadioGroupItem value="I can learn if required" /></FormControl><FormLabel className="font-normal">I can learn if required</FormLabel></FormItem><FormItem className="flex items-center space-x-3 space-y-0"><FormControl><RadioGroupItem value="I have basic experience with some" /></FormControl><FormLabel className="font-normal">I have basic experience with some</FormLabel></FormItem><FormItem className="flex items-center space-x-3 space-y-0"><FormControl><RadioGroupItem value="I am proficient in one or more" /></FormControl><FormLabel className="font-normal">I am proficient in one or more</FormLabel></FormItem></RadioGroup></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="digital2_inter" render={({ field }) => (
                    <FormItem className="space-y-3"><FormLabel>Have you used online platforms for learning or collaboration (e.g., Coursera, Google Docs)?</FormLabel><FormControl><RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex flex-col space-y-1"><FormItem className="flex items-center space-x-3 space-y-0"><FormControl><RadioGroupItem value="Frequently" /></FormControl><FormLabel className="font-normal">Frequently</FormLabel></FormItem><FormItem className="flex items-center space-x-3 space-y-0"><FormControl><RadioGroupItem value="Occasionally" /></FormControl><FormLabel className="font-normal">Occasionally</FormLabel></FormItem><FormItem className="flex items-center space-x-3 space-y-0"><FormControl><RadioGroupItem value="Never" /></FormControl><FormLabel className="font-normal">Never</FormLabel></FormItem></RadioGroup></FormControl><FormMessage /></FormItem>
                )} />
            </>
        case 'btech/degree':
            return <>
                <FormField control={form.control} name="digital1_adv" render={({ field }) => (
                    <FormItem className="space-y-3"><FormLabel>Rate your proficiency in at least one programming language (e.g., Python, Java, C++).</FormLabel><FormControl><RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex flex-col space-y-1"><FormItem className="flex items-center space-x-3 space-y-0"><FormControl><RadioGroupItem value="Beginner (can write simple scripts)" /></FormControl><FormLabel className="font-normal">Beginner (can write simple scripts)</FormLabel></FormItem><FormItem className="flex items-center space-x-3 space-y-0"><FormControl><RadioGroupItem value="Intermediate (have built projects)" /></FormControl><FormLabel className="font-normal">Intermediate (have built projects)</FormLabel></FormItem><FormItem className="flex items-center space-x-3 space-y-0"><FormControl><RadioGroupItem value="Advanced (comfortable with complex algorithms and data structures)" /></FormControl><FormLabel className="font-normal">Advanced (comfortable with complex algorithms and data structures)</FormLabel></FormItem></RadioGroup></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="digital2_adv" render={({ field }) => (
                    <FormItem className="space-y-3"><FormLabel>Are you familiar with cloud platforms (AWS, Azure, GCP) or data analysis tools (like Pandas, R)?</FormLabel><FormControl><RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex flex-col space-y-1"><FormItem className="flex items-center space-x-3 space-y-0"><FormControl><RadioGroupItem value="Yes, I have hands-on experience" /></FormControl><FormLabel className="font-normal">Yes, I have hands-on experience</FormLabel></FormItem><FormItem className="flex items-center space-x-3 space-y-0"><FormControl><RadioGroupItem value="I have theoretical knowledge" /></FormControl><FormLabel className="font-normal">I have theoretical knowledge</FormLabel></FormItem><FormItem className="flex items-center space-x-3 space-y-0"><FormControl><RadioGroupItem value="No, not familiar" /></FormControl><FormLabel className="font-normal">No, not familiar</FormLabel></FormItem></RadioGroup></FormControl><FormMessage /></FormItem>
                )} />
            </>
        default: return null;
    }
  }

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
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl><SelectTrigger><SelectValue placeholder="Select your educational qualification" /></SelectTrigger></FormControl>
                    <SelectContent>
                        {Object.entries(educationLevels).map(([key, value]) => (
                            <SelectItem key={key} value={key}>{value}</SelectItem>
                        ))}
                    </SelectContent>
                    </Select>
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
                    {renderAptitudeQuestions()}
                </div>
            )}
            {currentStep === 4 && (
                <div className="space-y-6 animate-fade-in">
                    <h3 className="text-lg font-medium">Interest Assessment</h3>
                    {renderInterestQuestions()}
                </div>
            )}
            {currentStep === 5 && (
                <div className="space-y-6 animate-fade-in">
                    <h3 className="text-lg font-medium">Digital Skills Assessment</h3>
                    {renderDigitalSkillsQuestions()}
                </div>
            )}
          </CardContent>
          <CardFooter className="flex justify-between">
            <Button type="button" variant="outline" onClick={prevStep} disabled={currentStep === 1}>
                <ArrowLeft className="mr-2 h-4 w-4" /> Previous
            </Button>
            {currentStep < TOTAL_STEPS ? (
              <Button type="button" onClick={nextStep} disabled={!education && currentStep > 1}>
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
