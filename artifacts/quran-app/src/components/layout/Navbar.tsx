import { Link } from "wouter";
import { BookOpen, Moon, Sun, Search, Settings } from "lucide-react";
import { useAppStore } from "@/hooks/use-app-store";
import { useGetRecitations } from "@workspace/api-client-react";

export function Navbar() {
  const { theme, toggleTheme, recitation, setRecitation } = useAppStore();
  const { data: recitations } = useGetRecitations();

  return (
    <nav className="fixed top-0 inset-x-0 z-50 glass-panel border-b border-border/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group outline-none">
          <div className="bg-gradient-to-br from-gold to-yellow-600 p-2 rounded-xl shadow-lg shadow-gold/20 group-hover:shadow-gold/40 transition-shadow">
            <BookOpen className="w-5 h-5 text-white" />
          </div>
          <span className="font-amiri text-2xl font-bold text-foreground mt-1">
            القرآن <span className="text-gradient-gold">الكريم</span>
          </span>
        </Link>

        {/* Actions */}
        <div className="flex items-center gap-x-2 sm:gap-x-4">
          
          {/* Recitation Selector - Hidden on very small mobile, shown on SM+ */}
          <div className="hidden sm:block">
            <select
              value={recitation}
              onChange={(e) => setRecitation(e.target.value)}
              className="bg-card border border-border text-sm rounded-lg px-3 py-2 text-foreground focus:ring-2 focus:ring-gold/50 focus:border-gold outline-none transition-all font-cairo cursor-pointer"
            >
              {recitations?.map((r) => (
                <option key={r.id} value={r.id}>
                  رواية {r.arabicName}
                </option>
              ))}
            </select>
          </div>

          <Link href="/search" className="p-2 text-muted-foreground hover:text-gold hover:bg-gold/10 rounded-full transition-colors outline-none">
            <Search className="w-5 h-5" />
          </Link>
          
          <button 
            onClick={toggleTheme}
            className="p-2 text-muted-foreground hover:text-gold hover:bg-gold/10 rounded-full transition-colors outline-none"
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
        </div>
      </div>
    </nav>
  );
}
