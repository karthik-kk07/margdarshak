import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, Search, User } from 'lucide-react';
import { MargdarshakLogo } from './MargdarshakLogo';
import { Input } from './ui/input';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-20 items-center">
        <Link href="/" className="flex items-center gap-2 mr-6" prefetch={false}>
          <MargdarshakLogo className="h-8 w-auto text-primary" />
        </Link>

        <div className="relative flex-1 max-w-md hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input placeholder="Search skills & jobs..." className="pl-10" />
        </div>
        
        <nav className="ml-auto hidden md:flex gap-4 sm:gap-6 items-center">
          <Button variant="ghost">Employer Login</Button>
          <Button asChild>
            <Link href="/start">Candidate Login</Link>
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
                <MargdarshakLogo className="h-8 w-auto text-primary" />
              </Link>
              <Link href="/start" className="hover:text-foreground/80" prefetch={false}>
                Candidate Login
              </Link>
              <Link href="#" className="hover:text-foreground/80" prefetch={false}>
                Employer Login
              </Link>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
