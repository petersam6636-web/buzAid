
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Compass,
  ListChecks,
  Inbox,
  UserRound,
} from "lucide-react";

const navigationItems = [
  { name: "Home", href: "/home", icon: Home },
  { name: "Explore", href: "/explore", icon: Compass },
  { name: "Queue", href: "/ques", icon: ListChecks },
  { name: "Inbox", href: "/indox", icon: Inbox },
  { name: "Profile", href: "/profile", icon: UserRound },
];

export default function BottomNavigation() {
  const pathname = usePathname();

  if (
    pathname.startsWith("/register") ||
    pathname.startsWith("/forget") ||
    pathname.startsWith("/auth")
  ) {
    return null;
  }

  const activeIndex = Math.max(
    0,
    navigationItems.findIndex(
      (item) =>
        pathname === item.href ||
        pathname.startsWith(`${item.href}/`)
    )
  );

  const activeItem = navigationItems[activeIndex];
  const ActiveIcon = activeItem.icon;

  return (
    <div className="fixed inset-x-0 bottom-[calc(14px+env(safe-area-inset-bottom))] z-50 flex justify-center px-4 pointer-events-none">

      <nav
        aria-label="Main navigation"
        className="
          relative isolate
          grid grid-cols-5
          w-full max-w-[460px]
          h-[74px]
          p-1.5
          rounded-[30px]
          overflow-hidden

          bg-white/55
          dark:bg-[#101B2D]/60

          backdrop-blur-[32px]
          backdrop-saturate-[190%]

          border border-white/80
          dark:border-white/10

          shadow-[0_12px_45px_rgba(30,64,175,0.10),inset_0_1px_1px_rgba(255,255,255,0.95)]
          dark:shadow-[0_12px_45px_rgba(0,0,0,0.35),inset_0_1px_1px_rgba(255,255,255,0.08)]

          pointer-events-auto
        "
      >

        {/* Liquid glass top reflection */}
        <div
          className="
            absolute inset-x-5 top-0
            h-7
            rounded-full
            bg-gradient-to-b
            from-white/90
            via-white/30
            to-transparent
            blur-[5px]
            pointer-events-none
            dark:from-white/20
            dark:via-white/5
          "
        />

        {/* Fine glass highlight */}
        <div
          className="
            absolute top-0 left-8 right-8
            h-px
            bg-gradient-to-r
            from-transparent
            via-white
            to-transparent
            dark:via-white/30
            pointer-events-none
          "
        />

        {/* Animated active glass button */}
        <div
          className="
            absolute
            z-20
            top-[6px]
            left-[6px]
            h-[60px]
            w-[calc((100%-12px)/5)]
            pointer-events-none

            transition-transform
            duration-[80ms]
            ease-out

            motion-reduce:transition-none
          "
          style={{
            transform: `translateX(${activeIndex * 100}%)`,
          }}
        >
          <div
            className="
              relative
              flex flex-col
              items-center
              justify-center
              gap-1

              h-full w-full
              overflow-hidden
              rounded-[23px]

              bg-gradient-to-b
              from-white/95
              via-[#EFF6FF]/90
              to-[#DBEAFE]/75

              border border-white/90

              shadow-[0_5px_18px_rgba(37,99,235,0.13),inset_0_1px_2px_white]

              text-blue-700

              dark:from-[#355071]/90
              dark:via-[#1C3552]/90
              dark:to-[#14243A]/95

              dark:border-white/15
              dark:text-blue-200

              dark:shadow-[0_5px_20px_rgba(0,0,0,0.3),inset_0_1px_2px_rgba(255,255,255,0.15)]
            "
          >

            {/* Active button liquid reflection */}
            <div
              className="
                absolute
                top-0
                left-3 right-3
                h-4
                rounded-full
                bg-white/90
                blur-md
                dark:bg-blue-200/20
              "
            />

            <div className="relative z-10">
              <ActiveIcon
                size={23}
                strokeWidth={2.1}
              />
            </div>

            <span className="relative z-10 text-[10px] font-semibold tracking-wide">
              {activeItem.name}
            </span>

            {/* Bottom reflection */}
            <div
              className="
                absolute bottom-0
                left-4 right-4
                h-px
                bg-blue-300/70
                dark:bg-blue-300/30
              "
            />

          </div>
        </div>

        {/* Navigation links */}
        {navigationItems.map((item, index) => {
          const Icon = item.icon;
          const isActive = index === activeIndex;

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-label={item.name}
              aria-current={isActive ? "page" : undefined}
              className={`
                relative z-10
                flex items-center justify-center
                h-full rounded-2xl

                transition-colors
                duration-[80ms]
                ease-out

                motion-reduce:transition-none

                ${
                  isActive
                    ? "text-transparent"
                    : "text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-300"
                }

                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-blue-500
              `}
            >
              <Icon
                size={23}
                strokeWidth={isActive ? 2.1 : 1.8}
              />

              <span className="sr-only">
                {item.name}
              </span>
            </Link>
          );
        })}

      </nav>
    </div>
  );
}
