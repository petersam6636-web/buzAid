import { ShieldCheck } from "lucide-react";

export default function ProjectDetailsFooter() {
  return (
    <div className="flex items-center justify-center gap-2 border-t border-slate-100 bg-slate-50/70 px-4 py-4">

      <ShieldCheck
        size={16}
        className="shrink-0 text-blue-600"
      />

      <p className="text-center text-[10px] leading-5 text-slate-500">

        Complete all steps and your role will be updated to{" "}
        <span className="font-semibold text-slate-700">
          &quot;User&quot;
        </span>
        .

      </p>

    </div>
  );
}