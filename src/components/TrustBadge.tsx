import { ShieldCheck } from "lucide-react";

export default function TrustBadge({ text }: { text: string }) {
  return (
    <p className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-300">
      <ShieldCheck className="size-3.5" aria-hidden />
      {text}
    </p>
  );
}
