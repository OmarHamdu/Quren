import { useState, useEffect } from "react";
import { Link } from "wouter";
import { AppLayout } from "@/components/layout/AppLayout";
import { useSearchQuran } from "@workspace/api-client-react";
import { useAppStore } from "@/hooks/use-app-store";
import { Search as SearchIcon, ChevronLeft } from "lucide-react";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { formatArabicNumber } from "@/lib/utils";
import { motion } from "framer-motion";

// Custom hook for debouncing input
function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);
    return () => clearTimeout(handler);
  }, [value, delay]);
  return debouncedValue;
}

export default function Search() {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 600);
  const { recitation } = useAppStore();

  const { data: results, isLoading, isFetching } = useSearchQuran(
    { q: debouncedQuery, recitation },
    { query: { enabled: debouncedQuery.length > 2 } }
  );

  return (
    <AppLayout>
      <div className="max-w-3xl mx-auto py-8">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold font-cairo text-foreground mb-4">البحث في القرآن</h1>
          <p className="text-muted-foreground font-cairo">
            ابحث عن أي كلمة أو آية في القرآن الكريم
          </p>
        </div>

        {/* Search Input */}
        <div className="relative mb-12 group">
          <div className="absolute inset-y-0 start-0 ps-4 flex items-center pointer-events-none">
            <SearchIcon className="h-6 w-6 text-muted-foreground group-focus-within:text-gold transition-colors" />
          </div>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="اكتب كلمة للبحث..."
            className="block w-full bg-card border-2 border-border/60 rounded-2xl py-4 ps-14 pe-4 text-lg font-cairo text-foreground placeholder:text-muted-foreground focus:ring-4 focus:ring-gold/10 focus:border-gold outline-none transition-all shadow-sm"
          />
        </div>

        {/* Results Area */}
        <div className="space-y-4">
          {(isLoading || isFetching) && debouncedQuery.length > 2 ? (
            <LoadingSpinner />
          ) : results && results.length > 0 ? (
            <>
              <p className="text-sm font-medium text-muted-foreground mb-4">
                تم العثور على {formatArabicNumber(results.length)} نتيجة
              </p>
              <div className="space-y-4">
                {results.map((result, i) => (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    key={`${result.surahNumber}-${result.verseNumber}`}
                  >
                    <Link 
                      href={`/surah/${result.surahNumber}`}
                      className="block p-5 bg-card rounded-2xl border border-border/50 hover:border-gold/50 hover:shadow-lg hover:-translate-y-1 transition-all outline-none"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span className="inline-flex items-center px-3 py-1 rounded-full bg-gold/10 text-gold text-sm font-bold font-cairo">
                          سورة {result.surahName} • آية {formatArabicNumber(result.verseNumber)}
                        </span>
                        <ChevronLeft className="w-5 h-5 text-muted-foreground" />
                      </div>
                      <p className="font-amiri text-xl leading-[2] text-foreground text-justify">
                        {/* Highlight the searched word if possible - simple bolding */}
                        {result.text.split(new RegExp(`(${debouncedQuery})`, 'gi')).map((part, index) => 
                          part.toLowerCase() === debouncedQuery.toLowerCase() ? 
                            <span key={index} className="text-gold font-bold bg-gold/10 px-1 rounded">{part}</span> : 
                            part
                        )}
                      </p>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </>
          ) : debouncedQuery.length > 2 && results?.length === 0 ? (
            <div className="text-center py-20 bg-card rounded-3xl border border-border border-dashed">
              <SearchIcon className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
              <p className="text-lg text-foreground font-cairo">لا توجد نتائج مطابقة لبحثك</p>
              <p className="text-sm text-muted-foreground mt-2 font-cairo">جرب كلمات مختلفة أو تأكد من الإملاء</p>
            </div>
          ) : (
            <div className="text-center py-20 opacity-50">
              <img src={`${import.meta.env.BASE_URL}images/ornament.png`} alt="" className="w-16 h-16 mx-auto mb-6 grayscale" />
              <p className="font-cairo text-lg text-muted-foreground">ابدأ بكتابة كلمة للبحث في الآيات</p>
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
