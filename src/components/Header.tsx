import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu } from 'lucide-react';
import { MargdarshakLogo } from './MargdarshakLogo';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link href="/" className="flex items-center gap-2" prefetch={false}>
          <MargdarshakLogo className="h-8 w-auto" />
        </Link>
        <nav className="ml-auto hidden md:flex gap-4 sm:gap-6 items-center">
          <Button variant="ghost" asChild>
            <Link href="#">Employer Login</Link>
          </Button>
          <Button asChild className="bg-accent hover:bg-accent/90 text-accent-foreground">
            <Link href="/start">Get Started</Link>
          </Button>
        </nav>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="ml-auto md:hidden">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle navigation menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left">
            <nav className="grid gap-6 text-lg font-medium mt-6">
              <Link
                href="/"
                className="flex items-center gap-2 text-lg font-semibold"
                prefetch={false}
              >
                <MargdarshakLogo className="h-8 w-auto" />
              </Link>
              <Link href="/start" className="hover:text-foreground/80" prefetch={false}>
                Get Started
              </Link>
              <Link
                href="#"
                className="text-muted-foreground hover:text-foreground/80"
                prefetch={false}
              >
                Employer Login
              </Link>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
