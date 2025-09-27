import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-background');

  return (
    <div className="flex-1 w-full bg-background text-foreground">
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tighter text-gradient-blue">
            MARGDARSHAK
          </h1>
          <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto text-muted-foreground">
            A Simple Path to Your Future Career
          </p>
          <div className="mt-8">
            <Button size="lg" asChild>
              <Link href="/start">Get Started Now</Link>
            </Button>
          </div>
        </div>
      </section>
      
      <section className="py-16 md:py-24 bg-secondary/50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <CardTitle>Build Your Profile</CardTitle>
                <CardDescription>Tell us about your education and aspirations.</CardDescription>
              </CardHeader>
              <CardContent>
                <p>Create a comprehensive profile that serves as the foundation for your personalized career recommendations.</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Take Assessments</CardTitle>
                <CardDescription>Discover your unique strengths and interests.</CardDescription>
              </CardHeader>
              <CardContent>
                <p>Engage in tailored assessments that evaluate your aptitude, interests, and digital literacy.</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Discover Pathways</CardTitle>
                <CardDescription>Receive AI-powered career guidance.</CardDescription>
              </CardHeader>
              <CardContent>
                <p>Get a list of NSQF-aligned career pathways, complete with job milestones and training resources.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

       <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold">For Every Stakeholder in the Ecosystem</h2>
            <p className="mt-4 text-muted-foreground">
              MARGDARSHAK provides valuable insights for employers to find skilled talent and for policymakers to shape effective skill development strategies.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 mt-12">
            <Card className='bg-secondary/50'>
              <CardHeader>
                <CardTitle>Employers</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Access a pool of skilled candidates whose qualifications are aligned with national standards. Streamline your recruitment process and find the right talent for your organization.</p>
              </CardContent>
            </Card>
            <Card className='bg-secondary/50'>
              <CardHeader>
                <CardTitle>Policymakers</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Gain data-driven insights into the national skills landscape. Understand the effectiveness of training programs and make informed decisions to foster a robust and future-ready workforce.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
