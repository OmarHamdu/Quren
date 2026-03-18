import { useState, useRef, useEffect } from "react";
import { useParams, Link } from "wouter";
import { AppLayout } from "@/components/layout/AppLayout";
import { useGetSurah } from "@workspace/api-client-react";
import { useAppStore } from "@/hooks/use-app-store";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { Bismillah } from "@/components/quran/Bismillah";
import { AyahMarker } from "@/components/quran/AyahMarker";
import { TafsirDrawer } from "@/components/quran/TafsirDrawer";
import { ArrowRight, ZoomIn, ZoomOut } from "lucide-react";
import { formatArabicNumber } from "@/lib/utils";

export default function Surah() {
  const { id } = useParams();
  const surahNumber = parseInt(id || "1", 10);
  
  const { recitation, fontSize, increaseFontSize, decreaseFontSize } = useAppStore();
  const [selectedVerse, setSelectedVerse] = useState<number | null>(null);
  
  const { data: surah, isLoading, error } = useGetSurah(surahNumber, { recitation });

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [surahNumber]);

  if (isLoading) {
    return (
      <AppLayout>
        <div className="min-h-[60vh] flex items-center justify-center">
          <LoadingSpinner />
        </div>
      </AppLayout>
    );
  }

  if (error || !surah) {
    return (
      <AppLayout>
        <div className="text-center py-20">
          <p className="text-xl text-destructive mb-4">عذراً، لم نتمكن من تحميل السورة.</p>
          <Link href="/" className="text-gold hover:underline">العودة للرئيسية</Link>
        </div>
      </AppLayout>
    );
  }

  const showBismillah = surah.number !== 1 && surah.number !== 9;

  return (
    <AppLayout>
      {/* Sticky Header */}
      <div className="sticky top-16 z-30 bg-background/90 backdrop-blur-md border-b border-border/50 py-3 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8 flex items-center justify-between mb-8 shadow-sm">
        <div className="flex items-center gap-4">
          <Link href="/" className="p-2 hover:bg-muted rounded-full transition-colors text-muted-foreground outline-none">
            <ArrowRight className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="font-cairo font-bold text-xl text-foreground">
              سورة {surah.arabicName}
            </h1>
            <p className="text-xs text-muted-foreground font-medium">
              {surah.revelationType === 'Meccan' ? 'مكية' : 'مدنية'} • {formatArabicNumber(surah.versesCount)} آية
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-1 bg-card rounded-full p-1 border border-border">
          <button 
            onClick={increaseFontSize} 
            className="p-2 text-muted-foreground hover:text-gold hover:bg-gold/10 rounded-full transition-colors"
            title="تكبير الخط"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <div className="w-px h-4 bg-border" />
          <button 
            onClick={decreaseFontSize} 
            className="p-2 text-muted-foreground hover:text-gold hover:bg-gold/10 rounded-full transition-colors"
            title="تصغير الخط"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Reading Area */}
      <div className="max-w-4xl mx-auto pb-32">
        {/* Decorative Top */}
        <div className="flex justify-center mb-8">
          <img src={`${import.meta.env.BASE_URL}images/ornament.png`} alt="" className="w-24 h-24 opacity-30" />
        </div>

        {showBismillah && <Bismillah />}

        <div 
          className="text-justify font-amiri text-foreground/90 transition-all duration-300"
          style={{ 
            fontSize: `${fontSize}rem`,
            lineHeight: `${fontSize * 2.2}rem`,
            direction: 'rtl'
          }}
        >
          {surah.verses.map((verse) => (
            <span 
              key={verse.numberInSurah}
              onClick={() => setSelectedVerse(verse.numberInSurah)}
              className="inline cursor-pointer hover:bg-gold/10 transition-colors rounded-lg py-1"
              title="اضغط لعرض التفسير"
            >
              {verse.text}
              <AyahMarker number={verse.numberInSurah} />
            </span>
          ))}
        </div>

        {/* Decorative Bottom */}
        <div className="flex justify-center mt-16">
          <img src={`${import.meta.env.BASE_URL}images/ornament.png`} alt="" className="w-16 h-16 opacity-20" />
        </div>
      </div>

      {/* Tafsir Drawer */}
      <TafsirDrawer 
        isOpen={selectedVerse !== null}
        onClose={() => setSelectedVerse(null)}
        surahNumber={surah.number}
        verseNumber={selectedVerse || 1}
      />
    </AppLayout>
  );
}
