import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, Users, Coins, Building2, Plus, X } from "lucide-react";
import { EmptyState, GlassCard, KvButton, PageHeader } from "@/components/kv/primitives";
import { PaymentSheet } from "@/components/kv/PaymentSheet";
import { type League } from "@/lib/kickverse-data";
import { useAppStore } from "@/lib/store";

export const Route = createFileRoute("/institutions")({
  head: () => ({
    meta: [
      { title: "Institutional Leagues — KickVerse" },
      {
        name: "description",
        content:
          "Browse and join private KickVerse leagues run by universities, companies, churches and gaming clubs across Kenya.",
      },
      { property: "og:title", content: "Institutional Leagues — KickVerse" },
      {
        property: "og:description",
        content: "Private competitions for universities, companies, clubs and schools.",
      },
    ],
  }),
  component: Institutions,
});

const filters = ["All", "University", "Company", "Church", "Club"];

function Institutions() {
  const { state, dispatch } = useAppStore();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const [target, setTarget] = useState<League | null>(null);
  const [creating, setCreating] = useState(false);

  const list = useMemo(
    () =>
      state.leagues.filter(
        (l) =>
          (filter === "All" || l.type === filter) &&
          l.name.toLowerCase().includes(query.toLowerCase()),
      ),
    [state.leagues, query, filter],
  );

  return (
    <div className="space-y-5">
      <PageHeader
        title="Institutional Leagues"
        subtitle="Private competitions hosted by organizations."
      />

      <button
        onClick={() => setCreating(true)}
        className="press glass flex w-full items-center justify-center gap-2 rounded-2xl py-3 text-sm font-semibold text-cyan"
      >
        <Plus className="size-4" /> Create a League (Organizer)
      </button>

      <div className="animate-rise glass flex items-center gap-2 rounded-2xl px-4">
        <Search className="size-4 text-muted-foreground" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search leagues"
          className="h-12 w-full bg-transparent text-base outline-none placeholder:text-muted-foreground"
        />
      </div>

      <div className="animate-rise flex gap-2 overflow-x-auto pb-1">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`press shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
              filter === f
                ? "grad-cta text-primary-foreground"
                : "bg-surface/70 text-muted-foreground"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {list.length === 0 ? (
        <EmptyState
          icon={<Building2 className="size-6" />}
          title="No leagues found"
          body="Try a different search or filter."
        />
      ) : (
        <div className="space-y-3">
          {list.map((l, i) => {
            const isJoined = !!l.joined;
            return (
              <GlassCard key={l.id} delay={i * 45}>
                <div className="flex items-center gap-3">
                  <span className="grad-hero flex size-12 items-center justify-center rounded-2xl font-display text-sm font-extrabold">
                    {l.short}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-display text-base font-extrabold">{l.name}</p>
                    <p className="text-[11px] text-muted-foreground">{l.type} league</p>
                  </div>
                  {isJoined ? (
                    <span className="rounded-full bg-success/15 px-3 py-1 text-[11px] font-semibold text-success">
                      Joined
                    </span>
                  ) : null}
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  <div className="rounded-2xl bg-surface/60 p-2.5">
                    <p className="flex items-center gap-1 text-[10px] text-muted-foreground uppercase">
                      <Users className="size-3" /> Players
                    </p>
                    <p className="font-display text-sm font-extrabold">{l.players}</p>
                  </div>
                  <div className="rounded-2xl bg-surface/60 p-2.5">
                    <p className="flex items-center gap-1 text-[10px] text-muted-foreground uppercase">
                      <Coins className="size-3" /> Pool
                    </p>
                    <p className="font-display text-sm font-extrabold text-gold">
                      {l.pool.toLocaleString()}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-surface/60 p-2.5">
                    <p className="text-[10px] text-muted-foreground uppercase">Entry</p>
                    <p className="font-display text-sm font-extrabold text-cyan">KES {l.fee}</p>
                  </div>
                </div>
                {!isJoined ? (
                  <KvButton className="mt-3" onClick={() => setTarget(l)}>
                    Join League
                  </KvButton>
                ) : null}
              </GlassCard>
            );
          })}
        </div>
      )}

      <PaymentSheet
        open={!!target}
        onClose={() => setTarget(null)}
        title={`Join ${target?.name ?? ""}`}
        subtitle="Entry fee and rules are set by the organizer."
        amount={target?.fee ?? 0}
        successTitle="League joined"
        successBody="You'll be drawn into a group before the next matchday."
        onSuccess={() => target && dispatch({ type: "JOIN_LEAGUE", leagueId: target.id })}
      />

      <CreateLeagueSheet open={creating} onClose={() => setCreating(false)} />
    </div>
  );
}

function CreateLeagueSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { dispatch } = useAppStore();
  const [name, setName] = useState("");
  const [type, setType] = useState<League["type"]>("University");
  const [fee, setFee] = useState(100);
  const [maxPlayers, setMaxPlayers] = useState(64);
  const [duration, setDuration] = useState("4 weeks");
  const [rules, setRules] = useState("");

  if (!open) return null;

  const canCreate = name.trim().length >= 3 && fee > 0 && maxPlayers > 0;

  const create = () => {
    if (!canCreate) return;
    const short = name
      .split(/\s+/)
      .map((w) => w[0])
      .join("")
      .slice(0, 4)
      .toUpperCase();
    dispatch({
      type: "CREATE_LEAGUE",
      league: {
        id: `l${Date.now()}`,
        name,
        short,
        players: 1,
        pool: fee,
        fee,
        type,
        joined: true,
      },
    });
    setName("");
    setRules("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center">
      <div className="absolute inset-0 bg-background/70 backdrop-blur-sm" onClick={onClose} />
      <div className="glass animate-rise relative mx-3 mb-3 max-h-[85vh] w-full max-w-[494px] overflow-y-auto rounded-4xl p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
        <button
          onClick={onClose}
          className="press absolute top-5 right-5 rounded-xl bg-surface-2 p-2 text-muted-foreground"
          aria-label="Close"
        >
          <X className="size-4" />
        </button>
        <h3 className="font-display text-xl font-extrabold">Create a League</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          KickVerse handles payments, leaderboards, verification and prize payouts.
        </p>

        <div className="mt-4 space-y-3">
          <Field label="League Name" value={name} onChange={setName} placeholder="e.g. Egerton Gaming Cup" />

          <label className="block">
            <span className="mb-1 block text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
              Type
            </span>
            <div className="flex flex-wrap gap-2">
              {(["University", "Company", "Church", "Club"] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setType(t)}
                  className={`press rounded-full px-3 py-1.5 text-xs font-semibold ${
                    type === t ? "grad-cta text-primary-foreground" : "bg-surface-2 text-muted-foreground"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </label>

          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="mb-1 block text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
                Entry Fee (KES)
              </span>
              <input
                type="number"
                value={fee}
                onChange={(e) => setFee(Number(e.target.value) || 0)}
                className="h-11 w-full rounded-2xl border border-border bg-surface/60 px-3 text-base outline-none focus:border-cyan/60"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
                Max Players
              </span>
              <input
                type="number"
                value={maxPlayers}
                onChange={(e) => setMaxPlayers(Number(e.target.value) || 0)}
                className="h-11 w-full rounded-2xl border border-border bg-surface/60 px-3 text-base outline-none focus:border-cyan/60"
              />
            </label>
          </div>

          <Field label="Duration" value={duration} onChange={setDuration} placeholder="e.g. 4 weeks" />

          <label className="block">
            <span className="mb-1 block text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
              Rules (optional)
            </span>
            <textarea
              value={rules}
              onChange={(e) => setRules(e.target.value)}
              rows={3}
              placeholder="Fair play, match format, tiebreakers…"
              className="w-full rounded-2xl border border-border bg-surface/60 px-3 py-2 text-base outline-none focus:border-cyan/60"
            />
          </label>

          <KvButton onClick={create} disabled={!canCreate}>
            Publish League
          </KvButton>
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
        {label}
      </span>
      <input
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="h-11 w-full rounded-2xl border border-border bg-surface/60 px-3 text-base outline-none focus:border-cyan/60"
      />
    </label>
  );
}
