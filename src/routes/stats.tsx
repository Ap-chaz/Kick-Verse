import { createFileRoute } from "@tanstack/react-router";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from "recharts";
import { GlassCard, PageHeader, SectionTitle, Stat, StatusPill } from "@/components/kv/primitives";
import { formSequence, pointsHistory } from "@/lib/kickverse-data";
import { useAppStore } from "@/lib/store";

export const Route = createFileRoute("/stats")({
  head: () => ({
    meta: [
      { title: "Statistics — KickVerse" },
      {
        name: "description",
        content:
          "Animated KickVerse performance charts: win rate, goal difference, points history, form and match results.",
      },
      { property: "og:title", content: "Statistics — KickVerse" },
      { property: "og:description", content: "Deep performance insight for your KickVerse season." },
    ],
  }),
  component: Stats,
});

function Stats() {
  const { state } = useAppStore();
  const { you, matchHistory } = state;
  const winRate = you.played > 0 ? Math.round((you.wins / you.played) * 100) : 0;
  const gd = you.goals - 98;

  return (
    <div className="space-y-5">
      <PageHeader title="Statistics" subtitle="Your season, measured." />

      <GlassCard className="flex items-center gap-5">
        <div className="relative size-28 shrink-0">
          <svg viewBox="0 0 100 100" className="size-full -rotate-90">
            <circle cx="50" cy="50" r="42" fill="none" stroke="var(--surface-2)" strokeWidth="10" />
            <circle
              cx="50"
              cy="50"
              r="42"
              fill="none"
              stroke="var(--cyan)"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={264}
              strokeDashoffset={264 - (264 * winRate) / 100}
              className="animate-draw"
              style={{ ["--dash" as string]: "264" }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-display text-2xl font-extrabold text-gradient">{winRate}%</span>
            <span className="text-[10px] text-muted-foreground uppercase">Win rate</span>
          </div>
        </div>
        <div className="grid flex-1 grid-cols-2 gap-2">
          <Stat label="Goal Diff" value={`+${gd}`} accent="success" />
          <Stat label="Goals" value={you.goals} accent="gold" />
          <Stat label="Wins" value={you.wins} accent="cyan" />
          <Stat label="Losses" value={you.losses} accent="violet" />
        </div>
      </GlassCard>

      <div>
        <SectionTitle title="Points History" />
        <GlassCard delay={60} className="pt-5 pr-1 pb-1">
          <div className="h-44">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={pointsHistory}>
                <defs>
                  <linearGradient id="pts" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--cyan)" stopOpacity={0.7} />
                    <stop offset="100%" stopColor="var(--cyan)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis
                  dataKey="week"
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
                />
                <Tooltip
                  contentStyle={{
                    background: "var(--popover)",
                    border: "1px solid var(--border)",
                    borderRadius: 16,
                    color: "var(--foreground)",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="points"
                  stroke="var(--cyan)"
                  strokeWidth={3}
                  fill="url(#pts)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </div>

      <div>
        <SectionTitle title="Weekly Goals" />
        <GlassCard delay={90} className="pt-5 pr-1 pb-1">
          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={pointsHistory}>
                <XAxis
                  dataKey="week"
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: "var(--muted-foreground)", fontSize: 11 }}
                />
                <Tooltip
                  cursor={{ fill: "var(--surface-2)" }}
                  contentStyle={{
                    background: "var(--popover)",
                    border: "1px solid var(--border)",
                    borderRadius: 16,
                    color: "var(--foreground)",
                  }}
                />
                <Bar dataKey="goals" fill="var(--violet)" radius={[10, 10, 4, 4]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </div>

      <GlassCard delay={120}>
        <SectionTitle title="Recent Form" />
        <div className="flex gap-2">
          {formSequence.map((f, i) => (
            <span
              key={i}
              className={`animate-pop flex size-9 items-center justify-center rounded-xl font-display text-sm font-extrabold ${
                f === "W"
                  ? "bg-success/20 text-success"
                  : f === "D"
                    ? "bg-warning/20 text-warning"
                    : "bg-destructive/20 text-destructive"
              }`}
              style={{ animationDelay: `${i * 60}ms` }}
            >
              {f}
            </span>
          ))}
        </div>
        <div className="mt-4 rounded-2xl bg-surface/60 p-3">
          <p className="text-[11px] text-muted-foreground uppercase">Most Used Formation</p>
          <p className="font-display text-xl font-extrabold text-gradient">4-2-3-1</p>
        </div>
      </GlassCard>

      <div>
        <SectionTitle title="Match History" />
        <GlassCard className="space-y-2 p-3" delay={150}>
          {matchHistory.map((m, i) => (
            <div
              key={m.id}
              className="animate-rise flex items-center gap-3 rounded-2xl bg-surface/50 px-3 py-3"
              style={{ animationDelay: `${i * 50}ms` }}
            >
              <span
                className={`flex size-9 items-center justify-center rounded-xl font-display text-sm font-extrabold ${
                  m.result === "W"
                    ? "bg-success/20 text-success"
                    : m.result === "D"
                      ? "bg-warning/20 text-warning"
                      : "bg-destructive/20 text-destructive"
                }`}
              >
                {m.result}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate font-display text-sm font-bold">vs {m.opponent}</p>
                <p className="text-[11px] text-muted-foreground">Final {m.score}</p>
              </div>
              <StatusPill status={m.status} />
            </div>
          ))}
        </GlassCard>
      </div>
    </div>
  );
}
