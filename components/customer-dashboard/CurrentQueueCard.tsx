import Image from "next/image";
import {
  Clock3,
  Phone,
  Ticket,
  UserRound,
  Users,
} from "lucide-react";

import DashboardCard from "./DashboardCard";
import type { QueueCustomerPreview } from "./types";

type Props = {
  customers: QueueCustomerPreview[];
  loading: boolean;
  error: string | null;
};

const rankStyles = [
  "bg-amber-100 text-amber-800 dark:bg-amber-400/15 dark:text-amber-300",
  "bg-slate-200 text-slate-700 dark:bg-slate-600/40 dark:text-slate-200",
  "bg-orange-100 text-orange-800 dark:bg-orange-400/15 dark:text-orange-300",
];

function getInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0] ?? "")
    .join("")
    .toUpperCase();
}

function formatJoinedAt(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Join time unavailable";
  return date.toLocaleString("en-GH", {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  });
}

export default function CurrentQueueCard({
  customers,
  loading,
  error,
}: Props) {
  const visibleCustomers = customers.slice(0, 8);

  return (
    <DashboardCard
      title="Current queue"
      description="Earliest joiners first, so you can serve customers in order"
      icon={<Ticket size={19} />}
      action={
        <span className="inline-flex items-center gap-1.5 rounded-lg bg-blue-50 px-2.5 py-1.5 text-[10px] font-bold text-blue-700 dark:bg-blue-500/10 dark:text-blue-300">
          <Users size={13} />
          {visibleCustomers.length} / 8
        </span>
      }
    >
      {loading ? (
        <div className="space-y-2" role="status" aria-label="Loading queue">
          {Array.from({ length: 5 }, (_, index) => (
            <div
              key={index}
              className="flex items-center gap-3 rounded-xl border border-slate-100 p-2.5 dark:border-slate-800"
            >
              <span className="h-9 w-9 animate-pulse rounded-full bg-slate-100 dark:bg-slate-800" />
              <span className="h-10 flex-1 animate-pulse rounded-lg bg-slate-100 dark:bg-slate-800" />
            </div>
          ))}
        </div>
      ) : error ? (
        <p className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-4 text-xs text-rose-700 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-300">
          Could not load the queue: {error}
        </p>
      ) : visibleCustomers.length === 0 ? (
        <div className="flex min-h-40 flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 px-4 text-center dark:border-slate-700">
          <Users size={22} className="text-slate-400" />
          <p className="mt-2 text-sm font-semibold text-slate-800 dark:text-slate-200">
            No customers waiting
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            New queue entries will appear here in join order.
          </p>
        </div>
      ) : (
        <ol className="space-y-2" aria-label="Customers in the current queue">
          {visibleCustomers.map((customer, index) => {
            const phoneHref = customer.phoneNumber?.replace(/[^\d+]/g, "");
            const statusClass =
              customer.status === "called"
                ? "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300"
                : "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-300";

            return (
              <li
                key={customer.id}
                className="flex min-w-0 items-center gap-2.5 rounded-xl border border-slate-100 bg-slate-50/60 p-2.5 transition-colors hover:border-blue-200 hover:bg-blue-50/50 sm:gap-3 dark:border-slate-800 dark:bg-slate-900/30 dark:hover:border-blue-500/30 dark:hover:bg-blue-500/5"
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[10px] font-extrabold ${
                    rankStyles[index] ??
                    "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300"
                  }`}
                  aria-label={`Queue position ${index + 1}`}
                >
                  {index + 1}
                </span>

                <div className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-blue-100 text-xs font-bold text-blue-700 dark:bg-blue-500/15 dark:text-blue-300">
                  {customer.photoUrl ? (
                    <Image
                      src={customer.photoUrl}
                      alt=""
                      width={40}
                      height={40}
                      unoptimized
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    getInitials(customer.customerName) || (
                      <UserRound size={18} />
                    )
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
                    <p className="max-w-full truncate text-xs font-bold text-slate-900 dark:text-white">
                      {customer.customerName}
                    </p>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[9px] font-bold ${statusClass}`}
                    >
                      {customer.status === "called" ? "Called" : "Waiting"}
                    </span>
                  </div>

                  <p className="mt-0.5 truncate text-[10px] text-slate-500 dark:text-slate-400">
                    {customer.queueCode} <span aria-hidden="true">·</span>{" "}
                    {customer.serviceName}
                  </p>

                  <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] text-slate-500 dark:text-slate-400">
                    <span className="inline-flex items-center gap-1">
                      <Clock3 size={11} />
                      Joined {formatJoinedAt(customer.joinedAt)}
                    </span>
                    {phoneHref && (
                      <a
                        href={`tel:${phoneHref}`}
                        className="inline-flex items-center gap-1 font-medium text-blue-600 hover:underline dark:text-blue-400"
                        aria-label={`Call ${customer.customerName}`}
                      >
                        <Phone size={11} />
                        {customer.phoneNumber}
                      </a>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </DashboardCard>
  );
}
