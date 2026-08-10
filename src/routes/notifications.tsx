import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import {
  CheckCircle2,
  Trophy,
  TrendingUp,
  Megaphone,
  Mail,
  CreditCard,
} from "lucide-react";
import { GlassCard, PageHeader } from "@/components/kv/primitives";
import { useAppStore } from "@/lib/store";

export const Route = createFileRoute("/notifications")({
  head: () => ({
    meta: [
      { title: "Notifications — KickVerse" },
      {
        name: "description",
        content:
          "Payment confirmations, match verifications, leaderboard movement, prizes and league invitations.",
      },
      { property: "og:title", content: "Notifications — KickVerse" },
      { property: "og:description", content: "Everything happening in your KickVerse season." },
    ],
  }),
  component: Notifications,
});

const meta = {
  payment: { icon: CreditCard, tone: "bg-cyan/15 text-cyan" },
  verified: { icon: CheckCircle2, tone: "bg-success/15 text-success" },
  rank: { icon: TrendingUp, tone: "bg-violet/15 text-violet" },
  prize: { icon: Trophy, tone: "bg-gold/15 text-gold" },
  invite: { icon: Mail, tone: "bg-electric/15 text-electric" },
  announce: { icon: Megaphone, tone: "bg-surface-2 text-muted-foreground" },
};

function Notifications() {
  const { state, dispatch } = useAppStore();

  useEffect(() => {
    dispatch({ type: "MARK_NOTIFS_READ" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="space-y-4">
      <PageHeader title="Notifications" subtitle="Your league activity in one place." />
      <div className="space-y-2">
        {state.notifications.map((n, i) => {
          const m = meta[n.type as keyof typeof meta] ?? meta.announce;
          const Icon = m.icon;
          return (
            <GlassCard key={n.id} delay={i * 45} className="flex gap-3 p-3.5">
              <span className={`flex size-11 shrink-0 items-center justify-center rounded-2xl ${m.tone}`}>
                <Icon className="size-5" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate font-display text-sm font-bold">{n.title}</p>
                  <span className="shrink-0 text-[10px] text-muted-foreground">{n.time}</span>
                </div>
                <p className="mt-0.5 text-xs text-muted-foreground">{n.body}</p>
              </div>
            </GlassCard>
          );
        })}
      </div>
    </div>
  );
}
