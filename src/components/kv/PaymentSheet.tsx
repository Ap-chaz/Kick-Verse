import { useState } from "react";
import { Check, Loader2, Smartphone, X } from "lucide-react";
import { KvButton } from "./primitives";

type Stage = "idle" | "paying" | "done";

export function PaymentSheet({
  open,
  onClose,
  title,
  subtitle,
  amount,
  onSuccess,
  successTitle,
  successBody,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle: string;
  amount: number;
  onSuccess?: () => void;
  successTitle: string;
  successBody: string;
}) {
  const [stage, setStage] = useState<Stage>("idle");

  if (!open) return null;

  const pay = () => {
    setStage("paying");
    setTimeout(() => {
      setStage("done");
      onSuccess?.();
    }, 1600);
  };

  const close = () => {
    setStage("idle");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center">
      <div
        className="absolute inset-0 bg-background/70 backdrop-blur-sm"
        onClick={stage === "paying" ? undefined : close}
      />
      <div className="glass animate-rise relative mx-3 mb-3 max-h-[88vh] w-full max-w-[494px] overflow-y-auto rounded-4xl p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
        {stage !== "done" ? (
          <>
            <button
              onClick={close}
              className="press absolute top-5 right-5 rounded-xl bg-surface-2 p-2 text-muted-foreground"
              aria-label="Close"
            >
              <X className="size-4" />
            </button>
            <h3 className="font-display text-xl font-extrabold">{title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>

            <div className="mt-5 rounded-3xl bg-surface/70 p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Amount</span>
                <span className="font-display text-2xl font-extrabold text-gradient">
                  KES {amount}
                </span>
              </div>
              <div className="mt-3 flex items-center gap-3 rounded-2xl bg-surface-2/70 p-3">
                <span className="flex size-9 items-center justify-center rounded-xl bg-success/15 text-success">
                  <Smartphone className="size-4" />
                </span>
                <div>
                  <p className="text-sm font-semibold">M-Pesa · 07•• ••• 412</p>
                  <p className="text-[11px] text-muted-foreground">Instant confirmation</p>
                </div>
              </div>
            </div>

            <KvButton className="mt-5" onClick={pay} disabled={stage === "paying"}>
              {stage === "paying" ? (
                <>
                  <Loader2 className="size-4 animate-spin" /> Confirming payment…
                </>
              ) : (
                <>Pay KES {amount}</>
              )}
            </KvButton>
            <p className="mt-3 text-center text-[11px] text-muted-foreground">
              Secured by KickVerse Payments
            </p>
          </>
        ) : (
          <div className="flex flex-col items-center py-4 text-center">
            <div className="animate-ring grad-cta animate-pop flex size-20 items-center justify-center rounded-full">
              <Check className="size-10 text-primary-foreground" strokeWidth={3} />
            </div>
            <h3 className="animate-rise mt-6 font-display text-xl font-extrabold">
              {successTitle}
            </h3>
            <p className="animate-rise mt-2 text-sm text-muted-foreground">{successBody}</p>
            <KvButton className="mt-6" onClick={close}>
              Let's go
            </KvButton>
          </div>
        )}
      </div>
    </div>
  );
}
