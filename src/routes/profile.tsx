import { createFileRoute, Link } from "@tanstack/react-router";
import {
  BadgeCheck,
  MapPin,
  GraduationCap,
  Flame,
  Trophy,
  Shield,
  Target,
  Zap,
  Award,
  Wallet,
  BarChart3,
  Bell,
  ShieldCheck,
} from "lucide-react";
import { Avatar, GlassCard, PageHeader, SectionTitle, Stat } from "@/components/kv/primitives";
import { achievements } from "@/lib/kickverse-data";
import { useAppStore } from "@/lib/store";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "Profile — KickVerse" },
      {
        name: "description",
        content:
          "Your KickVerse player profile: record, goals, win rate, ranks, achievements and verification badge.",
      },
      { property: "og:title", content: "Profile — KickVerse" },
      { property: "og:description", content: "Your KickVerse player card and career stats." },
    ],
  }),
  component: Profile,
});

const icons = { flame: Flame, trophy: Trophy, shield: Shield, target: Target, zap: Zap, badge: Award };

function Profile() {
  const { state } = useAppStore();
  const { you, profile } = state;
  const winRate = you.played > 0 ? Math.round((you.wins / you.played) * 100) : 0;

  return (
    <div className="space-y-5">
      <PageHeader title="Profile" />

      <GlassCard className="overflow-hidden p-0">
        <div className="grad-hero relative h-28">
          <div className="absolute -right-6 -bottom-10 size-36 rounded-full bg-cyan/30 blur-3xl" />
        </div>
        <div className="-mt-9 px-4 pb-4">
          <Avatar initials={you.initials} size={72} ring />
          <div className="mt-3 flex items-center gap-2">
            <h2 className="font-display text-xl font-extrabold">{you.username}</h2>
            {you.verified ? <BadgeCheck className="size-5 text-cyan" /> : null}
          </div>
          <p className="mt-1 text-sm text-muted-foreground">{you.bio}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <span className="flex items-center gap-1 rounded-full bg-surface/70 px-3 py-1 text-xs text-muted-foreground">
              <MapPin className="size-3" /> {profile?.county || you.country}
            </span>
            <span className="flex items-center gap-1 rounded-full bg-surface/70 px-3 py-1 text-xs text-muted-foreground">
              <GraduationCap className="size-3" /> {you.institution}
            </span>
          </div>
        </div>
      </GlassCard>

      <div className="grid grid-cols-2 gap-2">
        <GlassCard className="p-3" delay={40}>
          <Stat label="National Rank" value={state.joinedNational ? `#${you.nationalRank}` : "—"} accent="cyan" />
        </GlassCard>
        <GlassCard className="p-3" delay={60}>
          <Stat
            label="Group Rank"
            value={state.joinedNational ? `${you.groupRank}${ordinal(you.groupRank)}` : "—"}
            accent="violet"
          />
        </GlassCard>
      </div>

      <GlassCard delay={80}>
        <SectionTitle title="Career" />
        <div className="grid grid-cols-3 gap-2">
          <Stat label="Played" value={you.played} />
          <Stat label="Wins" value={you.wins} accent="success" />
          <Stat label="Losses" value={you.losses} accent="violet" />
          <Stat label="Goals" value={you.goals} accent="gold" />
          <Stat label="Win Rate" value={`${winRate}%`} accent="cyan" />
          <Stat label="Points" value={you.points} accent="violet" />
        </div>
      </GlassCard>

      <div>
        <SectionTitle title="Achievements" />
        <div className="grid grid-cols-3 gap-2">
          {achievements.map((a, i) => {
            const Icon = icons[a.icon as keyof typeof icons];
            return (
              <GlassCard
                key={a.id}
                delay={100 + i * 40}
                className="flex flex-col items-center gap-2 p-3 text-center"
              >
                <span className="grad-cta flex size-11 items-center justify-center rounded-2xl text-primary-foreground">
                  <Icon className="size-5" />
                </span>
                <p className="text-[11px] leading-tight font-semibold">{a.name}</p>
              </GlassCard>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {[
          { to: "/stats", label: "Statistics", icon: BarChart3 },
          { to: "/wallet", label: "Wallet", icon: Wallet },
          { to: "/notifications", label: "Alerts", icon: Bell },
        ].map(({ to, label, icon: Icon }) => (
          <Link key={to} to={to} className="press glass flex flex-col items-center gap-2 rounded-3xl py-4">
            <Icon className="size-5 text-cyan" />
            <span className="text-[11px] font-semibold">{label}</span>
          </Link>
        ))}
      </div>

      <Link
        to="/admin"
        className="press glass flex items-center justify-between rounded-3xl px-4 py-3.5"
      >
        <span className="flex items-center gap-2 text-sm font-semibold">
          <ShieldCheck className="size-4 text-cyan" /> Administrator Panel
        </span>
        <span className="text-[11px] text-muted-foreground">Verify · Manage · Configure</span>
      </Link>
    </div>
  );
}

function ordinal(n: number) {
  if (n % 10 === 1 && n % 100 !== 11) return "st";
  if (n % 10 === 2 && n % 100 !== 12) return "nd";
  if (n % 10 === 3 && n % 100 !== 13) return "rd";
  return "th";
}
