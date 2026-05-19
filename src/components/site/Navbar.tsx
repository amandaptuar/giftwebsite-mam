import { Gift } from "lucide-react";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 transition-all bg-background/80 backdrop-blur border-b border-border/40">
      <div className="container mx-auto flex items-center justify-between px-4 py-4">
        <a href="#" className="flex items-center gap-2">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-primary text-primary-foreground shadow-luxury">
            <Gift className="h-5 w-5" />
          </span>
          <span className="font-display text-2xl font-bold tracking-tight">
            Gif<span className="text-gradient-primary">oria</span>
          </span>
        </a>
      </div>
    </header>
  );
}
