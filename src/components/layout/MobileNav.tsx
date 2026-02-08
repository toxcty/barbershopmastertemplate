import Link from "next/link";
import { siteConfig } from "@/config/site";
import {
  Home,
  Scissors,
  Image as ImageIcon,
  Phone,
  Calendar,
} from "lucide-react";

export default function MobileNav() {
  return (
    <div className="fixed bottom-0 left-0 z-50 w-full border-t border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 md:hidden">
      <nav className="flex h-16 items-center justify-around px-2">
        <Link
          href="/"
          className="flex flex-col items-center justify-center gap-1 text-muted-foreground transition-colors hover:text-foreground focus:text-foreground"
        >
          <Home className="h-5 w-5" />
          <span className="text-[10px] font-medium">Home</span>
        </Link>
        <Link
          href="#services"
          className="flex flex-col items-center justify-center gap-1 text-muted-foreground transition-colors hover:text-foreground focus:text-foreground"
        >
          <Scissors className="h-5 w-5" />
          <span className="text-[10px] font-medium">Services</span>
        </Link>
        <Link
          href="#portfolio"
          className="flex flex-col items-center justify-center gap-1 text-muted-foreground transition-colors hover:text-foreground focus:text-foreground"
        >
          <ImageIcon className="h-5 w-5" />
          <span className="text-[10px] font-medium">Portfolio</span>
        </Link>
        <Link
          href="#contact"
          className="flex flex-col items-center justify-center gap-1 text-muted-foreground transition-colors hover:text-foreground focus:text-foreground"
        >
          <Phone className="h-5 w-5" />
          <span className="text-[10px] font-medium">Contact</span>
        </Link>
        <Link
          href="https://calendar.google.com"
          target="_blank"
          className="flex flex-col items-center justify-center gap-1 text-primary font-semibold transition-colors hover:text-primary/80"
        >
          <Calendar className="h-5 w-5" />
          <span className="text-[10px]">Book</span>
        </Link>
      </nav>
    </div>
  );
}
