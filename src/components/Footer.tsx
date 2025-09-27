import Link from "next/link";
import { MargdarshakLogo } from "./MargdarshakLogo";

export function Footer() {
  return (
    <footer className="border-t bg-secondary/50">
      <div className="container flex flex-col items-center justify-between gap-4 py-6 md:flex-row">
        <div className="flex items-center gap-2">
           <MargdarshakLogo className="h-6 w-auto text-muted-foreground" />
        </div>
        <p className="text-center text-sm text-muted-foreground md:text-left">
            &copy; 2024 MARGDARSHAK. All rights reserved.
          </p>
        <div className="flex gap-4">
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Privacy Policy</Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
