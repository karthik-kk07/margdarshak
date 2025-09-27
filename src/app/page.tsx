import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Briefcase, User, Compass, Building, BarChart } from "lucide-react";
import { MargdarshakLogo } from "@/components/MargdarshakLogo";

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-background');

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <section className="relative w-full h-[60vh] md:h-[80vh] flex items-center justify-center text-center text-white">
          {heroImage && (
             <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover"
              priority
              data-ai-hint={heroImage.imageHint}
            />
          )}
          <div className="absolute inset-0 bg-black/50" />
          <div className="relative z-10 p-4 space-y-4">
            <h1 className="text-4xl md:text-6xl font-bold">MARGDARSHAK</h1>
            <p className="text-lg md:text-2xl max-w-2xl mx-auto">Your Compass to a Brighter Future</p>
            <Button size="lg" asChild className="bg-accent hover:bg-accent/90 text-accent-foreground">
              <Link href="/start">Find Your Career Path</Link>
            </Button>
          </div>
        </section>

        <section id="features" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">How It Works</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">A Simple Path to Your Future Career</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  In three simple steps, gain clarity and direction for your professional journey.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 lg:max-w-none mt-12">
              <Card className="text-center shadow-md hover:shadow-xl hover:-translate-y-2 transition-transform duration-300">
                <CardHeader>
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
                    <User className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle>1. Build Your Profile</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Share your educational background, skills, and career aspirations to create a comprehensive learner profile.</p>
                </CardContent>
              </Card>
              <Card className="text-center shadow-md hover:shadow-xl hover:-translate-y-2 transition-transform duration-300">
                <CardHeader>
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
                    <Briefcase className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle>2. Take Assessments</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Our adaptive quizzes measure your aptitude, interests, and digital skills to understand your unique strengths.</p>
                </CardContent>
              </Card>
              <Card className="text-center shadow-md hover:shadow-xl hover:-translate-y-2 transition-transform duration-300">
                <CardHeader>
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
                    <Compass className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle>3. Discover Pathways</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Receive AI-powered recommendations for NSQF-aligned training and career pathways tailored just for you.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
        
        <section className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
          <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6 lg:gap-10">
            <div className="space-y-3">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">For Every Stakeholder in the Ecosystem</h2>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                MARGDARSHAK connects learners, employers, and policymakers to build a skilled workforce.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto w-full">
              <Card className="shadow-md hover:shadow-xl hover:-translate-y-2 transition-transform duration-300">
                <CardHeader className="items-center">
                  <Building className="h-10 w-10 text-accent mb-2" />
                  <CardTitle>For Employers</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <CardDescription>
                    Register your organization, post jobs with NSQF skill tags, and connect with AI-matched, qualified candidates ready to contribute.
                  </CardDescription>
                </CardContent>
                <div className="p-6 pt-0">
                  <Button variant="outline" className="w-full">
                    Register as Employer
                  </Button>
                </div>
              </Card>
              <Card className="shadow-md hover:shadow-xl hover:-translate-y-2 transition-transform duration-300">
                <CardHeader className="items-center">
                  <BarChart className="h-10 w-10 text-accent mb-2" />
                  <CardTitle>For Policymakers</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <CardDescription>
                    Access an admin dashboard to monitor skill demand vs. supply, track learner outcomes, and make data-driven decisions for the future.
                  </CardDescription>
                </CardContent>
                 <div className="p-6 pt-0">
                  <Button variant="outline" className="w-full">
                    Admin Dashboard
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
