
"use client";

import Link from "next/link";
import {
  Blocks,
  Search,
  Inbox,
  UserRound,
} from "lucide-react";

type HeaderProps = {
  profileImage?: string | null;
  userName?: string;
  searchAction?: string;
  inboxHref?: string;
  profileHref?: string;
};

export default function Header({
  profileImage,
  userName = "My Profile",
  searchAction = "/search",
  inboxHref = "/inbox",
  profileHref = "/profile",
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/95 backdrop-blur-xl dark:border-slate-800/80 dark:bg-[#0B1220]/95">

      <div className="mx-auto w-full max-w-[1600px] px-4 py-3 sm:px-6 lg:px-8">

        {/* DESKTOP HEADER */}
        <div className="hidden items-center lg:grid lg:grid-cols-[1fr_minmax(280px,520px)_1fr] lg:gap-8">

          {/* LEFT: BRAND */}
          <Link
            href="/"
            className="group flex w-fit items-center gap-3"
            aria-label="BuzAid Home"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-600/20 transition-transform duration-200 group-hover:scale-105">
              <Blocks size={22} strokeWidth={2.2} />
            </span>

            <span className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Buz<span className="text-blue-600">|</span>Aid
            </span>
          </Link>

          {/* MIDDLE: SEARCH */}
          <form
            action={searchAction}
            method="GET"
            role="search"
            className="relative w-full"
          >
            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="search"
              name="q"
              placeholder="Search anything..."
              aria-label="Search"
              className="h-12 w-full rounded-2xl border border-slate-200 bg-slate-100/80 pl-12 pr-5 text-sm font-medium text-slate-800 outline-none transition-all placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 dark:border-slate-800 dark:bg-slate-900/80 dark:text-white dark:hover:border-slate-700 dark:focus:border-blue-500 dark:focus:bg-slate-900"
            />
          </form>

          {/* RIGHT: INBOX AND PROFILE */}
          <div className="flex items-center justify-end gap-3">

            <Link
              href={inboxHref}
              aria-label="Open inbox"
              title="Inbox"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition-all hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600 dark:border-slate-800 dark:text-slate-300 dark:hover:border-blue-500/30 dark:hover:bg-blue-500/10 dark:hover:text-blue-400"
            >
              <Inbox size={21} strokeWidth={1.9} />
            </Link>

            <Link
              href={profileHref}
              aria-label="Open profile"
              title={userName}
              className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-full border-2 border-slate-200 bg-slate-100 transition-all hover:border-blue-500 dark:border-slate-700 dark:bg-slate-800"
            >
              {profileImage ? (
                <img
                  src={profileImage}
                  alt={userName}
                  className="h-full w-full object-cover"
                />
              ) : (
                <UserRound
                  size={21}
                  className="text-slate-500 dark:text-slate-300"
                />
              )}
            </Link>

          </div>
        </div>

        {/* MOBILE HEADER */}
        <div className="flex items-center justify-between gap-3 lg:hidden">

          {/* LEFT: BRAND */}
          <Link
            href="/"
            className="flex min-w-0 items-center gap-2.5"
            aria-label="BuzAid Home"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-600/20">
              <Blocks size={20} strokeWidth={2.2} />
            </span>

            <span className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
              Buz<span className="text-blue-600">|</span>Aid
            </span>
          </Link>

          {/* RIGHT: INBOX AND PROFILE */}
          <div className="flex shrink-0 items-center gap-2">

            <Link
              href={inboxHref}
              aria-label="Open inbox"
              className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-600 transition-colors hover:bg-blue-50 hover:text-blue-600 dark:text-slate-300 dark:hover:bg-blue-500/10 dark:hover:text-blue-400"
            >
              <Inbox size={21} strokeWidth={1.9} />
            </Link>

            <Link
              href={profileHref}
              aria-label="Open profile"
              className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border-2 border-slate-200 bg-slate-100 dark:border-slate-700 dark:bg-slate-800"
            >
              {profileImage ? (
                <img
                  src={profileImage}
                  alt={userName}
                  className="h-full w-full object-cover"
                />
              ) : (
                <UserRound
                  size={20}
                  className="text-slate-500 dark:text-slate-300"
                />
              )}
            </Link>

          </div>
        </div>

        {/* MOBILE SEARCH */}
        <form
          action={searchAction}
          method="GET"
          role="search"
          className="relative mt-3 w-full lg:hidden"
        >
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="search"
            name="q"
            placeholder="Search anything..."
            aria-label="Search"
            className="h-11 w-full rounded-xl border border-slate-200 bg-slate-100/80 pl-11 pr-4 text-sm font-medium text-slate-800 outline-none transition-all placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 dark:border-slate-800 dark:bg-slate-900/80 dark:text-white dark:focus:border-blue-500 dark:focus:bg-slate-900"
          />
        </form>

      </div>
    </header>
  );
}