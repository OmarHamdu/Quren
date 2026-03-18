import { ReactNode } from "react";
import { Navbar } from "./Navbar";

export function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors duration-300">
      <Navbar />
      <main className="flex-1 pt-16 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {children}
      </main>
      <footer className="mt-20 py-8 border-t border-border/50 text-center text-sm text-muted-foreground font-cairo">
        <p>القرآن الكريم - تم التطوير بعناية وإتقان</p>
      </footer>
    </div>
  );
}
