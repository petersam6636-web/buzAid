import {
  CheckCircle2,
  ShieldCheck,
  Store,
} from "lucide-react";

interface Props {
  businessName: string;
}

export default function ProjectSuccess({
  businessName,
}: Props) {
  return (
    <div className="flex min-h-[360px] flex-col items-center justify-center px-5 py-12 text-center">

      <div className="mb-6 flex h-[76px] w-[76px] items-center justify-center rounded-full bg-blue-50 text-blue-600">

        <CheckCircle2 size={42} strokeWidth={1.6} />

      </div>

      <h2 className="text-xl font-bold text-slate-900">
        Project Created Successfully!
      </h2>

      <p className="mx-auto mt-2 max-w-sm text-xs leading-6 text-slate-500">
        Congratulations! Your business information has been submitted successfully.
      </p>

      <div className="mt-7 flex w-full max-w-xs items-center gap-3 rounded-xl border border-blue-100 bg-blue-50/60 p-4 text-left">

        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-blue-600">

          <Store size={21} />

        </div>

        <div className="min-w-0 flex-1">

          <p className="text-[10px] text-slate-500">
            Your Business
          </p>

          <p className="truncate text-xs font-bold text-slate-800">
            {businessName}
          </p>

        </div>

      </div>

      <div className="mt-6 flex items-center gap-2 text-[11px] text-blue-600">

        <ShieldCheck size={16} />

        Your account is now registered as a User.

      </div>

    </div>
  );
}