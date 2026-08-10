import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Camera, Check, ImageUp, Loader2, ShieldCheck, Swords } from "lucide-react";
import { GlassCard, KvButton, PageHeader, StatusPill } from "@/components/kv/primitives";
import { useAppStore } from "@/lib/store";

export const Route = createFileRoute("/verify")({
  head: () => ({
    meta: [
      { title: "Match Verification — KickVerse" },
      {
        name: "description",
        content:
          "Upload your full-time scoreboard screenshot to verify a KickVerse match result in seconds.",
      },
      { property: "og:title", content: "Match Verification — KickVerse" },
      { property: "og:description", content: "Screenshot-based result verification made simple." },
    ],
  }),
  component: Verify,
});

type Stage = "empty" | "uploading" | "done";

function Verify() {
  const { state } = useAppStore();
  const [stage, setStage] = useState<Stage>("empty");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (stage !== "uploading") return;
    const id = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(id);
          setStage("done");
          return 100;
        }
        return p + 8;
      });
    }, 90);
    return () => clearInterval(id);
  }, [stage]);

  const start = () => {
    setProgress(0);
    setStage("uploading");
  };

  return (
    <div className="space-y-5">
      <PageHeader title="Submit Result" subtitle="Verify your match with a screenshot." />

      <Link to="/national">
        <GlassCard className="flex items-center gap-3 border-cyan/25 p-4">
          <span className="grad-cta flex size-10 items-center justify-center rounded-2xl text-primary-foreground">
            <Swords className="size-4" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-display text-sm font-bold">Just finished a ranked match?</p>
            <p className="text-xs text-muted-foreground">Submit it from Play Match so score and opponent are recorded.</p>
          </div>
        </GlassCard>
      </Link>

      <GlassCard className="p-5">
        {stage === "empty" ? (
          <>
            <div className="flex flex-col items-center rounded-3xl border border-dashed border-border/70 bg-surface/40 px-6 py-10 text-center">
              <span className="grad-cta animate-float flex size-16 items-center justify-center rounded-3xl text-primary-foreground">
                <ImageUp className="size-7" />
              </span>
              <p className="mt-4 font-display text-base font-extrabold">Upload Screenshot</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Full-time scoreboard must be visible.
              </p>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <KvButton onClick={start}>
                <ImageUp className="size-4" /> Upload
              </KvButton>
              <KvButton variant="ghost" onClick={start}>
                <Camera className="size-4" /> Take Screenshot
              </KvButton>
            </div>
          </>
        ) : stage === "uploading" ? (
          <div className="py-6 text-center">
            <Loader2 className="mx-auto size-10 animate-spin text-cyan" />
            <p className="mt-4 font-display font-bold">Uploading screenshot…</p>
            <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-surface-2">
              <div
                className="grad-cta h-full rounded-full transition-all duration-150"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="mt-2 text-xs text-muted-foreground">{progress}%</p>
          </div>
        ) : (
          <div className="flex flex-col items-center py-6 text-center">
            <div className="grad-cta animate-pop animate-ring flex size-20 items-center justify-center rounded-full">
              <Check className="size-10 text-primary-foreground" strokeWidth={3} />
            </div>
            <p className="mt-5 font-display text-lg font-extrabold">Result submitted</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Our reviewers usually verify within 10 minutes.
            </p>
            <div className="mt-4">
              <StatusPill status="Pending" />
            </div>
            <KvButton className="mt-6" variant="ghost" onClick={() => setStage("empty")}>
              Submit another result
            </KvButton>
          </div>
        )}
      </GlassCard>

      <GlassCard delay={80} className="flex items-center gap-3 bg-surface/60">
        <ShieldCheck className="size-5 text-success" />
        <p className="text-xs text-muted-foreground">
          Fair play: edited or duplicate screenshots are rejected and may cost you points.
        </p>
      </GlassCard>

      <GlassCard delay={120} className="space-y-2 p-3">
        <p className="px-1 pb-1 font-display text-sm font-bold">Recent submissions</p>
        {state.matchHistory.map((m, i) => (
          <div
            key={m.id}
            className="animate-rise flex items-center gap-3 rounded-2xl bg-surface/50 px-3 py-3"
            style={{ animationDelay: `${i * 45}ms` }}
          >
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">vs {m.opponent}</p>
              <p className="text-[11px] text-muted-foreground">Final {m.score}</p>
            </div>
            <StatusPill status={m.status} />
          </div>
        ))}
      </GlassCard>
    </div>
  );
}
