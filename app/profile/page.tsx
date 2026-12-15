"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useApp } from "@/lib/useApp";
import type { ThemePreference } from "@/lib/appContext";

const themeOptions: {
  value: ThemePreference;
  label: string;
  icon: typeof Sun;
}[] = [
  { value: "light", label: "Light", icon: Sun },
  { value: "system", label: "Auto", icon: Monitor },
  { value: "dark", label: "Dark", icon: Moon },
];

export default function ProfilePage() {
  const { theme, setTheme } = useApp();

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-xl flex-col px-5 pb-28 pt-12">
      <h1 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
        Profile
      </h1>

      <section
        aria-labelledby="appearance-heading"
        className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-[#111C2E]"
      >
        <h2
          id="appearance-heading"
          className="text-base font-semibold text-slate-900 dark:text-slate-100"
        >
          Appearance
        </h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Choose light or dark mode, or follow your device setting.
        </p>

        <div
          className="mt-5 grid grid-cols-3 gap-2"
          role="group"
          aria-label="Theme preference"
        >
          {themeOptions.map(({ value, label, icon: Icon }) => {
            const isSelected = theme === value;

            return (
              <button
                key={value}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setTheme(value)}
                className={`flex min-h-11 items-center justify-center gap-2 rounded-xl border px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                  isSelected
                    ? "border-blue-600 bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-200"
                    : "border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                }`}
              >
                <Icon size={16} aria-hidden="true" />
                {label}
              </button>
            );
          })}
        </div>
      </section>
    </main>
  );
}
