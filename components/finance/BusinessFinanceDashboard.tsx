
"use client";

import { useState } from "react";

import { FinanceRealtimeProvider } from "./FinanceRealtimeProvider";

import {
  TotalRevenueCard,
  NetProfitCard,
  TotalExpensesCard,
  OutstandingDebtCard,
  DebtCollectedCard,
  SalesChartCard,
  FinancialChartCard,
  RecentTransactionsCard,
  CustomerDebtsCard,
  RecentDebtPaymentsCard,
  FinancialActionsCard,
  BusinessProfileCard,
  FinanceActionDialogs,
} from "./FinanceCards";

import type { BusinessDebtsRow } from "@/types";

function DashboardContent({
  projectId,
}: {
  projectId: string;
}) {
  const [capitalOpen, setCapitalOpen] = useState(false);
  const [debtOpen, setDebtOpen] = useState(false);

  const [selectedDebt, setSelectedDebt] =
    useState<BusinessDebtsRow | null>(null);

  return (
    <>
      <div className="mx-auto w-full max-w-7xl space-y-5 px-4 py-5 sm:px-6 lg:px-8 lg:py-7">

        {/* HEADER */}

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-600">
              BUZAID BUSINESS MANAGEMENT
            </p>

            <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-3xl">
              Financial Overview
            </h1>

            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Monitor sales, profits, expenses and customer debts.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 dark:border-slate-800 dark:bg-[#111827] dark:text-slate-300">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-500" />
            </span>
            Live financial updates
          </div>
        </div>

        {/* FINANCIAL SUMMARY */}

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
          <TotalRevenueCard projectId={projectId} />

          <NetProfitCard projectId={projectId} />

          <TotalExpensesCard projectId={projectId} />

          <OutstandingDebtCard projectId={projectId} />

          <DebtCollectedCard projectId={projectId} />
        </section>

        {/* CHARTS */}

        <section className="grid grid-cols-1 gap-4 xl:grid-cols-5">
          <div className="xl:col-span-3">
            <SalesChartCard projectId={projectId} />
          </div>

          <div className="xl:col-span-2">
            <FinancialChartCard projectId={projectId} />
          </div>
        </section>

        {/* ACTIVITY AND BUSINESS PROFILE */}

        <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <RecentTransactionsCard projectId={projectId} />

          <BusinessProfileCard projectId={projectId} />
        </section>

        {/* CUSTOMER DEBTS AND PAYMENTS */}

        <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <CustomerDebtsCard
            projectId={projectId}
            onRecordPayment={setSelectedDebt}
          />

          <RecentDebtPaymentsCard projectId={projectId} />
        </section>

        {/* QUICK ACTIONS */}

        <section>
          <FinancialActionsCard
            projectId={projectId}
            onAddCapital={() => setCapitalOpen(true)}
            onCreateDebt={() => setDebtOpen(true)}
          />
        </section>
      </div>

      {/* DIALOGS */}

      <FinanceActionDialogs
        projectId={projectId}
        capitalOpen={capitalOpen}
        debtOpen={debtOpen}
        selectedDebt={selectedDebt}
        onCloseCapital={() => setCapitalOpen(false)}
        onCloseDebt={() => setDebtOpen(false)}
        onClosePayment={() => setSelectedDebt(null)}
      />
    </>
  );
}

export default function BusinessFinanceDashboard({
  projectId,
}: {
  projectId: string;
}) {
  if (!projectId) return null;

  return (
    <FinanceRealtimeProvider projectId={projectId}>
      <DashboardContent projectId={projectId} />
    </FinanceRealtimeProvider>
  );
}