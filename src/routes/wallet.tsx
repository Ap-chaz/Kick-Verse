import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowDownLeft, ArrowUpRight, Trophy, Ticket, ShieldCheck, X, Loader2, Check } from "lucide-react";
import { GlassCard, KvButton, PageHeader, SectionTitle } from "@/components/kv/primitives";
import { PaymentSheet } from "@/components/kv/PaymentSheet";
import { useAppStore } from "@/lib/store";

export const Route = createFileRoute("/wallet")({
  head: () => ({
    meta: [
      { title: "Wallet — KickVerse" },
      {
        name: "description",
        content:
          "Manage your KickVerse balance: deposit, withdraw and review entry fees, prizes and transactions.",
      },
      { property: "og:title", content: "Wallet — KickVerse" },
      { property: "og:description", content: "Deposits, prize payouts and entry fee history." },
    ],
  }),
  component: WalletPage,
});

const tabs = ["All", "Entries", "Prizes"] as const;

function WalletPage() {
  const { state, dispatch } = useAppStore();
  const [tab, setTab] = useState<(typeof tabs)[number]>("All");
  const [depositSheet, setDepositSheet] = useState(false);
  const [withdrawSheet, setWithdrawSheet] = useState(false);

  const transactions = state.transactions;
  const list = transactions.filter((t) =>
    tab === "All" ? true : tab === "Entries" ? t.kind === "entry" : t.kind === "prize",
  );

  const prizesWon = transactions.filter((t) => t.kind === "prize").reduce((s, t) => s + t.amount, 0);
  const entryFees = transactions
    .filter((t) => t.kind === "entry")
    .reduce((s, t) => s + Math.abs(t.amount), 0);

  return (
    <div className="space-y-5">
      <PageHeader title="Wallet" />

      <GlassCard className="grad-hero relative overflow-hidden p-5">
        <div className="absolute -top-10 -left-8 size-40 rounded-full bg-cyan/25 blur-3xl" />
        <p className="text-[11px] tracking-[0.2em] uppercase opacity-80">Current Balance</p>
        <p className="font-display text-4xl font-extrabold">KES {state.you.balance.toLocaleString()}</p>
        <div className="mt-5 grid grid-cols-2 gap-2">
          <KvButton onClick={() => setDepositSheet(true)}>
            <ArrowDownLeft className="size-4" /> Deposit
          </KvButton>
          <KvButton variant="ghost" onClick={() => setWithdrawSheet(true)}>
            <ArrowUpRight className="size-4" /> Withdraw
          </KvButton>
        </div>
      </GlassCard>

      <div className="grid grid-cols-2 gap-2">
        <GlassCard className="p-4" delay={40}>
          <span className="flex size-9 items-center justify-center rounded-xl bg-gold/15 text-gold">
            <Trophy className="size-4" />
          </span>
          <p className="mt-2 text-[11px] text-muted-foreground uppercase">Prizes won</p>
          <p className="font-display text-xl font-extrabold text-gold">KES {prizesWon}</p>
        </GlassCard>
        <GlassCard className="p-4" delay={60}>
          <span className="flex size-9 items-center justify-center rounded-xl bg-cyan/15 text-cyan">
            <Ticket className="size-4" />
          </span>
          <p className="mt-2 text-[11px] text-muted-foreground uppercase">Entry fees</p>
          <p className="font-display text-xl font-extrabold text-cyan">KES {entryFees}</p>
        </GlassCard>
      </div>

      <div className="glass grid grid-cols-3 gap-1 rounded-2xl p-1">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`press rounded-xl py-2.5 font-display text-xs font-bold transition-all ${
              tab === t ? "grad-cta text-primary-foreground" : "text-muted-foreground"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div>
        <SectionTitle title="Transactions" />
        <GlassCard className="space-y-2 p-3" delay={80}>
          {list.map((t, i) => (
            <div
              key={t.id}
              className="animate-rise flex items-center gap-3 rounded-2xl bg-surface/50 px-3 py-3"
              style={{ animationDelay: `${i * 45}ms` }}
            >
              <span
                className={`flex size-9 items-center justify-center rounded-xl ${
                  t.amount > 0 ? "bg-success/15 text-success" : "bg-surface-2 text-muted-foreground"
                }`}
              >
                {t.amount > 0 ? (
                  <ArrowDownLeft className="size-4" />
                ) : (
                  <ArrowUpRight className="size-4" />
                )}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">{t.label}</p>
                <p className="text-[11px] text-muted-foreground">{t.date}</p>
              </div>
              <p
                className={`font-display text-sm font-extrabold ${
                  t.amount > 0 ? "text-success" : "text-foreground"
                }`}
              >
                {t.amount > 0 ? "+" : "−"}KES {Math.abs(t.amount)}
              </p>
            </div>
          ))}
        </GlassCard>
      </div>

      <PaymentSheet
        open={depositSheet}
        onClose={() => setDepositSheet(false)}
        title="Deposit to wallet"
        subtitle="Top up instantly with M-Pesa."
        amount={500}
        successTitle="Deposit received"
        successBody="KES 500 has been added to your wallet."
        onSuccess={() => dispatch({ type: "DEPOSIT", amount: 500 })}
      />

      <WithdrawSheet
        open={withdrawSheet}
        onClose={() => setWithdrawSheet(false)}
        maxAmount={state.you.balance}
        onSuccess={(amount) => dispatch({ type: "REQUEST_WITHDRAWAL", amount })}
      />
    </div>
  );
}

type WithdrawStage = "amount" | "verify" | "processing" | "done";

function WithdrawSheet({
  open,
  onClose,
  maxAmount,
  onSuccess,
}: {
  open: boolean;
  onClose: () => void;
  maxAmount: number;
  onSuccess: (amount: number) => void;
}) {
  const [stage, setStage] = useState<WithdrawStage>("amount");
  const [amount, setAmount] = useState(200);
  const [idNumber, setIdNumber] = useState("");

  if (!open) return null;

  const close = () => {
    setStage("amount");
    setIdNumber("");
    onClose();
  };

  const confirm = () => {
    setStage("processing");
    setTimeout(() => {
      onSuccess(amount);
      setStage("done");
    }, 1400);
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center">
      <div
        className="absolute inset-0 bg-background/70 backdrop-blur-sm"
        onClick={stage === "processing" ? undefined : close}
      />
      <div className="glass animate-rise relative mx-3 mb-3 max-h-[88vh] w-full max-w-[494px] overflow-y-auto rounded-4xl p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
        {stage !== "done" && (
          <button
            onClick={close}
            className="press absolute top-5 right-5 rounded-xl bg-surface-2 p-2 text-muted-foreground"
            aria-label="Close"
          >
            <X className="size-4" />
          </button>
        )}

        {stage === "amount" && (
          <>
            <h3 className="font-display text-xl font-extrabold">Withdraw to M-Pesa</h3>
            <p className="mt-1 text-sm text-muted-foreground">Available balance: KES {maxAmount.toLocaleString()}</p>
            <input
              type="number"
              value={amount}
              max={maxAmount}
              min={1}
              onChange={(e) => setAmount(Math.min(maxAmount, Math.max(1, Number(e.target.value) || 0)))}
              className="mt-4 h-12 w-full rounded-2xl border border-border bg-surface/60 px-4 font-display text-lg font-bold outline-none focus:border-cyan/60"
            />
            <KvButton className="mt-4" disabled={amount <= 0 || amount > maxAmount} onClick={() => setStage("verify")}>
              Continue
            </KvButton>
          </>
        )}

        {stage === "verify" && (
          <>
            <h3 className="font-display text-xl font-extrabold">Verify your identity</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Required before your first payout of KES {amount.toLocaleString()}.
            </p>
            <input
              type="text"
              value={idNumber}
              placeholder="National ID number"
              onChange={(e) => setIdNumber(e.target.value)}
              className="mt-4 h-12 w-full rounded-2xl border border-border bg-surface/60 px-4 text-base outline-none focus:border-cyan/60"
            />
            <div className="mt-3 flex items-center gap-2 rounded-2xl bg-surface/60 px-3 py-2 text-[11px] text-muted-foreground">
              <ShieldCheck className="size-4 shrink-0 text-cyan" />
              Used only to confirm you're the account owner before releasing funds.
            </div>
            <KvButton className="mt-4" disabled={idNumber.trim().length < 4} onClick={confirm}>
              Confirm Withdrawal
            </KvButton>
          </>
        )}

        {stage === "processing" && (
          <div className="flex flex-col items-center gap-3 py-8 text-center">
            <Loader2 className="size-10 animate-spin text-cyan" />
            <p className="font-display font-bold">Processing withdrawal…</p>
          </div>
        )}

        {stage === "done" && (
          <div className="flex flex-col items-center gap-2 py-6 text-center">
            <div className="grad-cta animate-pop flex size-16 items-center justify-center rounded-full">
              <Check className="size-8 text-primary-foreground" strokeWidth={3} />
            </div>
            <p className="mt-2 font-display text-lg font-extrabold">KES {amount.toLocaleString()} sent</p>
            <p className="text-sm text-muted-foreground">On its way to your M-Pesa number.</p>
            <KvButton className="mt-5" onClick={close}>
              Done
            </KvButton>
          </div>
        )}
      </div>
    </div>
  );
}
