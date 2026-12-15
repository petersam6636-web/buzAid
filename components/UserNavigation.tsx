"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Inbox,
  ListChecks,
  Package,
  Settings,
  TrendingUp,
} from "lucide-react";

const navigationItems = [
  { name: "Queue", href: "/user/queue", icon: ListChecks },
  { name: "Sales", href: "/user/sales", icon: TrendingUp },
  { name: "Product", href: "/user/product", icon: Package },
  { name: "Inbox", href: "/user/inbox", icon: Inbox },
  { name: "Settings", href: "/user/settings", icon: Settings },
];

function isRouteOrChild(pathname: string, route: string) {
  return pathname === route || pathname.startsWith(`${route}/`);
}

export default function UserNavigation() {
  const pathname = usePathname();
  const [pendingNavigation, setPendingNavigation] = useState<{
    pathname: string;
    href: string;
  } | null>(null);
  const activePathname =
    pendingNavigation?.pathname === pathname
      ? pendingNavigation.href
      : pathname;
  const activeIndex = Math.max(
    0,
    navigationItems.findIndex((item) =>
      isRouteOrChild(activePathname, item.href)
    )
  );
  const activeItem = navigationItems[activeIndex];
  const ActiveIcon = activeItem.icon;

  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-blue-500 bg-blue-600 px-5 py-8 lg:flex">
        <Link
          href="/user/queue"
          prefetch
          className="px-3 text-xl font-bold tracking-tight text-white"
        >
          Buzaid
        </Link>
        <p className="mt-1 px-3 text-xs font-medium text-blue-100">
          Business dashboard
        </p>

        <nav
          aria-label="Business navigation"
          className="relative mt-10 flex flex-col"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-12 rounded-xl bg-blue-700 shadow-lg shadow-blue-950/25 transition-transform duration-[30ms] ease-out motion-reduce:transition-none"
            style={{ transform: `translateY(${activeIndex * 48}px)` }}
          />
          {navigationItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = index === activeIndex;

            return (
              <Link
                key={item.href}
                href={item.href}
                prefetch
                onClick={() => setPendingNavigation({ pathname, href: item.href })}
                aria-current={isActive ? "page" : undefined}
                className={`group relative z-10 flex h-12 items-center gap-3 rounded-xl px-3 text-sm font-medium transition-colors duration-[30ms] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                  isActive
                    ? "text-white"
                    : "text-white/90 hover:bg-blue-700/70 hover:text-white"
                }`}
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                    isActive
                      ? "bg-white text-blue-700 shadow-sm"
                      : "bg-blue-500 text-white transition-colors group-hover:bg-blue-400"
                  }`}
                >
                  <Icon size={19} strokeWidth={isActive ? 2.1 : 1.8} />
                </span>
                {item.name}
              </Link>
            );
          })}
        </nav>
      </aside>

      <div className="pointer-events-none fixed inset-x-0 bottom-[calc(14px+env(safe-area-inset-bottom))] z-50 flex justify-center px-4 lg:hidden">
        <nav
          aria-label="Business navigation"
          className="pointer-events-auto relative isolate grid h-[74px] w-full max-w-[460px] grid-cols-5 overflow-hidden rounded-[30px] border border-white/80 bg-white/80 p-1.5 shadow-[0_8px_24px_rgba(30,64,175,0.10),inset_0_1px_1px_rgba(255,255,255,0.95)] backdrop-blur-[16px] backdrop-saturate-[150%] dark:border-white/10 dark:bg-[#101B2D]/85 dark:shadow-[0_8px_24px_rgba(0,0,0,0.3),inset_0_1px_1px_rgba(255,255,255,0.08)]"
        >
          <div className="pointer-events-none absolute inset-x-5 top-0 h-7 rounded-full bg-gradient-to-b from-white/90 via-white/30 to-transparent blur-[5px] dark:from-white/20 dark:via-white/5" />
          <div className="pointer-events-none absolute left-8 right-8 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent dark:via-white/30" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[6px] top-[6px] z-20 h-[60px] w-[calc((100%-12px)/5)] transition-transform duration-[30ms] ease-out motion-reduce:transition-none"
            style={{ transform: `translateX(${activeIndex * 100}%)` }}
          >
            <div className="relative flex h-full w-full flex-col items-center justify-center gap-1 overflow-hidden rounded-[23px] border border-white/90 bg-gradient-to-b from-white/95 via-[#EFF6FF]/90 to-[#DBEAFE]/75 text-blue-700 shadow-[0_5px_18px_rgba(37,99,235,0.13),inset_0_1px_2px_white] dark:border-white/15 dark:from-[#355071]/90 dark:via-[#1C3552]/90 dark:to-[#14243A]/95 dark:text-blue-200 dark:shadow-[0_5px_20px_rgba(0,0,0,0.3),inset_0_1px_2px_rgba(255,255,255,0.15)]">
              <div className="absolute left-3 right-3 top-0 h-4 rounded-full bg-white/90 blur-md dark:bg-blue-200/20" />
              <ActiveIcon size={23} strokeWidth={2.1} />
              <span className="relative z-10 text-[10px] font-semibold tracking-wide">
                {activeItem.name}
              </span>
              <div className="absolute bottom-0 left-4 right-4 h-px bg-blue-300/70 dark:bg-blue-300/30" />
            </div>
          </div>

          {navigationItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = index === activeIndex;

            return (
              <Link
                key={item.href}
                href={item.href}
                prefetch
                onClick={() => setPendingNavigation({ pathname, href: item.href })}
                aria-label={item.name}
                aria-current={isActive ? "page" : undefined}
                className={`relative z-10 flex h-full items-center justify-center rounded-2xl transition-colors duration-[30ms] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                  isActive
                    ? "text-transparent"
                    : "text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-300"
                }`}
              >
                <Icon size={23} strokeWidth={isActive ? 2.1 : 1.8} />
                <span className="sr-only">{item.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </>
  );
}
