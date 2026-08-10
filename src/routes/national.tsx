import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Trophy, Users, Ticket, ShieldCheck, ChevronRight, Swords } from "lucide-react";
import { GlassCard, KvButton, PageHeader, SectionTitle, Stat } from "@/components/kv/primitives";
import { PlayerRow } from "@/components/kv/PlayerRow";
import { PaymentSheet } from "@/components/kv/PaymentSheet";
import { useAppStore } from "@/lib/store";

export const Route = createFileRoute("/national")({
  head: () => ({
    meta: [
      { title: "National League — KickVerse" },
      {
        name: "description",
        content:
          "Join the weekly KickVerse National League for KES 50, play 20 ranked matches and win your group of six.",
      },
      { property: "og:title", content: "National League — KickVerse" },
      {
        property: "og:description",
        content: "KES 50 weekly entry. 20 ranked matches. KES 200 group prize.",
      },
    ],
  }),
  component: National,
});

function National() {
  const { state, dispatch } = useAppStore();
  const navigate = useNavigate();
  const [sheet, setSheet] = useState<"join" | "extra" | null>(null);

  const joined = state.joinedNational;
  const matchesLeft = state.you.matchesRemaining;

  return (
    <div className="space-y-5">
      <PageHeader title="National League" subtitle={`Week ${state.currentWeek} · Closes Sunday 23:59`} />

      <GlassCard className="grad-hero relative overflow-hidden p-5">
        <div className="absolute -right-8 -bottom-12 size-40 rounded-full bg-violet/30 blur-3xl" />
        <div className="flex items-start justify-between">
          <div>
            <p className="text-[11px] tracking-[0.2em] uppercase opacity-80">Entry Fee</p>
            <p className="font-display text-4xl font-extrabold">KES 50</p>
            <p className="mt-1 text-sm opacity-85">20 ranked matches · Groups of six</p>
          </div>
          <Trophy className="animate-float size-10 text-gold" />
        </div>
        <div className="mt-5 space-y-2">
          {joined ? (
            <>
              <div className="flex items-center gap-2 rounded-2xl bg-background/35 px-4 py-3 backdrop-blur-md">
                <ShieldCheck className="size-4 text-success" />
                <p className="text-sm font-semibold">You're in this week's competition</p>
              </div>
              {matchesLeft > 0 ? (
                <KvButton onClick={() => navigate({ to: "/match" })}>
                  <Swords className="size-4" /> Play Match ({matchesLeft} left)
                </KvButton>
              ) : (
                <div className="rounded-2xl bg-background/35 px-4 py-3 text-center text-sm">
                  You've completed all available matches this week.
                </div>
              )}
            </>
          ) : (
            <KvButton onClick={() => setSheet("join")}>
              <Ticket className="size-4" /> Join for KES 50
            </KvButton>
          )}
        </div>
      </GlassCard>

      <GlassCard delay={60}>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] text-muted-foreground uppercase">Your League Group</p>
            <p className="font-display text-xl font-extrabold">Group C-143</p>
          </div>
          <Link
            to="/leaderboard"
            className="flex items-center text-xs font-semibold text-cyan"
          >
            Leaderboard <ChevronRight className="size-3.5" />
          </Link>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          <Stat label="Members" value="6" />
          <Stat label="Your Rank" value={`${state.you.groupRank}${ordinal(state.you.groupRank)}`} accent="violet" />
          <Stat label="Points" value={state.you.points} accent="gold" />
        </div>
      </GlassCard>

      <div>
        <SectionTitle
          title="Group Standings"
          action={
            <span className="flex items-center gap-1 text-xs font-semibold text-gold">
              <Users className="size-3.5" /> 6 players
            </span>
          }
        />
        <GlassCard className="space-y-2 p-3" delay={80}>
          {state.group.map((p, i) => (
            <PlayerRow key={p.id} player={p.username === state.you.username ? { ...p, isYou: true } : p} index={i} />
          ))}
        </GlassCard>
      </div>

      <GlassCard className="grad-gold text-primary-foreground" delay={160}>
        <p className="text-[11px] tracking-[0.2em] uppercase opacity-80">Winner Receives</p>
        <p className="font-display text-3xl font-extrabold">KES 200</p>
        <p className="mt-1 text-sm opacity-85">Paid out every Monday to your wallet.</p>
      </GlassCard>

      <GlassCard delay={200} className="border-cyan/25">
        <p className="font-display text-base font-extrabold">Need more matches?</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Grab 2 extra ranked matches any time this week.
        </p>
        <div className="mt-4 flex items-center justify-between">
          <p className="font-display text-2xl font-extrabold text-gradient">KES 10</p>
          <button
            onClick={() => setSheet("extra")}
            className="grad-cta press rounded-2xl px-6 py-3 font-display text-sm font-bold text-primary-foreground"
          >
            Buy Now
          </button>
        </div>
      </GlassCard>

      <PaymentSheet
        open={sheet === "join"}
        onClose={() => setSheet(null)}
        title={`Join Week ${state.currentWeek}`}
        subtitle="One payment, 20 ranked matches, one group of six."
        amount={50}
        successTitle="You're in!"
        successBody={`Welcome to Week ${state.currentWeek} of the National League.`}
        onSuccess={() => dispatch({ type: "JOIN_NATIONAL" })}
      />
      <PaymentSheet
        open={sheet === "extra"}
        onClose={() => setSheet(null)}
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
