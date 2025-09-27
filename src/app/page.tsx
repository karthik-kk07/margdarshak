import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Badge } from "@/components/ui/badge";
import { MargdarshakLogo } from "@/components/MargdarshakLogo";

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-background');

  return (
    <div className="flex flex-col items-center justify-center w-full px-4 py-8 md:py-12">
      <div className="w-full max-w-6xl">

        <section className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <Badge variant="outline" className="font-semibold border-gray-300">
                <span className="mr-2 h-2 w-2 rounded-full bg-gray-400"></span>
                National Skills & Career Guidance
              </Badge>
              <h1 className="text-5xl font-bold tracking-tighter">MARGDARSHAK</h1>
              <p className="text-lg text-muted-foreground">
                Create your profile, assess your skills, and receive AI-guided, NSQF-aligned pathways to training and jobs.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-2">
                  <span className="bg-green-100 text-green-800 text-sm font-medium me-2 px-3 py-1.5 rounded-full">63 Skills</span>
                  <span className="bg-blue-100 text-blue-800 text-sm font-medium me-2 px-3 py-1.5 rounded-full">36 States & UTs</span>
                </div>
                <Button size="lg" asChild className="text-white bg-gradient-purple-orange hover:opacity-90 transition-opacity">
                  <Link href="/start">Register / Take Assessment</Link>
                </Button>
              </div>
            </div>
            <div className="flex items-center justify-center">
              {heroImage && (
                <Image
                  src={heroImage.imageUrl}
                  alt={heroImage.description}
                  width={400}
                  height={400}
                  className="rounded-2xl object-cover"
                  priority
                  data-ai-hint={heroImage.imageHint}
                />
              )}
            </div>
          </div>
        </section>

        <section className="flex justify-center gap-4 my-8">
          <Button variant="outline" size="lg" className="bg-white">Explore Opportunities</Button>
          <Button variant="outline" size="lg" className="bg-white">View Demo Dashboard</Button>
        </section>

        <section className="text-center py-12">
          <h2 className="text-4xl font-bold tracking-tighter mb-10">Building a Skilled India</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8 text-center border-t-4 border-pink-500 shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
              <CardContent className="space-y-4">
                <h3 className="text-2xl font-semibold">Citizen Centric</h3>
                <p className="text-muted-foreground">
                  Designed to meet the skilling needs of India's diverse and aspirational population.
                </p>
              </CardContent>
            </Card>
            <Card className="p-8 text-center border-t-4 border-blue-500 shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
              <CardContent className="space-y-4">
                <h3 className="text-2xl font-semibold">Career Focused</h3>
                <p className="text-muted-foreground">
                  Offering industry-relevant courses and apprenticeships aligned to NSQF.
                </p>
              </CardContent>
            </Card>
            <Card className="p-8 text-center border-t-4 border-green-500 shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
              <CardContent className="space-y-4">
                <h3 className="text-2xl font-semibold">Multilingual</h3>
                <p className="text-muted-foreground">
                  Explore the platform in multiple Indian languages for inclusive access.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </div>
  );
}
