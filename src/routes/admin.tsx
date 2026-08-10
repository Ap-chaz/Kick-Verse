import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  ShieldCheck,
  Check,
  X,
  Users,
  Building2,
  Percent,
  BarChart3,
  Ban,
  CheckCircle2,
} from "lucide-react";
import { EmptyState, GlassCard, KvButton, PageHeader, Stat, StatusPill } from "@/components/kv/primitives";
import { useAppStore } from "@/lib/store";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin Panel — KickVerse" }] }),
  component: Admin,
});

const tabs = ["Verify", "Users", "Leagues", "Commission", "Analytics"] as const;
type Tab = (typeof tabs)[number];

function Admin() {
  const [tab, setTab] = useState<Tab>("Verify");

  return (
    <div className="space-y-5">
      <PageHeader title="Admin Panel" subtitle="Verification, users, leagues and platform config." />

      <div className="glass flex gap-1 overflow-x-auto rounded-2xl p-1">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`press shrink-0 rounded-xl px-3.5 py-2.5 font-display text-xs font-bold transition-all ${
              tab === t ? "grad-cta text-primary-foreground" : "text-muted-foreground"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === "Verify" && <VerifyTab />}
      {tab === "Users" && <UsersTab />}
      {tab === "Leagues" && <LeaguesTab />}
      {tab === "Commission" && <CommissionTab />}
      {tab === "Analytics" && <AnalyticsTab />}
    </div>
  );
}

function VerifyTab() {
  const { state, dispatch } = useAppStore();

  if (state.adminQueue.length === 0) {
    return (
      <EmptyState
        icon={<ShieldCheck className="size-6" />}
        title="Queue is clear"
        body="No screenshots waiting for verification right now."
      />
    );
  }

  return (
    <div className="space-y-3">
      {state.adminQueue.map((q, i) => (
        <GlassCard key={q.id} delay={i * 40}>
          <div className="flex items-center justify-between">
            <div className="min-w-0">
              <p className="truncate font-display text-sm font-bold">
                {q.player} <span className="text-muted-foreground">vs</span> {q.opponent}
              </p>
              <p className="text-[11px] text-muted-foreground">Submitted {q.submittedAt}</p>
            </div>
            <StatusPill status="Pending" />
          </div>
          <div className="mt-3 flex items-center justify-between rounded-2xl bg-surface/60 px-3 py-2.5">
            <span className="text-xs text-muted-foreground">Final Score</span>
            <span className="font-display text-lg font-extrabold">{q.score}</span>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <KvButton onClick={() => dispatch({ type: "ADMIN_REVIEW", queueId: q.id, outcome: "Verified" })}>
              <Check className="size-4" /> Verify
            </KvButton>
            <KvButton
              variant="outline"
              onClick={() => dispatch({ type: "ADMIN_REVIEW", queueId: q.id, outcome: "Rejected" })}
            >
              <X className="size-4" /> Reject
            </KvButton>
          </div>
        </GlassCard>
      ))}
    </div>
  );
}

function UsersTab() {
  const { state, dispatch } = useAppStore();

  return (
    <div className="space-y-3">
      <GlassCard className="flex items-center gap-3 bg-surface/60">
        <Users className="size-5 text-cyan" />
        <p className="text-xs text-muted-foreground">
          Suspend accounts suspected of duplicate registration or unfair play.
        </p>
      </GlassCard>
      {state.adminUsers.map((u, i) => (
        <GlassCard key={u.id} delay={i * 40} className="flex items-center justify-between">
          <div className="min-w-0">
            <p className="truncate font-display text-sm font-bold">{u.username}</p>
            <p className="text-[11px] text-muted-foreground">{u.institution}</p>
          </div>
          <button
            onClick={() => dispatch({ type: "SUSPEND_USER", userId: u.id })}
            className={`press flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-semibold ${
              u.status === "Active" ? "bg-surface-2 text-muted-foreground" : "bg-destructive/15 text-destructive"
            }`}
          >
            {u.status === "Active" ? <Ban className="size-3.5" /> : <CheckCircle2 className="size-3.5" />}
            {u.status === "Active" ? "Suspend" : "Suspended"}
          </button>
        </GlassCard>
      ))}
    </div>
  );
}

function LeaguesTab() {
  const { state } = useAppStore();

  return (
    <div className="space-y-3">
      <GlassCard className="flex items-center gap-3 bg-surface/60">
        <Building2 className="size-5 text-cyan" />
        <p className="text-xs text-muted-foreground">All institutional leagues currently live on KickVerse.</p>
      </GlassCard>
      {state.leagues.map((l, i) => (
        <GlassCard key={l.id} delay={i * 30} className="flex items-center justify-between">
          <div className="min-w-0">
            <p className="truncate font-display text-sm font-bold">{l.name}</p>
            <p className="text-[11px] text-muted-foreground">
              {l.type} · {l.players} players · KES {l.fee} entry
            </p>
          </div>
          <p className="font-display text-sm font-extrabold text-gold">KES {l.pool.toLocaleString()}</p>
        </GlassCard>
      ))}
    </div>
  );
}

function CommissionTab() {
  const { state, dispatch } = useAppStore();
  const [value, setValue] = useState(state.commissionPercent);

  return (
    <div className="space-y-3">
      <GlassCard>
        <p className="flex items-center gap-2 font-display text-sm font-bold">
          <Percent className="size-4 text-cyan" /> Platform Commission
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          Applied to every prize pool before payout. Currently {state.commissionPercent}%.
        </p>
        <div className="mt-4 flex items-center gap-3">
          <input
            type="range"
            min={0}
            max={50}
            value={value}
            onChange={(e) => setValue(Number(e.target.value))}
            className="w-full accent-cyan"
          />
          <span className="w-12 shrink-0 text-right font-display text-lg font-extrabold">{value}%</span>
        </div>
        <KvButton className="mt-4" onClick={() => dispatch({ type: "SET_COMMISSION", percent: value })}>
          Save Commission
        </KvButton>
      </GlassCard>

      <GlassCard delay={60}>
        <p className="font-display text-sm font-bold">Example — Group of 6 at KES 50</p>
        <div className="mt-3 grid grid-cols-3 gap-2">
          <Stat label="Pool" value="KES 300" />
          <Stat
            label="Commission"
            value={`KES ${Math.round((300 * state.commissionPercent) / 100)}`}
            accent="violet"
          />
          <Stat
            label="Winner Gets"
            value={`KES ${300 - Math.round((300 * state.commissionPercent) / 100)}`}
            accent="gold"
          />
        </div>
      </GlassCard>
    </div>
  );
}

function AnalyticsTab() {
  const { state } = useAppStore();
  const verifiedMatches = state.matchHistory.filter((m) => m.status === "Verified").length;
  const pendingReview = state.adminQueue.length;
  const totalLeagues = state.leagues.length;
  const totalPool = state.leagues.reduce((s, l) => s + l.pool, 0);

  return (
    <div className="space-y-3">
      <GlassCard className="flex items-center gap-3 bg-surface/60">
        <BarChart3 className="size-5 text-cyan" />
        <p className="text-xs text-muted-foreground">Live snapshot from current platform activity.</p>
      </GlassCard>
      <div className="grid grid-cols-2 gap-2">
        <GlassCard className="p-4"><Stat label="Verified Matches" value={verifiedMatches} accent="success" /></GlassCard>
        <GlassCard className="p-4"><Stat label="Pending Review" value={pendingReview} accent="cyan" /></GlassCard>
        <GlassCard className="p-4"><Stat label="Active Leagues" value={totalLeagues} accent="violet" /></GlassCard>
        <GlassCard className="p-4"><Stat label="Total Pool (KES)" value={totalPool.toLocaleString()} accent="gold" /></GlassCard>
      </div>
    </div>
  );
}
