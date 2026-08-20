import { cn } from "@/lib/cn";
import type { BadgeTone } from "@/domain/knowledge/enums";

const TONE_CLASSES: Record<BadgeTone, string> = {
  neutral: "bg-neutral-100 text-foreground-muted border-border-strong",
  brand: "bg-brand-50 text-brand-700 border-brand-100",
  success: "bg-success-50 text-success-700 border-success-600/20",
  warning: "bg-warning-50 text-warning-700 border-warning-600/20",
  danger: "bg-danger-50 text-danger-700 border-danger-600/20",
  info: "bg-info-50 text-info-700 border-info-600/20",
};

export function Badge({
  tone = "neutral",
  children,
  className,
}: {
  tone?: BadgeTone;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs font-medium leading-5",
        TONE_CLASSES[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
