import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Loader2, Swords, ImageUp, Check, ShieldCheck } from "lucide-react";
import { GlassCard, KvButton, PageHeader, Avatar } from "@/components/kv/primitives";
import { useAppStore } from "@/lib/store";
import { national } from "@/lib/kickverse-data";

export const Route = createFileRoute("/match")({
  head: () => ({ meta: [{ title: "Play Match — KickVerse" }] }),
  component: Match,
});

type Stage = "searching" | "found" | "score" | "uploading" | "done";

function pickOpponent(you: string) {
  const pool = national.filter((p) => p.username !== you);
  return pool[Math.floor(Math.random() * pool.length)]?.username ?? "RiftValleyRaider";
}

function Match() {
  const { state, dispatch } = useAppStore();
  const navigate = useNavigate();
  const [stage, setStage] = useState<Stage>(state.activeMatch ? "found" : "searching");
  const [progress, setProgress] = useState(0);
  const [yourScore, setYourScore] = useState(2);
  const [oppScore, setOppScore] = useState(1);
  const startedRef = useRef(false);

  useEffect(() => {
    if (stage !== "searching" || startedRef.current) return;
    startedRef.current = true;
    const timeout = setTimeout(() => {
      const opponent = pickOpponent(state.you.username);
      dispatch({ type: "START_MATCHMAKING_FOUND", opponent });
      setStage("found");
    }, 1800);
    return () => clearTimeout(timeout);
  }, [stage, dispatch, state.you.username]);

  useEffect(() => {
    if (stage !== "uploading") return;
    setProgress(0);
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          return 100;
        }
        return p + 8;
      });
    }, 90);
    return () => clearInterval(interval);
  }, [stage]);

  useEffect(() => {
    if (progress === 100 && stage === "uploading") {
      const result = yourScore > oppScore ? "W" : yourScore === oppScore ? "D" : "L";
      dispatch({ type: "SUBMIT_RESULT", score: `${yourScore}-${oppScore}`, result });
      const t = setTimeout(() => setStage("done"), 400);
      return () => clearTimeout(t);
    }
  }, [progress, stage, dispatch, yourScore, oppScore]);

  const cancel = () => {
    dispatch({ type: "CANCEL_MATCH" });
    navigate({ to: "/national" });
  };

  return (
    <div className="space-y-5">
      <PageHeader title="Play Match" subtitle="National League — ranked matchmaking" />

      {stage === "searching" && (
        <GlassCard className="flex flex-col items-center gap-4 py-14 text-center">
          <Loader2 className="size-10 animate-spin text-cyan" />
          <div>
            <p className="font-display text-lg font-bold">Finding an opponent…</p>
            <p className="mt-1 text-sm text-muted-foreground">Matching you with an eligible player in your league.</p>
          </div>
          <button onClick={cancel} className="press mt-2 text-xs font-semibold text-muted-foreground underline">
            Cancel
          </button>
        </GlassCard>
      )}

      {stage === "found" && state.activeMatch && (
        <GlassCard className="space-y-5 p-6 text-center">
          <p className="text-[11px] tracking-[0.2em] text-muted-foreground uppercase">Opponent Found</p>
          <div className="flex items-center justify-center gap-6">
            <div className="flex flex-col items-center gap-2">
              <Avatar initials={state.you.initials} size={56} ring />
              <p className="text-xs font-semibold">{state.you.username}</p>
            </div>
            <Swords className="size-6 text-gold" />
            <div className="flex flex-col items-center gap-2">
              <Avatar initials={state.activeMatch.opponent.slice(0, 2).toUpperCase()} size={56} />
              <p className="text-xs font-semibold">{state.activeMatch.opponent}</p>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">
            Play this match in eFootball now, then come back and submit your result.
          </p>
          <KvButton onClick={() => setStage("score")}>I've Finished the Match</KvButton>
          <button onClick={cancel} className="press text-xs font-semibold text-muted-foreground underline">
            Cancel match
          </button>
        </GlassCard>
      )}

      {stage === "score" && state.activeMatch && (
        <GlassCard className="space-y-5 p-6">
          <p className="text-center font-display text-base font-bold">Enter Full-Time Score</p>
          <div className="flex items-center justify-center gap-6">
            <ScoreStepper label={state.you.username} value={yourScore} onChange={setYourScore} />
            <span className="font-display text-2xl font-extrabold text-muted-foreground">–</span>
            <ScoreStepper label={state.activeMatch.opponent} value={oppScore} onChange={setOppScore} />
          </div>
          <KvButton onClick={() => setStage("uploading")}>
            <ImageUp className="size-4" /> Upload Screenshot & Submit
          </KvButton>
        </GlassCard>
      )}

      {stage === "uploading" && (
        <GlassCard className="flex flex-col items-center gap-4 py-14 text-center">
          <Loader2 className="size-10 animate-spin text-cyan" />
          <p className="font-display text-lg font-bold">Uploading screenshot…</p>
          <div className="h-2 w-48 overflow-hidden rounded-full bg-surface-2">
            <div className="h-full bg-cyan transition-all" style={{ width: `${progress}%` }} />
          </div>
        </GlassCard>
      )}

      {stage === "done" && (
        <GlassCard className="flex flex-col items-center gap-3 py-14 text-center">
          <div className="flex size-16 items-center justify-center rounded-full bg-success/15">
            <Check className="size-8 text-success" />
          </div>
          <p className="font-display text-lg font-bold">Result submitted</p>
          <p className="max-w-[280px] text-sm text-muted-foreground">
            An administrator will review your screenshot shortly. You'll be notified once it's verified.
          </p>
          <div className="mt-2 flex items-center gap-1.5 text-[11px] text-muted-foreground">
            <ShieldCheck className="size-3.5 text-cyan" /> Status: Pending Verification
          </div>
          <KvButton className="mt-4" onClick={() => navigate({ to: "/national" })}>
            Back to League
          </KvButton>
        </GlassCard>
      )}
    </div>
  );
}

function ScoreStepper({ label, value, onChange }: { label: string; value: number; onChange: (v: number) => void }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <p className="max-w-[80px] truncate text-[11px] font-semibold text-muted-foreground">{label}</p>
      <div className="flex items-center gap-2">
        <button
          onClick={() => onChange(Math.max(0, value - 1))}
          className="press flex size-8 items-center justify-center rounded-xl bg-surface-2 font-bold"
        >
          −
        </button>
        <span className="w-8 text-center font-display text-2xl font-extrabold">{value}</span>
        <button
          onClick={() => onChange(Math.min(20, value + 1))}
          className="press flex size-8 items-center justify-center rounded-xl bg-surface-2 font-bold"
        >
          +
        </button>
      </div>
    </div>
  );
}
