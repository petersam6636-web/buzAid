
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  MapPin,
  Ticket,
  UserRound,
} from "lucide-react";

import DashboardCard from "./DashboardCard";
import type {
  CustomerProfile,
  QueueCardData,
} from "./types";

type Props = {
  profile: CustomerProfile;
  queue: QueueCardData | null;
};

function getStatus(status: QueueCardData["status"]) {
  const statuses = {
    waiting: {
      label: "Waiting in queue",
      color: "bg-amber-400/15 text-amber-700 dark:text-amber-300",
    },
    called: {
      label: "Your turn is near",
      color: "bg-blue-400/15 text-blue-700 dark:text-blue-300",
    },
    served: {
      label: "Successfully served",
      color: "bg-emerald-400/15 text-emerald-700 dark:text-emerald-300",
    },
    cancelled: {
      label: "Queue cancelled",
      color: "bg-rose-400/15 text-rose-700 dark:text-rose-300",
    },
  };

  return statuses[status];
}

export default function CurrentQueueCard({
  profile,
  queue,
}: Props) {
  const customerName = profile.name || "Customer";

  return (
    <DashboardCard
      title="Current queue"
      description="Your latest queue and service information"
      icon={<Ticket size={19} />}
      action={
        <Link
          href="/my-queues"
          className="flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400"
        >
          View all
          <ArrowRight size={14} />
        </Link>
      }
    >
      {!queue ? (
        <div className="flex min-h-[230px] flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 px-4 text-center dark:border-slate-700 dark:bg-slate-800/30">
          <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
            <Ticket size={25} />
          </div>

          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            No active queue
          </h3>

          <p className="mt-1 max-w-xs text-xs leading-relaxed text-slate-500 dark:text-slate-400">
            Explore available businesses and join a queue when you need a service.
          </p>

          <Link
            href="/businesses"
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-700"
          >
            Explore businesses
            <ArrowRight size={15} />
          </Link>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-[#10254A] via-[#173B70] to-[#2456A4] p-5 text-white shadow-lg shadow-blue-950/10">
          {/* CUSTOMER PROFILE */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <div className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-white/30 bg-white/15">
                {profile.photo ? (
                  <Image
                    src={profile.photo}
                    alt={customerName}
                    width={48}
                    height={48}
                    unoptimized
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <UserRound size={24} className="text-white" />
                )}
              </div>

              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-blue-100/75">
                  Queue belonging to
                </p>

                <h3 className="truncate text-sm font-bold text-white">
                  {customerName}
                </h3>
              </div>
            </div>

            <span
              className={`rounded-full px-3 py-1.5 text-[10px] font-bold ${getStatus(queue.status).color}`}
            >
              {getStatus(queue.status).label}
            </span>
          </div>

          {/* QUEUE CODE */}
          <div className="mt-7 flex items-end justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-blue-100/70">
                Your queue number
              </p>

              <p className="mt-1 font-mono text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                {queue.queueCode}
              </p>
            </div>

            <div className="mb-1 rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-right backdrop-blur-sm">
              <p className="text-[10px] text-blue-100/70">
                Position
              </p>

              <p className="text-lg font-bold text-white">
                {queue.position != null
                  ? `#${queue.position}`
                  : "—"}
              </p>
            </div>
          </div>

          {/* SERVICE DETAILS */}
          <div className="mt-6 grid gap-3 border-t border-white/15 pt-4 sm:grid-cols-2">
            <div className="flex min-w-0 items-start gap-2.5">
              <div className="rounded-lg bg-white/10 p-2">
                <CheckCircle2 size={16} />
              </div>

              <div className="min-w-0">
                <p className="text-[10px] text-blue-100/70">
                  Selected service
                </p>

                <p className="mt-0.5 truncate text-xs font-semibold text-white">
                  {queue.serviceName}
                </p>
              </div>
            </div>

            <div className="flex min-w-0 items-start gap-2.5">
              <div className="rounded-lg bg-white/10 p-2">
                <MapPin size={16} />
              </div>

              <div className="min-w-0">
                <p className="text-[10px] text-blue-100/70">
                  Business
                </p>

                <p className="mt-0.5 truncate text-xs font-semibold text-white">
                  {queue.businessName}
                </p>
              </div>
            </div>
          </div>

          {/* FOOTER */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4">
            <div className="flex items-center gap-2 text-xs text-blue-100/80">
              <CalendarDays size={14} />

              {new Date(queue.createdAt).toLocaleDateString("en-GH", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })}
            </div>

            {queue.estimatedWait && (
              <div className="flex items-center gap-1.5 text-xs font-medium text-blue-100">
                <Clock3 size={14} />
                {queue.estimatedWait}
              </div>
            )}

            <Link
              href={`/my-queues/${queue.id}`}
              className="inline-flex items-center gap-1 text-xs font-bold text-white transition hover:text-blue-200"
            >
              Queue details
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      )}
    </DashboardCard>
  );
}