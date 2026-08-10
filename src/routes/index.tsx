import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import {
  Bell,
  Wallet,
  Zap,
  Trophy,
  ChevronRight,
  Flame,
  Megaphone,
  BarChart3,
  ShieldCheck,
} from "lucide-react";
import {
  Avatar,
  GlassCard,
  KvButton,
  SectionTitle,
  Stat,
} from "@/components/kv/primitives";
import { PaymentSheet } from "@/components/kv/PaymentSheet";
import { announcements } from "@/lib/kickverse-data";
import { useAppStore } from "@/lib/store";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "KickVerse — Connect. Compete. Conquer." },
      {
        name: "description",
        content:
          "Your KickVerse home: weekly National League progress, remaining matches, group rank and prizes.",
      },
      { property: "og:title", content: "KickVerse — Connect. Compete. Conquer." },
      {
        property: "og:description",
        content: "Your KickVerse home: weekly National League progress, remaining matches, group rank and prizes.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  const { state, dispatch } = useAppStore();
  const navigate = useNavigate();
  const [sheet, setSheet] = useState(false);
  const { you } = state;
  const remaining = you.matchesRemaining;
  const pct = state.joinedNational ? (remaining / you.matchesTotal) * 100 : 0;
  const winRate = you.played > 0 ? Math.round((you.wins / you.played) * 100) : 0;
  const unread = state.notifications.filter((n) => !n.read).length;

  return (
    <div className="space-y-5">
      <div className="animate-rise flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Avatar initials={you.initials} size={46} ring />
          <div>
            <p className="text-[11px] tracking-wider text-muted-foreground uppercase">
              Welcome back
            </p>
            <p className="font-display text-lg leading-tight font-extrabold">{you.username}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Link
            to="/wallet"
            className="press glass flex size-11 items-center justify-center rounded-2xl text-cyan"
            aria-label="Wallet"
          >
            <Wallet className="size-[18px]" />
          </Link>
          <Link
            to="/notifications"
            className="press glass relative flex size-11 items-center justify-center rounded-2xl text-cyan"
            aria-label="Notifications"
          >
            <Bell className="size-[18px]" />
            {unread > 0 ? (
              <span className="absolute top-2.5 right-2.5 size-2 rounded-full bg-destructive" />
            ) : null}
          </Link>
        </div>
      </div>

      <GlassCard className="grad-hero relative overflow-hidden p-5" delay={40}>
        <div className="absolute -top-16 -right-10 size-44 rounded-full bg-cyan/25 blur-3xl" />
        <p className="text-[11px] font-semibold tracking-[0.2em] uppercase opacity-80">
          Week {state.currentWeek} · National League
        </p>
        <h1 className="mt-2 font-display text-2xl leading-tight font-extrabold">
          Connect. Compete.
          <br />
          Conquer.
        </h1>
        <div className="mt-4 flex items-center gap-3">
          <div className="rounded-2xl bg-background/35 px-3 py-2 backdrop-blur-md">
            <p className="text-[10px] uppercase opacity-80">National</p>
            <p className="font-display text-lg font-extrabold">
              {state.joinedNational ? `#${you.nationalRank}` : "—"}
            </p>
          </div>
          <div className="rounded-2xl bg-background/35 px-3 py-2 backdrop-blur-md">
            <p className="text-[10px] uppercase opacity-80">Group</p>
            <p className="font-display text-lg font-extrabold">
              {state.joinedNational ? `${you.groupRank}${ordinal(you.groupRank)}` : "—"}
            </p>
          </div>
          <div className="rounded-2xl bg-background/35 px-3 py-2 backdrop-blur-md">
            <p className="text-[10px] uppercase opacity-80">Points</p>
            <p className="font-display text-lg font-extrabold">{you.points}</p>
          </div>
        </div>
      </GlassCard>

      <GlassCard delay={80}>
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[11px] tracking-wider text-muted-foreground uppercase">
              Remaining Matches
            </p>
            <p className="font-display text-3xl font-extrabold">
              <span className="text-gradient">{state.joinedNational ? remaining : 0}</span>
              <span className="text-muted-foreground"> / {you.matchesTotal}</span>
            </p>
          </div>
          <span className="flex items-center gap-1 rounded-full bg-success/15 px-3 py-1 text-xs font-semibold text-success">
            <Flame className="size-3.5" /> On streak
          </span>
        </div>
        <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-surface-2">
          <div
            className="grad-cta h-full rounded-full transition-all duration-700"
            style={{ width: `${pct}%` }}
          />
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <KvButton
            onClick={() => navigate({ to: state.joinedNational ? "/match" : "/national" })}
          >
            <Zap className="size-4" /> {state.joinedNational ? "Play Match" : "Join League"}
          </KvButton>
          <Link to="/national" className="w-full">
            <KvButton variant="ghost">
              <ShieldCheck className="size-4" /> View League
            </KvButton>
          </Link>
        </div>
      </GlassCard>

      {state.joinedNational && remaining === 0 ? (
        <GlassCard className="animate-float border-cyan/30 glow" delay={100}>
          <p className="font-display text-base font-extrabold">You've used all your matches.</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Buy 2 extra matches and keep climbing.
          </p>
          <div className="mt-4 flex items-center justify-between">
            <p className="font-display text-2xl font-extrabold text-gradient">KES 10</p>
            <button
              onClick={() => setSheet(true)}
              className="grad-cta press rounded-2xl px-6 py-3 font-display text-sm font-bold text-primary-foreground"
            >
              Buy Now
            </button>
          </div>
        </GlassCard>
      ) : null}

      <GlassCard className="grad-gold text-primary-foreground" delay={120}>
        <div className="flex items-center gap-3">
          <Trophy className="size-8" />
          <div>
            <p className="font-display text-base font-extrabold">Weekly Prize Pool</p>
            <p className="text-sm opacity-80">
              Win your group of six and take home KES 200
            </p>
          </div>
        </div>
      </GlassCard>

      <div>
        <SectionTitle
          title="Your League"
          action={
            <Link to="/national" className="flex items-center text-xs font-semibold text-cyan">
              View <ChevronRight className="size-3.5" />
            </Link>
          }
        />
        <GlassCard delay={140}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] text-muted-foreground uppercase">Your League Group</p>
              <p className="font-display text-xl font-extrabold">
                {state.joinedNational ? "Group C-143" : "Not Joined"}
              </p>
            </div>
            <span className="rounded-full bg-cyan/15 px-3 py-1 text-xs font-semibold text-cyan">
              {state.joinedNational ? "Active" : "Join to play"}
            </span>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            <Stat label="Members" value="6" />
            <Stat
              label="Your Rank"
              value={state.joinedNational ? `${you.groupRank}${ordinal(you.groupRank)}` : "—"}
              accent="violet"
            />
            <Stat label="Points" value={you.points} accent="gold" />
          </div>
        </GlassCard>
      </div>

      <div>
        <SectionTitle
          title="Statistics"
          action={
            <Link to="/stats" className="flex items-center text-xs font-semibold text-cyan">
              Details <ChevronRight className="size-3.5" />
            </Link>
          }
        />
        <GlassCard delay={160}>
          <div className="grid grid-cols-4 gap-2">
            <Stat label="Played" value={you.played} />
            <Stat label="Wins" value={you.wins} accent="success" />
            <Stat label="Goals" value={you.goals} accent="violet" />
            <Stat label="Win %" value={`${winRate}`} accent="gold" />
          </div>
          <Link
            to="/stats"
            className="press mt-3 flex items-center justify-center gap-2 rounded-2xl bg-surface/60 py-3 text-sm font-semibold text-cyan"
          >
            <BarChart3 className="size-4" /> Open full statistics
          </Link>
        </GlassCard>
      </div>

      <div>
        <SectionTitle title="Latest Announcements" />
        <div className="space-y-2">
          {announcements.map((a, i) => (
            <GlassCard key={a.id} delay={180 + i * 40} className="flex gap-3 p-3.5">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-violet/15 text-violet">
                <Megaphone className="size-4" />
              </span>
              <div className="min-w-0">
                <p className="font-display text-sm font-bold">{a.title}</p>
                <p className="text-xs text-muted-foreground">{a.body}</p>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>

      <GlassCard delay={260} className="flex items-center justify-between bg-surface/70">
        <div>
          <p className="text-[10px] tracking-[0.2em] text-muted-foreground uppercase">
            Official Sponsor
          </p>
          <p className="font-display text-lg font-extrabold text-gradient">VELOCITY GEAR</p>
        </div>
        <span className="rounded-2xl bg-cyan/12 px-3 py-2 text-xs font-semibold text-cyan">
          Top 3 win kits
        </span>
      </GlassCard>

      <PaymentSheet
        open={sheet}
        onClose={() => setSheet(false)}
        title="Buy 2 Extra Matches"
        subtitle="Extend your week and keep pushing up the table."
        amount={10}
        successTitle="Matches added"
        successBody="2 extra matches are now in your account."
        onSuccess={() => dispatch({ type: "BUY_EXTRA_MATCHES", count: 2 })}
      />
    </div>
  );
}

function ordinal(n: number) {
  if (n % 10 === 1 && n % 100 !== 11) return "st";
  if (n % 10 === 2 && n % 100 !== 12) return "nd";
  if (n % 10 === 3 && n % 100 !== 13) return "rd";
  return "th";
}
