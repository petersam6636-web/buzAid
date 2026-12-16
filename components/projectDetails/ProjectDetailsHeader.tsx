import { Store } from "lucide-react";

export default function ProjectDetailsHeader() {
  return (
    <div className="relative">

      {/* Full-width gradient strip */}
      <div className="relative h-[50px] w-full overflow-visible rounded-t-[24px] bg-gradient-to-r from-blue-700 via-blue-600 to-blue-300">

        {/* Circular overlapping icon */}
        <div className="absolute left-1/2 top-1/2 z-10 flex h-[68px] w-[68px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[5px] border-white bg-white shadow-sm dark:border-[#111C2E] dark:bg-[#111C2E]">

          <div className="flex h-full w-full items-center justify-center rounded-full bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-300">

            <Store size={29} strokeWidth={1.8} />

          </div>

        </div>

      </div>

      {/* Breathing room below the icon */}
      <div className="h-7" />

    </div>
  );
}