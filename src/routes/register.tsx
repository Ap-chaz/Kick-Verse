import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Chrome, ShieldCheck, Trophy } from "lucide-react";
import { GlassCard, KvButton } from "@/components/kv/primitives";
import { useAppStore } from "@/lib/store";

export const Route = createFileRoute("/register")({
  head: () => ({
    meta: [{ title: "Create your profile — KickVerse" }],
  }),
  component: Register,
});

function initialsOf(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "KV";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

function Register() {
  const { dispatch } = useAppStore();
  const navigate = useNavigate();
  const [step, setStep] = useState<"auth" | "details">("auth");
  const [form, setForm] = useState({
    username: "",
    fullName: "",
    phone: "",
    county: "",
    institution: "",
    dob: "",
  });

  const canSubmit = form.username.trim().length >= 3 && form.fullName.trim().length > 0 && form.phone.trim().length >= 9 && form.county.trim().length > 0 && form.dob.trim().length > 0;

  const submit = () => {
    if (!canSubmit) return;
    dispatch({
      type: "REGISTER",
      profile: { ...form, initials: initialsOf(form.fullName || form.username) },
    });
    navigate({ to: "/" });
  };

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-[520px] flex-col justify-center px-5 py-10">
      <div className="mb-8 text-center">
        <div className="grad-hero mx-auto flex size-16 items-center justify-center rounded-3xl">
          <Trophy className="size-8 text-gold" />
        </div>
        <h1 className="mt-4 font-display text-3xl font-extrabold text-gradient">KickVerse</h1>
        <p className="mt-1 text-sm text-muted-foreground">Connect. Compete. Conquer.</p>
      </div>

      {step === "auth" ? (
        <GlassCard className="space-y-3 p-5">
          <p className="mb-1 text-center font-display text-base font-bold">Create your account</p>
          <KvButton onClick={() => setStep("details")}>
            <Mail className="size-4" /> Continue with Email
          </KvButton>
          <KvButton variant="outline" onClick={() => setStep("details")}>
            <Chrome className="size-4" /> Continue with Google
          </KvButton>
          <p className="pt-1 text-center text-[11px] text-muted-foreground">
            By continuing you agree to KickVerse's fair-play rules.
          </p>
        </GlassCard>
      ) : (
        <GlassCard className="space-y-3 p-5">
          <p className="mb-1 font-display text-base font-bold">Build your profile</p>
          <Field label="Username" value={form.username} onChange={(v) => setForm({ ...form, username: v })} placeholder="e.g. BrianKE_10" />
          <Field label="Full Name" value={form.fullName} onChange={(v) => setForm({ ...form, fullName: v })} placeholder="Your full name" />
          <Field label="Phone Number" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} placeholder="07XX XXX XXX" />
          <Field label="County" value={form.county} onChange={(v) => setForm({ ...form, county: v })} placeholder="e.g. Nairobi" />
          <Field label="Institution (optional)" value={form.institution} onChange={(v) => setForm({ ...form, institution: v })} placeholder="University / Company / Club" />
          <Field label="Date of Birth" value={form.dob} onChange={(v) => setForm({ ...form, dob: v })} type="date" />

          <div className="flex items-center gap-2 rounded-2xl bg-surface/60 px-3 py-2 text-[11px] text-muted-foreground">
            <ShieldCheck className="size-4 shrink-0 text-cyan" />
            Your details are used to verify prize withdrawals and prevent duplicate accounts.
          </div>

          <KvButton onClick={submit} disabled={!canSubmit}>
            Create Profile
          </KvButton>
        </GlassCard>
      )}
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
        {label}
      </span>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="h-11 w-full rounded-2xl border border-border bg-surface/60 px-3 text-base text-foreground outline-none focus:border-cyan/60"
      />
    </label>
  );
}
