import { AppLayout } from "@/components/layout/AppLayout";
import { SurahCard } from "@/components/quran/SurahCard";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { useGetSurahs } from "@workspace/api-client-react";
import { motion } from "framer-motion";

export default function Home() {
  const { data: surahs, isLoading, error } = useGetSurahs();

  return (
    <AppLayout>
      {/* Hero Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative w-full h-[280px] sm:h-[320px] rounded-3xl overflow-hidden mt-8 mb-12 shadow-2xl shadow-gold/5"
      >
        <div className="absolute inset-0 bg-primary/90 z-10 mix-blend-multiply" />
        <img 
          src={`${import.meta.env.BASE_URL}images/hero-bg.png`} 
          alt="Islamic Pattern" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4">
          <img 
            src={`${import.meta.env.BASE_URL}images/ornament.png`} 
            alt="Ornament" 
            className="w-16 h-16 sm:w-20 sm:h-20 mb-4 opacity-80"
          />
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-amiri font-bold text-white mb-4 drop-shadow-lg">
            اقرأ وارتقِ
          </h1>
          <p className="text-lg sm:text-xl text-gold/90 font-cairo font-medium max-w-lg drop-shadow">
            "إِنَّ هَٰذَا الْقُرْآنَ يَهْدِي لِلَّتِي هِيَ أَقْوَمُ"
          </p>
        </div>
      </motion.div>

      {/* Content */}
      <div className="space-y-6">
        <div className="flex items-center justify-between border-b border-border/50 pb-4">
          <h2 className="text-2xl font-bold font-cairo text-foreground">سور القرآن الكريم</h2>
          {surahs && (
            <span className="text-sm font-medium text-muted-foreground bg-card px-3 py-1 rounded-full border border-border">
              ١١٤ سورة
            </span>
          )}
        </div>

        {isLoading ? (
          <LoadingSpinner />
        ) : error ? (
          <div className="text-center text-destructive py-12 bg-destructive/10 rounded-2xl">
            <p>حدث خطأ أثناء تحميل السور. يرجى المحاولة لاحقاً.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {surahs?.map((surah, i) => (
              <SurahCard key={surah.number} surah={surah} index={i} />
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
