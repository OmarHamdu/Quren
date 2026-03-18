import { X } from "lucide-react";
import { formatArabicNumber } from "@/lib/utils";
import { useGetVerseTafsir } from "@workspace/api-client-react";
import { LoadingSpinner } from "../ui/LoadingSpinner";
import { motion, AnimatePresence } from "framer-motion";

interface TafsirDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  surahNumber: number;
  verseNumber: number;
}

export function TafsirDrawer({ isOpen, onClose, surahNumber, verseNumber }: TafsirDrawerProps) {
  // Only fetch if open and we have valid numbers
  const { data: tafsir, isLoading, error } = useGetVerseTafsir(
    surahNumber, 
    verseNumber, 
    { tafsirId: 'ibn-kathir' },
    { query: { enabled: isOpen && surahNumber > 0 && verseNumber > 0 } }
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
          />
          
          {/* Drawer */}
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed bottom-0 inset-x-0 h-[85vh] sm:h-[90vh] bg-background border-t border-border z-50 rounded-t-3xl shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 sm:p-6 border-b border-border bg-card">
              <div>
                <h3 className="text-xl font-bold font-cairo text-foreground">
                  تفسير الآية {formatArabicNumber(verseNumber)}
                </h3>
                <p className="text-sm text-gold mt-1 font-medium">
                  تفسير ابن كثير
                </p>
              </div>
              <button 
                onClick={onClose}
                className="p-2 bg-muted hover:bg-gold/20 text-muted-foreground hover:text-gold rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 sm:px-8 lg:px-12">
              {isLoading ? (
                <div className="h-full flex items-center justify-center">
                  <LoadingSpinner />
                </div>
              ) : error ? (
                <div className="text-center text-destructive p-4 bg-destructive/10 rounded-xl mt-8">
                  تعذر تحميل التفسير.
                </div>
              ) : tafsir ? (
                <div className="max-w-3xl mx-auto space-y-8 pb-12">
                  {/* The Verse itself */}
                  <div className="p-6 bg-card rounded-2xl border border-border/50 text-center">
                    <p className="font-amiri text-2xl sm:text-3xl leading-[2.2] text-foreground">
                      {tafsir.verseText}
                    </p>
                  </div>
                  
                  {/* The Tafsir */}
                  <div className="prose prose-lg dark:prose-invert max-w-none font-cairo leading-relaxed text-foreground/90">
                    {/* Simple formatting of raw text if it contains line breaks */}
                    {tafsir.text.split('\n').map((paragraph, idx) => (
                      <p key={idx} className="mb-4 text-justify">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
