import { cn } from "@/lib/utils";
import { Diamond } from "./icons";

export function SectionHeading({
  index,
  eyebrow,
  title,
  dark = true,
  className,
  titleClassName,
}: {
  index: string;
  eyebrow: string;
  title?: string;
  dark?: boolean;
  className?: string;
  titleClassName?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-6", className)}>
      <div
        className={cn(
          "flex items-center gap-4",
          dark ? "text-fog" : "text-bronze"
        )}
      >
        <span className="label-sm tabular-nums">§ {index}</span>
        <span className={`h-px w-10 ${dark ? "bg-line" : "bg-line-dark"}`} aria-hidden />
        <span className="label-sm">{eyebrow}</span>
      </div>
      {title ? (
        <h2
          className={cn(
            "display text-[clamp(2.4rem,5.2vw,4.75rem)] max-w-[16ch] text-balance",
            !dark && "text-ink",
            titleClassName
          )}
        >
          {title}
        </h2>
      ) : null}
    </div>
  );
}

export function EyebrowRow({
  left,
  right,
  dark = true,
  className,
}: {
  left: React.ReactNode;
  right?: React.ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-6 border-b pb-5",
        dark ? "border-line text-fog" : "border-line-dark text-bronze",
        className
      )}
    >
      <span className="flex items-center gap-3">
        <Diamond />
        <span className="label">{left}</span>
      </span>
      {right ? <span className="label hidden sm:block">{right}</span> : null}
    </div>
  );
}
