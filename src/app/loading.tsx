import { Logo } from "@/components/brand/Logo";

export default function Loading() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[var(--ink)] px-4">
      <div className="flex flex-col items-center gap-5">
        <Logo variant="monogram" size="lg" />
        <div className="h-1 w-32 overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-1/2 animate-pulse rounded-full bg-[var(--cyan)]" />
        </div>
        <span className="text-xs font-semibold text-[var(--muted-on-dark)]">
          Loading AiVstack...
        </span>
      </div>
    </div>
  );
}
