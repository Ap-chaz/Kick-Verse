import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, Trophy, Gift } from "lucide-react";
import { GlassCard, PageHeader, Avatar } from "@/components/kv/primitives";
import { PlayerRow } from "@/components/kv/PlayerRow";
import { useAppStore } from "@/lib/store";

export const Route = createFileRoute("/leaderboard")({
  head: () => ({
    meta: [
      { title: "Leaderboards — KickVerse" },
      {
        name: "description",
        content:
          "Track your group standings and the national KickVerse leaderboard ranking every player in Kenya.",
      },
      { property: "og:title", content: "Leaderboards — KickVerse" },
      {
        property: "og:description",
        content: "Group of six standings plus the full national ranking.",
      },
    ],
  }),
  component: Leaderboard,
});

function Leaderboard() {
  const { state } = useAppStore();
  const { you, group, national } = state;
  const [tab, setTab] = useState<"group" | "national">("group");
  const [query, setQuery] = useState("");

  const filtered = useMemo(
    () => national.filter((p) => p.username.toLowerCase().includes(query.toLowerCase())),
    [national, query],
  );
  const podium = national.slice(0, 3);

  return (
    <div className="space-y-5">
      <PageHeader title="Leaderboards" subtitle="Every point counts this week." />

      <div className="animate-rise glass grid grid-cols-2 gap-1 rounded-2xl p-1">
        {(["group", "national"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`press rounded-xl py-3 font-display text-sm font-bold capitalize transition-all ${
              tab === t ? "grad-cta text-primary-foreground" : "text-muted-foreground"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === "group" ? (
        <>
          <GlassCard className="flex flex-col items-center py-6 text-center">
            <Trophy className="animate-float size-14 text-gold" />
            <p className="mt-3 text-[11px] tracking-[0.2em] text-muted-foreground uppercase">
              Your Position
            </p>
            <p className="font-display text-4xl font-extrabold text-gradient">
              {state.joinedNational ? `${you.groupRank}${ordinal(you.groupRank)}` : "—"}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">Group C-143 · {you.points} pts</p>
            <div className="grad-gold mt-4 rounded-2xl px-5 py-2 font-display text-sm font-extrabold text-primary-foreground">
              Winner Receives KES 200
            </div>
          </GlassCard>

          <GlassCard className="space-y-2 p-3" delay={60}>
            {group.map((p, i) => (
              <PlayerRow key={p.id} player={p.username === you.username ? { ...p, isYou: true } : p} index={i} />
            ))}
          </GlassCard>
        </>
      ) : (
        <>
          <GlassCard className="pb-5">
            <p className="mb-4 text-center text-[11px] tracking-[0.2em] text-muted-foreground uppercase">
              Top Players in Kenya
            </p>
            <div className="flex items-end justify-center gap-3">
              {[podium[1], podium[0], podium[2]].map((p, idx) => {
                if (!p) return null;
                const heights = ["h-16", "h-24", "h-12"];
                const colors = ["bg-silver/25", "grad-gold", "bg-bronze/30"];
                return (
                  <div key={p.id} className="flex w-1/3 flex-col items-center">
                    <Avatar initials={p.initials} size={idx === 1 ? 54 : 44} ring={idx === 1} />
                    <p className="mt-2 max-w-full truncate text-xs font-semibold">{p.username}</p>
                    <p className="text-[11px] text-cyan">{p.points} pts</p>
                    <div
                      className={`animate-rise mt-2 flex w-full items-center justify-center rounded-t-2xl ${heights[idx]} ${colors[idx]}`}
                    >
                      <span className="font-display text-lg font-extrabold">{p.rank}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </GlassCard>

          <GlassCard className="flex items-center gap-3 bg-violet/10" delay={60}>
            <span className="flex size-11 items-center justify-center rounded-2xl bg-violet/20 text-violet">
              <Gift className="size-5" />
            </span>
            <div>
              <p className="font-display text-sm font-extrabold">Sponsor Rewards</p>
              <p className="text-xs text-muted-foreground">
                Top 3 nationally receive gear from Velocity Gear.
              </p>
            </div>
          </GlassCard>

          <GlassCard className="flex items-center justify-between" delay={90}>
            <div>
              <p className="text-[11px] text-muted-foreground uppercase">Your National Rank</p>
              <p className="font-display text-2xl font-extrabold text-gradient">
                {state.joinedNational ? `#${you.nationalRank}` : "—"}
              </p>
            </div>
            <span className="rounded-full bg-success/15 px-3 py-1 text-xs font-semibold text-success">
              ▲ 12 this week
            </span>
          </GlassCard>

          <div className="glass flex items-center gap-2 rounded-2xl px-4">
            <Search className="size-4 text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search players"
              className="h-12 w-full bg-transparent text-base outline-none placeholder:text-muted-foreground"
            />
          </div>

          <GlassCard className="space-y-2 p-3" delay={120}>
            {filtered.map((p, i) => (
              <PlayerRow key={p.id} player={p.username === you.username ? { ...p, isYou: true } : p} index={i} />
            ))}
          </GlassCard>
        </>
      )}
    </div>
  );
}

function ordinal(n: number) {
  if (n % 10 === 1 && n % 100 !== 11) return "st";
  if (n % 10 === 2 && n % 100 !== 12) return "nd";
  if (n % 10 === 3 && n % 100 !== 13) return "rd";
  return "th";
}
