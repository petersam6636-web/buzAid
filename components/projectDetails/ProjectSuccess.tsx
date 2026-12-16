import {
  CheckCircle2,
  ShieldCheck,
  Store,
} from "lucide-react";
import Link from "next/link";

interface Props {
  businessName: string;
}

export default function ProjectSuccess({
  businessName,
}: Props) {
  return (
    <div className="flex min-h-[360px] flex-col items-center justify-center px-5 py-12 text-center">

      <div className="mb-6 flex h-[76px] w-[76px] items-center justify-center rounded-full bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-300">

        <CheckCircle2 size={42} strokeWidth={1.6} />

      </div>

      <h2 className="text-xl font-bold text-slate-900 dark:text-white">
        Project Created Successfully!
      </h2>

      <p className="mx-auto mt-2 max-w-sm text-xs leading-6 text-slate-500 dark:text-slate-400">
        Your business information has been saved. This form does not change your account role.
      </p>

      <div className="mt-7 flex w-full max-w-xs items-center gap-3 rounded-xl border border-blue-100 bg-blue-50/60 p-4 text-left dark:border-blue-500/20 dark:bg-blue-500/5">

        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-blue-600 dark:bg-slate-800 dark:text-blue-300">

          <Store size={21} />

        </div>

        <div className="min-w-0 flex-1">

          <p className="text-[10px] text-slate-500 dark:text-slate-400">
            Your Business
          </p>

          <p className="truncate text-xs font-bold text-slate-800 dark:text-slate-100">
            {businessName}
          </p>

        </div>

      </div>

      <div className="mt-6 flex max-w-sm items-center gap-2 text-[11px] text-blue-700 dark:text-blue-300">

        <ShieldCheck size={16} />

        Owner access will be available when account-role onboarding is added.

      </div>

      <Link
        href="/profile"
        className="mt-6 inline-flex min-h-10 items-center rounded-xl bg-blue-600 px-4 text-xs font-semibold text-white transition hover:bg-blue-700"
      >
        Return to settings
      </Link>

    </div>
  );
}