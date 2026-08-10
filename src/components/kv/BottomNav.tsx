import { Link } from "@tanstack/react-router";
import { Home, Swords, Building2, Trophy, User } from "lucide-react";

const items = [
  { to: "/", label: "Home", icon: Home },
  { to: "/national", label: "League", icon: Swords },
  { to: "/institutions", label: "Institutions", icon: Building2 },
  { to: "/leaderboard", label: "Ranks", icon: Trophy },
  { to: "/profile", label: "Profile", icon: User },
] as const;

export function BottomNav() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 mx-auto max-w-[520px] px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
      <div className="glass flex items-center justify-between rounded-3xl px-2 py-2">
        {items.map(({ to, label, icon: Icon }) => (
          <Link
            key={to}
            to={to}
            activeOptions={{ exact: to === "/" }}
            className="press group flex flex-1 flex-col items-center gap-1 rounded-2xl py-2 text-muted-foreground transition-colors data-[status=active]:text-cyan"
          >
            <span className="flex size-9 items-center justify-center rounded-xl transition-all group-data-[status=active]:bg-cyan/12 group-data-[status=active]:shadow-[0_0_20px_-6px_var(--cyan)]">
              <Icon className="size-[18px]" />
            </span>
            <span className="text-[10px] font-semibold tracking-wide">{label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
