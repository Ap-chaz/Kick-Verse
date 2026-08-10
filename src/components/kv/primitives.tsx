import { cn } from "@/lib/utils";
import type { ReactNode } from "react";
import { Trophy, Medal, Award } from "lucide-react";

export function GlassCard({
  className,
  children,
  delay = 0,
}: {
  className?: string;
  children: ReactNode;
  delay?: number;
}) {
  return (
    <div
      className={cn("glass animate-rise rounded-3xl p-4", className)}
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export function SectionTitle({
  title,
  action,
}: {
  title: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-3 flex items-end justify-between px-1">
      <h2 className="font-display text-lg font-bold">{title}</h2>
      {action}
    </div>
  );
}

export function PageHeader({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <header className="animate-rise px-1 pb-2">
      <h1 className="font-display text-[22px] leading-tight font-extrabold break-words sm:text-[26px]">
        {title}
      </h1>
      {subtitle ? (
        <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
      ) : null}
    </header>
  );
}

export function KvButton({
  children,
  onClick,
  variant = "primary",
  className,
  disabled,
  type = "button",
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "ghost" | "gold" | "outline";
  className?: string;
  disabled?: boolean;
  type?: "button" | "submit";
}) {
  const styles = {
    primary: "grad-cta text-primary-foreground glow",
    gold: "grad-gold text-primary-foreground",
    ghost: "bg-secondary text-secondary-foreground",
    outline: "border border-border bg-transparent text-foreground",
  }[variant];

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "press inline-flex h-12 w-full items-center justify-center gap-2 rounded-2xl px-5 font-display text-sm font-bold tracking-wide disabled:opacity-50",
        styles,
        className,
      )}
    >
      {children}
    </button>
  );
}

export function Avatar({
  initials,
  size = 44,
  ring,
}: {
  initials: string;
  size?: number;
  ring?: boolean;
}) {
  return (
    <div
      className={cn(
        "grad-hero flex shrink-0 items-center justify-center rounded-2xl font-display font-bold text-foreground",
        ring && "ring-2 ring-cyan/70",
      )}
      style={{ width: size, height: size, fontSize: size * 0.34 }}
    >
      {initials}
    </div>
  );
}

export function Stat({
  label,
  value,
  accent,
}: {
  label: string;
  value: ReactNode;
  accent?: "cyan" | "violet" | "gold" | "success";
}) {
  const color = {
    cyan: "text-cyan",
    violet: "text-violet",
    gold: "text-gold",
    success: "text-success",
  }[accent ?? "cyan"];
  return (
    <div className="min-w-0 rounded-2xl bg-surface/60 p-3">
      <p className="truncate text-[11px] tracking-wide text-muted-foreground uppercase">{label}</p>
      <p className={cn("truncate font-display text-xl font-extrabold", color)}>{value}</p>
    </div>
  );
}

export function RankBadge({ rank }: { rank: number }) {
  if (rank === 1)
    return (
      <span className="grad-gold flex size-8 items-center justify-center rounded-xl text-primary-foreground">
        <Trophy className="size-4" />
      </span>
    );
  if (rank === 2)
    return (
      <span className="flex size-8 items-center justify-center rounded-xl bg-silver/25 text-silver">
        <Medal className="size-4" />
      </span>
    );
  if (rank === 3)
    return (
      <span className="flex size-8 items-center justify-center rounded-xl bg-bronze/25 text-bronze">
        <Award className="size-4" />
      </span>
    );
  return (
    <span className="flex size-8 items-center justify-center rounded-xl bg-surface-2 font-display text-xs font-bold text-muted-foreground">
      {rank}
    </span>
  );
}

export function StatusPill({ status }: { status: string }) {
  const map: Record<string, string> = {
    Verified: "bg-success/15 text-success",
    Pending: "bg-warning/15 text-warning",
    Rejected: "bg-destructive/15 text-destructive",
  };
  return (
    <span
      className={cn(
        "rounded-full px-2.5 py-1 text-[11px] font-semibold",
        map[status] ?? "bg-surface-2 text-muted-foreground",
      )}
    >
      {status}
    </span>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn("shimmer rounded-2xl bg-surface-2/70", className)} />;
}

export function EmptyState({
  icon,
  title,
  body,
}: {
  icon: ReactNode;
  title: string;
  body: string;
}) {
  return (
    <div className="glass flex flex-col items-center rounded-3xl px-6 py-10 text-center">
      <div className="mb-3 flex size-14 items-center justify-center rounded-2xl bg-surface-2 text-cyan">
        {icon}
      </div>
      <p className="font-display font-bold">{title}</p>
      <p className="mt-1 text-sm text-muted-foreground">{body}</p>
    </div>
  );
}
