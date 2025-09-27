'use client';

import { useState } from 'react';
import type { PersonalizedCareerPathwayOutput } from '@/ai/flows/personalized-career-pathway';
import AssessmentForm from './components/AssessmentForm';
import CareerDashboard from './components/CareerDashboard';
import { getCareerPathway } from './actions';
import type { AssessmentFormValues } from './schema';
import { Loader2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export default function StartPage() {
  const [result, setResult] = useState<PersonalizedCareerPathwayOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFormSubmit = async (data: AssessmentFormValues) => {
    setIsLoading(true);
    setError(null);
    try {
      let aptitudeResult = '';
      let interestResult = '';
      let digitalSkillsResult = '';

      if (data.education === '8-10th') {
        aptitudeResult = `New phone first action: ${data.aptitude1_basic}. Prefers tasks with clear instructions: ${data.aptitude2_basic}.`;
        interestResult = `Prefers working with: ${data.interest1_basic}. Enjoys talking to new people: ${data.interest2_basic}.`;
        digitalSkillsResult = `Used smartphone for more than calls: ${data.digital1_basic}. Can send an email: ${data.digital2_basic}.`;
      } else if (data.education === 'Inter/diploma/ITI') {
        aptitudeResult = `Machine stops, first instinct: ${data.aptitude1_inter}. Preferred learning environment: ${data.aptitude2_inter}.`;
        interestResult = `More appealing activity: ${data.interest1_inter}. More interested in the 'how' or 'why': ${data.interest2_inter}.`;
        digitalSkillsResult = `Comfortable with specific software: ${data.digital1_inter}. Used online collaboration platforms: ${data.digital2_inter}.`;
      } else if (data.education === 'btech/degree') {
        aptitudeResult = `Approach to a large dataset: ${data.aptitude1_adv}. Facing a complex problem: ${data.aptitude2_adv}.`;
        interestResult = `More engaging project: ${data.interest1_adv}. Motivated more by: ${data.interest2_adv}.`;
        digitalSkillsResult = `Proficiency in programming language: ${data.digital1_adv}. Familiar with cloud platforms or data tools: ${data.digital2_adv}.`;
      }

      const input = {
        educationalBackground: data.education,
        aspirations: data.aspirations,
        skills: data.skills,
        socioeconomicContext: data.socioeconomic,
        aptitudeResults: aptitudeResult,
        interestResults: interestResult,
        digitalSkillsResults: digitalSkillsResult,
      };
      
      const response = await getCareerPathway(input);
      if (!response || !response.careerPathways || response.careerPathways.length === 0) {
        setError('We could not generate a career pathway based on your inputs. Please try adjusting your answers or try again.');
      } else {
        setResult(response);
      }
    } catch (e) {
      setError('An unexpected error occurred while generating your career pathway. Please try again later.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };
  
  const resetForm = () => {
    setResult(null);
    setError(null);
    setIsLoading(false);
  }

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center min-h-[60vh]">
          <Card className="w-full max-w-lg text-center shadow-lg animate-fade-in">
            <CardHeader>
              <CardTitle className="text-2xl">Analyzing Your Profile</CardTitle>
              <CardDescription>Our AI is crafting your personalized career pathways.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex justify-center items-center p-8">
                <Loader2 className="h-16 w-16 animate-spin text-primary" />
              </div>
              <p className="text-muted-foreground">This may take a moment...</p>
            </CardContent>
          </Card>
        </div>
      );
    }
  
    if (error) {
       return (
        <div className="flex flex-col items-center justify-center min-h-[60vh]">
          <Card className="w-full max-w-lg text-center shadow-lg animate-fade-in">
            <CardHeader>
              <CardTitle className="text-2xl text-destructive">Unable to Generate Pathway</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">{error}</p>
              <Button onClick={resetForm}>Try Again</Button>
            </CardContent>
          </Card>
        </div>
      );
    }
  
    if (result) {
      return <CareerDashboard data={result} onReset={resetForm} />;
    }
  
    return <AssessmentForm onSubmit={handleFormSubmit} />;
  }

  return (
    <div className="flex flex-col min-h-screen bg-secondary/50">
      <Header />
      <main className="flex-1 py-8 md:py-12">
        <div className="container">
          {renderContent()}
        </div>
      </main>
      <Footer />
    </div>
  );
}
