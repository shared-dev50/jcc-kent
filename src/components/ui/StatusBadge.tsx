import { cn } from "@/lib/cn";

interface StatusBadgeProps {
  label: string;
  tone?: "neutral" | "ready" | "pending";
  className?: string;
}

const TONE_STYLES: Record<NonNullable<StatusBadgeProps["tone"]>, string> = {
  neutral: "border-stone-200 bg-stone-100 text-stone-700",
  ready: "border-emerald-200 bg-emerald-50 text-emerald-800",
  pending: "border-amber-200 bg-amber-50 text-amber-800",
};

export function StatusBadge({
  label,
  tone = "neutral",
  className,
}: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium",
        TONE_STYLES[tone],
        className,
      )}
    >
      {label}
    </span>
  );
}
