import { formatArabicNumber } from "@/lib/utils";

export function AyahMarker({ number }: { number: number }) {
  return (
    <span className="inline-flex items-center justify-center relative mx-2 text-gold align-middle select-none">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        className="w-10 h-10 sm:w-12 sm:h-12 fill-current opacity-20"
      >
        <path d="M16 0l4.6 4.6L27.4 3.2l1.4 6.8L32 16l-3.2 6-1.4 6.8-6.8 1.4L16 32l-4.6-4.6L4.6 28.8l-1.4-6.8L0 16l3.2-6 1.4-6.8L11.4 1.8 16 0zm0 3.8l-3.4 3.4-5 .8-1 5L4.2 16l2.4 3-1 5 5 .8 3.4 3.4 3.4-3.4 5-.8 1-5L27.8 16l-2.4-3 1-5-5-.8L16 3.8z" />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center font-cairo font-bold text-sm sm:text-base text-foreground pt-1">
        {formatArabicNumber(number)}
      </span>
    </span>
  );
}
