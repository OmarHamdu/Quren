import { Loader2 } from "lucide-react";

export function LoadingSpinner({ className }: { className?: string }) {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-gold animate-pulse">
      <Loader2 className={`w-12 h-12 animate-spin ${className}`} />
      <p className="mt-4 font-cairo text-lg font-medium text-muted-foreground">جاري التحميل...</p>
    </div>
  );
}
