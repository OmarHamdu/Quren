import { Link } from "wouter";
import { formatArabicNumber } from "@/lib/utils";
import type { Surah } from "@workspace/api-client-react/src/generated/api.schemas";
import { motion } from "framer-motion";

export function SurahCard({ surah, index }: { surah: Surah; index: number }) {
  return (
    <Link href={`/surah/${surah.number}`} className="block h-full outline-none">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.05, duration: 0.4 }}
        whileHover={{ y: -4, scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="group relative flex items-center p-5 bg-card rounded-2xl border border-border/50 shadow-sm hover:shadow-xl hover:shadow-gold/10 hover:border-gold/30 transition-all duration-300 cursor-pointer overflow-hidden"
      >
        {/* Subtle background decoration */}
        <div className="absolute -left-8 -bottom-8 w-24 h-24 bg-gold/5 rounded-full blur-2xl group-hover:bg-gold/10 transition-colors" />
        
        {/* Number Badge */}
        <div className="relative flex items-center justify-center w-12 h-12 ms-4 shrink-0">
          <div className="absolute inset-0 bg-gold/10 rotate-45 rounded-lg group-hover:rotate-90 transition-transform duration-500" />
          <span className="relative z-10 font-cairo font-bold text-lg text-gold">
            {formatArabicNumber(surah.number)}
          </span>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <h3 className="font-amiri text-2xl font-bold text-foreground mb-1 group-hover:text-gold transition-colors">
            {surah.arabicName}
          </h3>
          <div className="flex items-center text-sm text-muted-foreground space-x-reverse space-x-3">
            <span className="flex items-center">
              <span className="w-1.5 h-1.5 rounded-full bg-gold/50 me-1.5" />
              {surah.revelationType === 'Meccan' ? 'مكية' : 'مدنية'}
            </span>
            <span className="flex items-center">
              <span className="w-1.5 h-1.5 rounded-full bg-border me-1.5" />
              آياتها {formatArabicNumber(surah.versesCount)}
            </span>
          </div>
        </div>
        
        {/* English Name - faint on left */}
        <div className="hidden sm:block text-xs font-semibold uppercase tracking-widest text-muted-foreground/30 rotate-90 absolute left-4 origin-left">
          {surah.englishName}
        </div>
      </motion.div>
    </Link>
  );
}
