import Link from "next/link";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Clock3,
  Coins,
  UserRound,
} from "lucide-react";

import DashboardCard from "./DashboardCard";
import type {
  BusinessOperationsSummary,
  BusinessSalesSummary,
  QueueCustomerPreview,
} from "./types";

function formatAmount(value: number) {
  return value.toLocaleString("en-GH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function DailyOperationsCard({
  summary,
}: {
  summary: BusinessOperationsSummary;
}) {
  return (
    <DashboardCard
      title="Today at a glance"
      description="Queue progress across your business today"
      icon={<BriefcaseBusiness size={19} />}
      action={
        <Link
          href="/user/queue"
          aria-label="View queue"
          className="rounded-lg p-1.5 text-slate-400 transition hover:bg-blue-50 hover:text-blue-600 dark:hover:bg-blue-500/10"
        >
          <ArrowUpRight size={17} />
        </Link>
      }
    >
      <div className="grid grid-cols-2 gap-2">
        <Metric label="Joined today" value={summary.queuesToday} />
        <Metric label="Served today" value={summary.servedToday} />
        <Metric label="Waiting now" value={summary.waiting} />
        <Metric label="Called" value={summary.called} />
      </div>
    </DashboardCard>
  );
}

export function SalesSnapshotCard({
  summary,
}: {
  summary: BusinessSalesSummary;
}) {
  const net = summary.salesToday - summary.expensesToday;

  return (
    <DashboardCard
      title="Sales today"
      description="Recorded sales and expenses for today"
      icon={<Coins size={19} />}
      action={
        <Link
          href="/user/sales"
          aria-label="View sales"
          className="rounded-lg p-1.5 text-slate-400 transition hover:bg-blue-50 hover:text-blue-600 dark:hover:bg-blue-500/10"
        >
          <ArrowUpRight size={17} />
        </Link>
      }
    >
      <p className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
        {formatAmount(summary.salesToday)}
      </p>
      <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
        {summary.transactionCount}{" "}
        {summary.transactionCount === 1 ? "transaction" : "transactions"}{" "}
        recorded
      </p>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <Metric label="Expenses" value={formatAmount(summary.expensesToday)} />
        <Metric label="Net today" value={formatAmount(net)} />
      </div>
      <p className="mt-2 text-[10px] text-slate-400">Amounts as recorded</p>
    </DashboardCard>
  );
}

export function QueueWaitCard({
  customers,
}: {
  customers: QueueCustomerPreview[];
}) {
  const longestWaiting = customers.find(
    (customer) => customer.status === "waiting",
  );

  return (
    <DashboardCard
      title="Waiting longest"
      description="Keep an eye on the earliest customer still waiting"
      icon={<Clock3 size={19} />}
      action={
        <Link
          href="/user/queue"
          aria-label="View queue"
          className="rounded-lg p-1.5 text-slate-400 transition hover:bg-blue-50 hover:text-blue-600 dark:hover:bg-blue-500/10"
        >
          <ArrowUpRight size={17} />
        </Link>
      }
    >
      {!longestWaiting ? (
        <div className="flex min-h-[150px] items-center justify-center text-center text-xs text-slate-400">
          No customers are waiting right now.
        </div>
      ) : (
        <div className="flex min-w-0 items-center gap-3 rounded-xl bg-slate-50 p-3 dark:bg-slate-900/60">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-300">
            <UserRound size={19} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-bold text-slate-900 dark:text-white">
              {longestWaiting.customerName}
            </p>
            <p className="mt-1 truncate text-xs text-slate-500 dark:text-slate-400">
              {longestWaiting.queueCode} · {longestWaiting.serviceName}
            </p>
            <p className="mt-1 text-[10px] text-slate-400">
              Joined{" "}
              {new Date(longestWaiting.joinedAt).toLocaleTimeString("en-GH", {
                hour: "numeric",
                minute: "2-digit",
              })}
            </p>
          </div>
        </div>
      )}
    </DashboardCard>
  );
}

function Metric({ label, value }: { label: string; value: number | string }) {
  return (
    <div className="min-w-0 rounded-xl bg-slate-50 px-3 py-2.5 dark:bg-slate-900/60">
      <p className="truncate text-[10px] font-medium text-slate-500 dark:text-slate-400">
        {label}
      </p>
      <p className="mt-1 truncate text-base font-bold text-slate-900 dark:text-white">
        {typeof value === "number" ? value.toLocaleString() : value}
      </p>
    </div>
  );
}
