import { cn } from "@/lib/utils";

export function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={cn("size-10", className)}
      role="img"
      aria-label="RanchoFácil"
    >
      <rect width="48" height="48" rx="15" fill="#16A34A" />
      <path
        d="M13 19h22l-2.2 15.2a4 4 0 0 1-3.94 3.36h-9.72a4 4 0 0 1-3.94-3.36L13 19Z"
        fill="none"
        stroke="white"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path d="m18 19 6-8 6 8M18 25v6m6-6v6m6-6v6" fill="none" stroke="white" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M29 10.5c2.2-2.1 5.2-1.7 6.4-.4-1 2.7-3.5 4.2-6.4 3.4" fill="#F97316" />
    </svg>
  );
}

export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <BrandMark className="size-9 shrink-0" />
      {!compact && (
        <span className="font-display text-xl font-extrabold tracking-tight text-foreground">
          Rancho<span className="text-primary">Fácil</span>
        </span>
      )}
    </span>
  );
}
