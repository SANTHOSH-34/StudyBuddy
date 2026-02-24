import { Link } from "wouter";
import { BookOpen } from "lucide-react";

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <header className="border-b border-border/60 bg-background/80 backdrop-blur-xl sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 hover:opacity-80 transition-opacity outline-none focus-visible:ring-2 focus-visible:ring-primary/50 rounded-lg">
            <div className="bg-primary text-primary-foreground p-1.5 rounded-lg shadow-sm shadow-primary/20">
              <BookOpen className="w-5 h-5" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight">StudyBuddy</span>
          </Link>
        </div>
      </header>
      <main className="flex-1 max-w-6xl w-full mx-auto px-6 lg:px-8 py-10 md:py-14">
        {children}
      </main>
    </div>
  );
}
