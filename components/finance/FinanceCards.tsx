
"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  ArrowDownRight,
  ArrowUpRight,
  Banknote,
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  Clock,
  CreditCard,
  HandCoins,
  Loader2,
  MapPin,
  Plus,
  Receipt,
  RefreshCw,
  ShoppingBag,
  TrendingDown,
  TrendingUp,
  UserRound,
  Wallet,
  X,
} from "lucide-react";

import { createClient } from "@/lib/supabase/client";

import {
  calculateFinance,
  formatMoney,
  getDailyFinancials,
  getDailySales,
  getFinancePreviewLedger,
  getDebtBalance,
  getTodayFinancialTotals,
} from "./finance-utils";

import {
  useFinanceDashboardState,
  useFinanceRevision,
} from "./FinanceRealtimeProvider";

import type {
  BusinessLedgerRow,
  BusinessDebtsRow,
  DebtPaymentsRow,
  ProjectRow,
} from "@/types";

// =====================================================
// SHARED HELPERS
// =====================================================

const cardClass =
  "rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-[#111827]";

const mutedClass =
  "text-sm text-slate-500 dark:text-slate-400";

function CardTitle({
  title,
  subtitle,
  icon: Icon,
}: {
  title: string;
  subtitle?: string;
  icon?: React.ElementType;
}) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div>
        <h3 className="font-semibold text-slate-900 dark:text-white">
          {title}
        </h3>

        {subtitle && (
          <p className={`mt-1 ${mutedClass}`}>
            {subtitle}
          </p>
        )}
      </div>

      {Icon && (
        <div className="rounded-xl bg-blue-50 p-2.5 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
          <Icon size={19} />
        </div>
      )}
    </div>
  );
}

function LoadingBlock() {
  return (
    <div className="flex h-28 items-center justify-center">
      <Loader2 className="animate-spin text-blue-600" size={23} />
    </div>
  );
}

function ErrorBlock({ message }: { message: string }) {
  return (
    <div className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-600 dark:bg-red-500/10 dark:text-red-400">
      {message}
    </div>
  );
}

function EmptyBlock({ message }: { message: string }) {
  return (
    <div className="flex min-h-28 flex-col items-center justify-center gap-2 text-center">
      <Receipt size={25} className="text-slate-400" />
      <p className={mutedClass}>{message}</p>
    </div>
  );
}

function useFinanceQuery<T>(
  load: () => Promise<T>,
  previewData?: T,
) {
  const revision = useFinanceRevision();
  const { previewMode } = useFinanceDashboardState();

  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function execute() {
      if (previewMode && previewData !== undefined) {
        if (active) {
          setData(previewData);
          setError(null);
          setLoading(false);
        }
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const result = await load();

        if (active) {
          setData(result);
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load financial data."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    void execute();

    return () => {
      active = false;
    };
  }, [load, previewData, previewMode, revision]);

  return { data, loading, error };
}

function MetricCard({
  title,
  value,
  subtitle,
  icon: Icon,
  color = "blue",
}: {
  title: string;
  value: string;
  subtitle: string;
  icon: React.ElementType;
  color?: "blue" | "green" | "red" | "orange";
}) {
  const colors = {
    blue: "bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400",
    green: "bg-green-50 text-green-600 dark:bg-green-500/10 dark:text-green-400",
    red: "bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400",
    orange: "bg-orange-50 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400",
  };
  const surfaces = {
    blue: "border-blue-100/80 bg-blue-50/60 dark:border-blue-500/20 dark:bg-blue-500/[0.06]",
    green: "border-green-100/80 bg-green-50/60 dark:border-green-500/20 dark:bg-green-500/[0.06]",
    red: "border-red-100/80 bg-red-50/60 dark:border-red-500/20 dark:bg-red-500/[0.06]",
    orange: "border-orange-100/80 bg-orange-50/60 dark:border-orange-500/20 dark:bg-orange-500/[0.06]",
  };

  return (
    <div className={`flex h-full min-h-40 flex-col justify-between rounded-2xl border p-4 shadow-sm sm:p-5 ${surfaces[color]}`}>
      <div className="flex items-center justify-between gap-2">
        <p className={mutedClass}>{title}</p>

        <div className={`rounded-xl p-2.5 ${colors[color]}`}>
          <Icon size={19} />
        </div>
      </div>

      <div>
        <p className="mt-5 break-words text-2xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-3xl">
          {value}
        </p>

        <p className={`mt-2 text-xs ${mutedClass}`}>
          {subtitle}
        </p>
      </div>
    </div>
  );
}

// =====================================================
// DATA LOADER
// =====================================================

function getFinancePreviewDate(daysAgo: number) {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() - daysAgo);
  return date.toISOString();
}

function getFinancePreviewDebts(): BusinessDebtsRow[] {
  return [
    {
      id: "preview-debt-1",
      project_id: "preview-project",
      full_name: "Ama Osei",
      phone_number: null,
      amount: 600,
      amount_paid: 150,
      balance: 450,
      description: "Service credit",
      due_date: null,
      status: "partially_paid",
      created_at: getFinancePreviewDate(1),
      updated_at: getFinancePreviewDate(0),
      service_mode: "in_person",
    },
    {
      id: "preview-debt-2",
      project_id: "preview-project",
      full_name: "Kofi Mensah",
      phone_number: null,
      amount: 320,
      amount_paid: 0,
      balance: 320,
      description: "Product purchase",
      due_date: null,
      status: "pending",
      created_at: getFinancePreviewDate(2),
      updated_at: getFinancePreviewDate(2),
      service_mode: "in_person",
    },
  ];
}

function useLedger(projectId: string) {
  const supabase = useMemo(() => createClient(), []);
  const previewData = useMemo(() => getFinancePreviewLedger(), []);

  const load = useCallback(async () => {
    const { data, error } = await supabase
      .from("business_ledger")
      .select("*")
      .eq("project_id", projectId)
      .order("created_at", { ascending: false });

    if (error) throw error;

    return (data ?? []) as BusinessLedgerRow[];
  }, [projectId, supabase]);

  return useFinanceQuery(load, previewData);
}

function useDebts(projectId: string) {
  const supabase = useMemo(() => createClient(), []);
  const previewData = useMemo(() => getFinancePreviewDebts(), []);

  const load = useCallback(async () => {
    const { data, error } = await supabase
      .from("business_debts")
      .select("*")
      .eq("project_id", projectId)
      .order("created_at", { ascending: false });

    if (error) throw error;

    return (data ?? []) as BusinessDebtsRow[];
  }, [projectId, supabase]);

  return useFinanceQuery(load, previewData);
}

// =====================================================
// 1. TOTAL REVENUE
// =====================================================

export function TotalRevenueCard({
  projectId,
}: {
  projectId: string;
}) {
  const { data, loading, error } = useLedger(projectId);

  const totals = useMemo(
    () => calculateFinance(data ?? []),
    [data]
  );

  return (
    <div className="h-full">
      {loading ? (
        <div className={cardClass}><LoadingBlock /></div>
      ) : error ? (
        <div className={cardClass}><ErrorBlock message={error} /></div>
      ) : (
        <MetricCard
          title="Total revenue"
          value={formatMoney(totals.revenue)}
          subtitle={`${formatMoney(totals.sales)} sales · ${formatMoney(totals.income)} other income`}
          icon={TrendingUp}
          color="blue"
        />
      )}
    </div>
  );
}

// =====================================================
// 2. NET PROFIT
// =====================================================

export function NetProfitCard({
  projectId,
}: {
  projectId: string;
}) {
  const { data, loading, error } = useLedger(projectId);

  const totals = calculateFinance(data ?? []);

  return (
    <div className="h-full">
      {loading ? (
        <div className={cardClass}><LoadingBlock /></div>
      ) : error ? (
        <div className={cardClass}><ErrorBlock message={error} /></div>
      ) : (
        <MetricCard
          title="Net profit"
          value={formatMoney(totals.profit)}
          subtitle="Revenue minus business expenses"
          icon={Wallet}
          color={totals.profit >= 0 ? "green" : "red"}
        />
      )}
    </div>
  );
}

// =====================================================
// 3. TOTAL EXPENSES
// =====================================================

export function TotalExpensesCard({
  projectId,
}: {
  projectId: string;
}) {
  const { data, loading, error } = useLedger(projectId);

  const totals = calculateFinance(data ?? []);

  return (
    <div className="h-full">
      {loading ? (
        <div className={cardClass}><LoadingBlock /></div>
      ) : error ? (
        <div className={cardClass}><ErrorBlock message={error} /></div>
      ) : (
        <MetricCard
          title="Total expenses"
          value={formatMoney(totals.expenses)}
          subtitle="All recorded business expenses"
          icon={TrendingDown}
          color="red"
        />
      )}
    </div>
  );
}

// =====================================================
// 4. OUTSTANDING DEBT
// =====================================================

export function OutstandingDebtCard({
  projectId,
}: {
  projectId: string;
}) {
  const { data, loading, error } = useDebts(projectId);

  const total = (data ?? []).reduce(
    (sum, debt) => sum + getDebtBalance(debt),
    0
  );

  return (
    <div className="h-full">
      {loading ? (
        <div className={cardClass}><LoadingBlock /></div>
      ) : error ? (
        <div className={cardClass}><ErrorBlock message={error} /></div>
      ) : (
        <MetricCard
          title="Outstanding debt"
          value={formatMoney(total)}
          subtitle={`${(data ?? []).filter((d) => getDebtBalance(d) > 0).length} customers owing money`}
          icon={HandCoins}
          color="orange"
        />
      )}
    </div>
  );
}

// =====================================================
// 5. DEBT COLLECTED
// =====================================================

export function DebtCollectedCard({
  projectId,
}: {
  projectId: string;
}) {
  const supabase = useMemo(() => createClient(), []);

  const load = useCallback(async () => {
    const { data: debts, error: debtError } = await supabase
      .from("business_debts")
      .select("id")
      .eq("project_id", projectId);

    if (debtError) throw debtError;

    const ids = (debts ?? []).map((debt) => debt.id);

    if (!ids.length) return 0;

    const { data, error } = await supabase
      .from("debt_payments")
      .select("amount")
      .in("debt_id", ids);

    if (error) throw error;

    return (data ?? []).reduce(
      (sum, payment) => sum + Number(payment.amount),
      0
    );
  }, [projectId, supabase]);

  const { data, loading, error } = useFinanceQuery(load, 230);

  return (
    <div className="h-full">
      {loading ? (
        <div className={cardClass}><LoadingBlock /></div>
      ) : error ? (
        <div className={cardClass}><ErrorBlock message={error} /></div>
      ) : (
        <MetricCard
          title="Debt collected"
          value={formatMoney(data ?? 0)}
          subtitle="Total customer debt repayments"
          icon={CheckCircle2}
          color="green"
        />
      )}
    </div>
  );
}

// =====================================================
// SHARED SVG AREA CHART
// =====================================================

function AreaChart({
  values,
  series,
}: {
  values: Array<Record<string, string | number>>;
  series: Array<{
    key: string;
    label: string;
    color: string;
  }>;
}) {
  const max = Math.max(
    1,
    ...values.flatMap((item) =>
      series.map((line) => Number(item[line.key] ?? 0)),
    ),
  );
  const plottedSeries = series.map((line) => {
    const points = values.map((item, index) => ({
      x: 25 + (index * 550) / Math.max(values.length - 1, 1),
      y: 165 - (Number(item[line.key] ?? 0) / max) * 135,
    }));
    const path = points
      .map((point, index) => `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`)
      .join(" ");
    const area = `${path} L ${points[points.length - 1]?.x ?? 575} 180 L ${points[0]?.x ?? 25} 180 Z`;

    return { ...line, points, path, area };
  });

  return (
    <div className="mt-4 w-full">
      <svg
        viewBox="0 0 600 210"
        preserveAspectRatio="none"
        className="h-[200px] w-full overflow-visible sm:h-[240px]"
        role="img"
        aria-label="Financial performance area chart showing daily totals"
      >
        <defs>
          {series.map((line) => (
            <linearGradient
              key={line.key}
              id={`finance-area-${line.key}`}
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop offset="0%" stopColor={line.color} stopOpacity="0.28" />
              <stop offset="100%" stopColor={line.color} stopOpacity="0.01" />
            </linearGradient>
          ))}
        </defs>

        {[40, 80, 120, 160].map((y) => (
          <line
            key={y}
            x1="25"
            x2="575"
            y1={y}
            y2={y}
            stroke="currentColor"
            opacity="0.09"
            strokeDasharray="4 5"
          />
        ))}

        {plottedSeries.map((line) => (
          <g key={line.key}>
            <path
              d={line.area}
              fill={`url(#finance-area-${line.key})`}
            />
            <path
              d={line.path}
              fill="none"
              stroke={line.color}
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {line.points.map((point, index) => (
              <circle
                key={`${line.key}-${index}`}
                cx={point.x}
                cy={point.y}
                r="4"
                fill={line.color}
                stroke="white"
                strokeWidth="2"
              />
            ))}
          </g>
        ))}
      </svg>

      <div className="mt-2 flex justify-between">
        {values.map((item, index) => (
          <span
            key={`${item.label}-${index}`}
            className="text-[10px] font-medium text-slate-500 sm:text-xs"
          >
            {item.label}
          </span>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
        {series.map((line) => (
          <span
            key={line.key}
            className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300"
          >
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: line.color }}
            />
            {line.label}
          </span>
        ))}
      </div>
    </div>
  );
}

export function DailyFinanceCard({
  projectId,
  metric,
}: {
  projectId: string;
  metric: "sales" | "income" | "expenses";
}) {
  const { data, loading, error } = useLedger(projectId);
  const totals = useMemo(
    () => getTodayFinancialTotals(data ?? []),
    [data],
  );

  const config = {
    sales: {
      title: "Sales today",
      subtitle: "Sales recorded today",
      icon: ShoppingBag,
      color: "blue" as const,
    },
    income: {
      title: "Income today",
      subtitle: "Other income recorded today",
      icon: Banknote,
      color: "green" as const,
    },
    expenses: {
      title: "Expenses today",
      subtitle: "Business spending recorded today",
      icon: TrendingDown,
      color: "red" as const,
    },
  }[metric];

  return (
    <div className="h-full">
      {loading ? (
        <div className={cardClass}><LoadingBlock /></div>
      ) : error ? (
        <div className={cardClass}><ErrorBlock message={error} /></div>
      ) : (
        <MetricCard
          title={config.title}
          value={formatMoney(totals[metric])}
          subtitle={config.subtitle}
          icon={config.icon}
          color={config.color}
        />
      )}
    </div>
  );
}

// =====================================================
// 6. SALES CHART
// =====================================================

export function SalesChartCard({
  projectId,
}: {
  projectId: string;
}) {
  const { data, loading, error } = useLedger(projectId);

  const daily = getDailySales(data ?? []);

  const total = daily.reduce(
    (sum, item) => sum + item.sales,
    0
  );

  return (
    <section className={`${cardClass} h-full border-blue-100/80 bg-blue-50/40 dark:border-blue-500/15 dark:bg-blue-500/[0.03]`}>
      <CardTitle
        title="Sales performance"
        subtitle="Daily sales · Last 7 days"
        icon={ShoppingBag}
      />

      {loading ? (
        <LoadingBlock />
      ) : error ? (
        <ErrorBlock message={error} />
      ) : (
        <>
          <p className="mt-5 text-2xl font-bold text-slate-950 dark:text-white">
            {formatMoney(total)}
          </p>

          <AreaChart
            values={daily.map((item) => ({
              label: item.label,
              sales: item.sales,
            }))}
            series={[
              { key: "sales", label: "Sales", color: "#2563EB" },
            ]}
          />
        </>
      )}
    </section>
  );
}

// =====================================================
// 7. FINANCIAL CHART + 270 DEGREE DONUT
// =====================================================

function FinanceDonut({
  income,
  expenses,
}: {
  income: number;
  expenses: number;
}) {
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const arc = circumference * 0.75;
  const startGap = 7;
  const endGap = 7;

  const positiveIncome = Math.max(0, income);
  const positiveExpenses = Math.max(0, expenses);
  const total = positiveIncome + positiveExpenses;
  const segmentGap =
    positiveIncome > 0 && positiveExpenses > 0 ? 6 : 0;
  const visibleArc = arc - startGap - segmentGap - endGap;

  const incomeLength =
    total > 0 ? (positiveIncome / total) * visibleArc : 0;

  const expenseLength =
    total > 0 ? (positiveExpenses / total) * visibleArc : 0;

  return (
    <div className="relative mx-auto my-2 h-48 w-48 sm:h-52 sm:w-52">
      <svg
        viewBox="0 0 180 180"
        className="h-full w-full rotate-[135deg]"
      >
        <circle
          cx="90"
          cy="90"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.10"
          strokeWidth="17"
          strokeDasharray={`${arc} ${circumference - arc}`}
          strokeLinecap="round"
        />

        {total > 0 && (
          <>
            <circle
              cx="90"
              cy="90"
              r={radius}
              fill="none"
              stroke="#2563EB"
              strokeWidth="17"
              strokeDasharray={`${incomeLength} ${circumference - incomeLength}`}
              strokeDashoffset={-startGap}
              strokeLinecap="round"
            />

            <circle
              cx="90"
              cy="90"
              r={radius}
              fill="none"
              stroke="#F59E0B"
              strokeWidth="17"
              strokeDasharray={`${expenseLength} ${circumference - expenseLength}`}
              strokeDashoffset={-(startGap + incomeLength + segmentGap)}
              strokeLinecap="round"
            />
          </>
        )}
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="text-xs text-slate-500">
          Income today
        </span>

        <strong className="max-w-36 break-words text-lg font-bold text-slate-950 dark:text-white">
          {formatMoney(income)}
        </strong>
      </div>
    </div>
  );
}

export function FinancialChartCard({
  projectId,
}: {
  projectId: string;
}) {
  const { data, loading, error } = useLedger(projectId);

  const totals = useMemo(
    () => getTodayFinancialTotals(data ?? []),
    [data],
  );

  return (
    <section className={`${cardClass} h-full border-orange-100/80 bg-orange-50/35 dark:border-orange-500/15 dark:bg-orange-500/[0.03]`}>
      <CardTitle
        title="Today's breakdown"
        subtitle="Income and expenses"
        icon={Wallet}
      />

      {loading ? (
        <LoadingBlock />
      ) : error ? (
        <ErrorBlock message={error} />
      ) : (
        <>
          <FinanceDonut
            income={totals.income}
            expenses={totals.expenses}
          />

          <div className="mt-3 grid grid-cols-2 gap-3">
            <div>
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <span className="h-2.5 w-2.5 rounded-full bg-blue-600" />
                Income
              </div>

              <p className="mt-1 font-semibold text-slate-900 dark:text-white">
                {formatMoney(totals.income)}
              </p>
            </div>

            <div>
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <span className="h-2.5 w-2.5 rounded-full bg-orange-500" />
                Expenses
              </div>

              <p className="mt-1 font-semibold text-slate-900 dark:text-white">
                {formatMoney(totals.expenses)}
              </p>
            </div>
          </div>
        </>
      )}
    </section>
  );
}

export function DailyIncomeExpenseChart({
  projectId,
}: {
  projectId: string;
}) {
  const { data, loading, error } = useLedger(projectId);
  const daily = getDailyFinancials(data ?? []);

  return (
    <section className={`${cardClass} h-full border-blue-100/80 bg-blue-50/35 dark:border-blue-500/15 dark:bg-blue-500/[0.03]`}>
      <CardTitle
        title="Daily income and expenses"
        subtitle="Compare income and spending over the last seven days"
        icon={TrendingUp}
      />

      {loading ? (
        <LoadingBlock />
      ) : error ? (
        <ErrorBlock message={error} />
      ) : (
        <AreaChart
          values={daily.map((item) => ({
            label: item.label,
            income: item.income,
            expenses: item.expenses,
          }))}
          series={[
            { key: "income", label: "Income", color: "#2563EB" },
            { key: "expenses", label: "Expenses", color: "#F59E0B" },
          ]}
        />
      )}
    </section>
  );
}

// =====================================================
// 8. RECENT TRANSACTIONS
// =====================================================

export function RecentTransactionsCard({
  projectId,
}: {
  projectId: string;
}) {
  const supabase = useMemo(() => createClient(), []);

  const load = useCallback(async () => {
    const { data, error } = await supabase
      .from("business_ledger")
      .select("*")
      .eq("project_id", projectId)
      .order("created_at", { ascending: false })
      .limit(7);

    if (error) throw error;

    return (data ?? []) as BusinessLedgerRow[];
  }, [projectId, supabase]);

  const previewData = useMemo(() => getFinancePreviewLedger(), []);
  const { data, loading, error } = useFinanceQuery(load, previewData);

  const styles: Record<string, string> = {
    sale: "bg-green-50 text-green-600 dark:bg-green-500/10",
    income: "bg-blue-50 text-blue-600 dark:bg-blue-500/10",
    capital: "bg-blue-50 text-blue-600 dark:bg-blue-500/10",
    expense: "bg-red-50 text-red-600 dark:bg-red-500/10",
    debt: "bg-orange-50 text-orange-600 dark:bg-orange-500/10",
  };

  return (
    <section className={`${cardClass} h-full`}>
      <CardTitle
        title="Recent transactions"
        subtitle="Latest business ledger records"
        icon={Receipt}
      />

      {loading ? (
        <LoadingBlock />
      ) : error ? (
        <ErrorBlock message={error} />
      ) : !data?.length ? (
        <EmptyBlock message="No transactions recorded yet." />
      ) : (
        <div className="mt-5 divide-y divide-slate-100 dark:divide-slate-800">
          {data.map((item) => {
            const positive =
              item.type === "sale" ||
              item.type === "income" ||
              item.type === "capital";

            return (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 py-3"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className={`rounded-xl p-2.5 ${styles[item.type] ?? styles.debt}`}>
                    {positive ? (
                      <ArrowUpRight size={17} />
                    ) : (
                      <ArrowDownRight size={17} />
                    )}
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold capitalize text-slate-900 dark:text-white">
                      {item.type}
                    </p>

                    <p className={`truncate text-xs ${mutedClass}`}>
                      {item.description || "No description"}
                    </p>

                    <p className="mt-1 text-[10px] text-slate-400">
                      {new Date(item.created_at).toLocaleString("en-GH")}
                    </p>
                  </div>
                </div>

                <p className={`shrink-0 text-sm font-bold ${positive ? "text-green-600" : "text-red-500"}`}>
                  {positive ? "+" : "-"}
                  {formatMoney(Number(item.amount))}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

// =====================================================
// 9. CUSTOMER DEBTS
// =====================================================

export function CustomerDebtsCard({
  projectId,
  onRecordPayment,
}: {
  projectId: string;
  onRecordPayment: (debt: BusinessDebtsRow) => void;
}) {
  const { data, loading, error } = useDebts(projectId);
  const { previewMode } = useFinanceDashboardState();

  const owing = (data ?? []).filter(
    (debt) => getDebtBalance(debt) > 0
  );

  return (
    <section className={`${cardClass} h-full`}>
      <CardTitle
        title="Customers who owe"
        subtitle="Outstanding customer balances"
        icon={HandCoins}
      />

      {loading ? (
        <LoadingBlock />
      ) : error ? (
        <ErrorBlock message={error} />
      ) : !owing.length ? (
        <EmptyBlock message="All customer debts are cleared." />
      ) : (
        <div className="mt-5 space-y-3">
          {owing.slice(0, 7).map((debt) => (
            <div
              key={debt.id}
              className="rounded-xl border border-slate-100 p-3 dark:border-slate-800"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                    {debt.full_name}
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    {debt.phone_number || "No phone number"}
                  </p>
                </div>

                <span className="rounded-full bg-orange-50 px-2.5 py-1 text-[10px] font-semibold text-orange-600 dark:bg-orange-500/10">
                  {debt.status.replace("_", " ")}
                </span>
              </div>

              <div className="mt-3 flex items-end justify-between gap-2">
                <div>
                  <p className="text-xs text-slate-500">Remaining balance</p>

                  <p className="mt-1 font-bold text-orange-600">
                    {formatMoney(getDebtBalance(debt))}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onRecordPayment(debt)}
                  disabled={previewMode}
                  className="rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {previewMode ? "Sample only" : "Add payment"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

// =====================================================
// 10. RECENT DEBT PAYMENTS
// =====================================================

export function RecentDebtPaymentsCard({
  projectId,
}: {
  projectId: string;
}) {
  const supabase = useMemo(() => createClient(), []);

  const load = useCallback(async () => {
    const { data: debts, error: debtError } = await supabase
      .from("business_debts")
      .select("id,full_name")
      .eq("project_id", projectId);

    if (debtError) throw debtError;

    if (!debts?.length) return [];

    const { data: payments, error } = await supabase
      .from("debt_payments")
      .select("*")
      .in("debt_id", debts.map((debt) => debt.id))
      .order("created_at", { ascending: false })
      .limit(7);

    if (error) throw error;

    return (payments ?? []).map((payment) => ({
      ...payment,
      customer: debts.find(
        (debt) => debt.id === payment.debt_id
      )?.full_name ?? "Customer",
    }));
  }, [projectId, supabase]);

  const previewData = useMemo(
    () => [
      {
        id: "preview-payment-1",
        debt_id: "preview-debt-1",
        amount: 150,
        payment_method: "Cash",
        note: "Part payment",
        created_at: getFinancePreviewDate(0),
        customer: "Ama Osei",
      },
      {
        id: "preview-payment-2",
        debt_id: "preview-debt-2",
        amount: 80,
        payment_method: "Mobile money",
        note: null,
        created_at: getFinancePreviewDate(2),
        customer: "Kofi Mensah",
      },
    ],
    [],
  );
  const { data, loading, error } = useFinanceQuery(load, previewData);

  return (
    <section className={`${cardClass} h-full`}>
      <CardTitle
        title="Recent debt payments"
        subtitle="Latest customer repayments"
        icon={CreditCard}
      />

      {loading ? (
        <LoadingBlock />
      ) : error ? (
        <ErrorBlock message={error} />
      ) : !data?.length ? (
        <EmptyBlock message="No debt payments recorded yet." />
      ) : (
        <div className="mt-5 divide-y divide-slate-100 dark:divide-slate-800">
          {data.map((payment) => (
            <div
              key={payment.id}
              className="flex items-center justify-between gap-3 py-3"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                  {payment.customer}
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  {new Date(payment.created_at).toLocaleDateString("en-GH")}
                </p>
              </div>

              <p className="shrink-0 font-semibold text-green-600">
                +{formatMoney(Number(payment.amount))}
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

// =====================================================
// 11. FINANCIAL ACTION DIALOGS
// =====================================================

function Dialog({
  title,
  children,
  onClose,
  compact = false,
}: {
  title: string;
  children: React.ReactNode;
  onClose: () => void;
  compact?: boolean;
}) {
  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className={`w-full overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-[#111827] ${
          compact
            ? "max-h-[min(85dvh,38rem)] max-w-lg p-4 sm:p-5"
            : "max-h-[90vh] max-w-md p-5"
        }`}
      >
        <div className={`flex items-center justify-between ${compact ? "mb-4" : "mb-5"}`}>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            {title}
          </h3>

          <button
            onClick={onClose}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X size={19} />
          </button>
        </div>

        {children}
      </div>
    </div>
  );
}

function FormField({
  label,
  wrapperClassName = "",
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  wrapperClassName?: string;
}) {
  return (
    <label className={`block space-y-2 ${wrapperClassName}`}>
      <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
        {label}
      </span>

      <input
        {...props}
        className={`w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-900 dark:text-white ${props.className ?? ""}`}
      />
    </label>
  );
}

function FormMessage({ message }: { message: string }) {
  return (
    <p className="rounded-xl bg-red-50 p-3 text-sm text-red-600 dark:bg-red-500/10 dark:text-red-400">
      {message}
    </p>
  );
}

function FormButton({
  loading,
  children,
}: {
  loading: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      disabled={loading}
      type="submit"
      className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {loading && <Loader2 size={17} className="animate-spin" />}
      {children}
    </button>
  );
}

export function AddCapitalDialog({
  projectId,
  open,
  onClose,
}: {
  projectId: string;
  open: boolean;
  onClose: () => void;
}) {
  const supabase = useMemo(() => createClient(), []);

  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!open) return null;

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setError("");

    const value = Number(amount);

    if (!Number.isFinite(value) || value <= 0) {
      setError("Enter a valid amount greater than zero.");
      return;
    }

    setLoading(true);

    try {
      const { data: auth, error: authError } =
        await supabase.auth.getUser();

      if (authError || !auth.user) {
        throw new Error("Please sign in again.");
      }

      const { error: insertError } = await supabase
        .from("business_ledger")
        .insert({
          project_id: projectId,
          user_id: auth.user.id,
          type: "capital",
          amount: value,
          description: description.trim() || "Owner business capital",
        });

      if (insertError) throw insertError;

      setAmount("");
      setDescription("");
      onClose();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to add capital."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog title="Add business capital" onClose={onClose}>
      <form onSubmit={submit} className="space-y-4">
        <div className="rounded-xl bg-blue-50 p-3 text-sm text-blue-700 dark:bg-blue-500/10 dark:text-blue-300">
          Owner investment is recorded as capital. It does not increase sales or profit.
        </div>

        <FormField
          label="Amount (GH₵)"
          type="number"
          min="0.01"
          step="0.01"
          required
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="0.00"
        />

        <FormField
          label="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="e.g. Initial business investment"
        />

        {error && <FormMessage message={error} />}

        <FormButton loading={loading}>
          Add capital
        </FormButton>
      </form>
    </Dialog>
  );
}

export function CreateDebtDialog({
  projectId,
  open,
  onClose,
}: {
  projectId: string;
  open: boolean;
  onClose: () => void;
}) {
  const supabase = useMemo(() => createClient(), []);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!open) return null;

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setError("");

    const value = Number(amount);

    if (!name.trim() || !Number.isFinite(value) || value <= 0) {
      setError("Enter a customer name and a valid debt amount.");
      return;
    }

    setLoading(true);

    try {
      const { data: auth, error: authError } =
        await supabase.auth.getUser();

      if (authError || !auth.user) {
        throw new Error("Please sign in again.");
      }

      // Record the credit sale as a sale.
      const { data: debt, error: debtError } = await supabase
        .from("business_debts")
        .insert({
          project_id: projectId,
          full_name: name.trim(),
          phone_number: phone.trim() || null,
          amount: value,
          amount_paid: 0,
          balance: value,
          description: description.trim() || null,
          due_date: dueDate || null,
          status: "pending",
        })
        .select("id")
        .single();

      if (debtError) throw debtError;

      const { error: ledgerError } = await supabase
        .from("business_ledger")
        .insert({
          project_id: projectId,
          user_id: auth.user.id,
          type: "sale",
          amount: value,
          description: `Credit sale: ${name.trim()}`,
        });

      if (ledgerError) {
        // Compensate for a failed ledger insertion.
        await supabase
          .from("business_debts")
          .delete()
          .eq("id", debt.id)
          .eq("project_id", projectId);

        throw ledgerError;
      }

      setName("");
      setPhone("");
      setAmount("");
      setDescription("");
      setDueDate("");
      onClose();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to create debt."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog title="Create customer debt" onClose={onClose} compact>
      <form onSubmit={submit} className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <FormField
          wrapperClassName="sm:col-span-2 !space-y-1"
          label="Customer full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Customer name"
          required
        />

        <FormField
          wrapperClassName="!space-y-1"
          label="Phone number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Customer phone"
        />

        <FormField
          wrapperClassName="!space-y-1"
          label="Credit sale amount (GH₵)"
          type="number"
          min="0.01"
          step="0.01"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="0.00"
          required
        />

        <FormField
          wrapperClassName="!space-y-1"
          label="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="What was purchased?"
        />

        <FormField
          wrapperClassName="!space-y-1"
          label="Due date"
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />

        {error && (
          <div className="sm:col-span-2">
            <FormMessage message={error} />
          </div>
        )}

        <div className="sm:col-span-2">
          <FormButton loading={loading}>Create debt</FormButton>
        </div>
      </form>
    </Dialog>
  );
}

export function RecordDebtPaymentDialog({
  projectId,
  debt,
  onClose,
}: {
  projectId: string;
  debt: BusinessDebtsRow | null;
  onClose: () => void;
}) {
  const supabase = useMemo(() => createClient(), []);

  const [amount, setAmount] = useState("");
  const [method, setMethod] = useState("");
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!debt) return null;

  const activeDebt = debt;
  const balance = getDebtBalance(activeDebt);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setError("");

    const value = Number(amount);

    if (!Number.isFinite(value) || value <= 0 || value > balance) {
      setError("Enter a payment greater than zero and not above the remaining balance.");
      return;
    }

    setLoading(true);

    try {
      // Re-read the debt to avoid using an outdated balance.
      const { data: current, error: fetchError } = await supabase
        .from("business_debts")
        .select("*")
        .eq("id", activeDebt.id)
        .eq("project_id", projectId)
        .single();

      if (fetchError) throw fetchError;

      const currentBalance = getDebtBalance(current as BusinessDebtsRow);

      if (value > currentBalance) {
        throw new Error("The customer's balance has changed. Please try again.");
      }

      const nextPaid = Number(current.amount_paid) + value;
      const nextBalance = Math.max(0, currentBalance - value);

      // Save the actual repayment.
      const { error: paymentError } = await supabase
        .from("debt_payments")
        .insert({
          debt_id: activeDebt.id,
          amount: value,
          payment_method: method.trim() || null,
          note: note.trim() || null,
        });

      if (paymentError) throw paymentError;

      // Update the debt's outstanding balance.
      const { error: updateError } = await supabase
        .from("business_debts")
        .update({
          amount_paid: nextPaid,
          balance: nextBalance,
          status: nextBalance === 0 ? "paid" : "partially_paid",
          updated_at: new Date().toISOString(),
        })
        .eq("id", activeDebt.id)
        .eq("project_id", projectId);

      if (updateError) {
        throw new Error(
          "Payment was recorded, but the debt balance update failed. Please reconcile this payment before recording another."
        );
      }

      onClose();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to record payment."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog title="Record debt payment" onClose={onClose}>
      <form onSubmit={submit} className="space-y-4">
        <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800">
          <p className="text-sm font-semibold text-slate-900 dark:text-white">
            {activeDebt.full_name}
          </p>

          <p className="mt-2 text-xs text-slate-500">
            Remaining balance
          </p>

          <p className="text-2xl font-bold text-orange-600">
            {formatMoney(balance)}
          </p>
        </div>

        <FormField
          label="Payment amount (GH₵)"
          type="number"
          min="0.01"
          max={balance}
          step="0.01"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="0.00"
          required
        />

        <FormField
          label="Payment method"
          value={method}
          onChange={(e) => setMethod(e.target.value)}
          placeholder="e.g. Cash, Mobile Money"
        />

        <FormField
          label="Note"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Optional note"
        />

        {error && <FormMessage message={error} />}

        <FormButton loading={loading}>
          Record payment
        </FormButton>
      </form>
    </Dialog>
  );
}

// =====================================================
// FINANCIAL ACTIONS CARD
// =====================================================

export function FinancialActionsCard({
  projectId,
  onCreateDebt,
  onAddCapital,
}: {
  projectId: string;
  onCreateDebt: () => void;
  onAddCapital: () => void;
}) {
  return (
    <section className={`${cardClass} h-full`}>
      <CardTitle
        title="Financial actions"
        subtitle="Manage your business finances"
        icon={BriefcaseBusiness}
      />

      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <button
          onClick={onAddCapital}
          className="flex items-center gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4 text-left transition hover:border-blue-300 hover:bg-blue-100 dark:border-blue-500/20 dark:bg-blue-500/10 dark:hover:bg-blue-500/20"
        >
          <div className="rounded-xl bg-blue-600 p-2.5 text-white">
            <Plus size={20} />
          </div>

          <div>
            <p className="font-semibold text-slate-900 dark:text-white">
              Add capital
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Record owner investment
            </p>
          </div>
        </button>

        <button
          onClick={onCreateDebt}
          className="flex items-center gap-3 rounded-xl border border-orange-100 bg-orange-50 p-4 text-left transition hover:border-orange-300 hover:bg-orange-100 dark:border-orange-500/20 dark:bg-orange-500/10 dark:hover:bg-orange-500/20"
        >
          <div className="rounded-xl bg-orange-500 p-2.5 text-white">
            <HandCoins size={20} />
          </div>

          <div>
            <p className="font-semibold text-slate-900 dark:text-white">
              Create debt
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Record a credit sale
            </p>
          </div>
        </button>
      </div>

      <p className="mt-4 text-xs text-slate-500">
        Debt repayments can be recorded directly from the customer debt section.
      </p>
    </section>
  );
}

// =====================================================
// 12. BUSINESS PROFILE
// =====================================================

export function BusinessProfileCard({
  projectId,
}: {
  projectId: string;
}) {
  const supabase = useMemo(() => createClient(), []);

  const load = useCallback(async () => {
    const { data, error } = await supabase
      .from("project")
      .select("*")
      .eq("id", projectId)
      .single();

    if (error) throw error;

    return data as ProjectRow;
  }, [projectId, supabase]);

  const { data, loading, error } = useFinanceQuery(load);

  return (
    <section className={`${cardClass} h-full`}>
      <CardTitle
        title="Business profile"
        subtitle="Your registered business"
        icon={BriefcaseBusiness}
      />

      {loading ? (
        <LoadingBlock />
      ) : error ? (
        <ErrorBlock message={error} />
      ) : !data ? (
        <EmptyBlock message="Business profile unavailable." />
      ) : (
        <div className="mt-5">
          <div className="flex items-center gap-3">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-xl font-bold text-white">
              {data.business_name?.charAt(0).toUpperCase() || "B"}
            </div>

            <div className="min-w-0">
              <h4 className="truncate font-bold text-slate-900 dark:text-white">
                {data.business_name}
              </h4>

              <p className="mt-1 text-xs text-slate-500">
                {data.category}
              </p>
            </div>
          </div>

          {data.description && (
            <p className="mt-4 line-clamp-3 text-sm text-slate-500">
              {data.description}
            </p>
          )}

          <div className="mt-4 flex items-center gap-2 text-sm text-slate-500">
            <MapPin size={16} className="shrink-0 text-blue-600" />

            <span>
              {[
                data.village,
                data.town,
                data.city,
                data.country,
              ]
                .filter(Boolean)
                .join(", ") || "Location not provided"}
            </span>
          </div>

          <div className="mt-4 flex items-center gap-2 text-xs text-slate-400">
            <CalendarDays size={15} />

            Registered{" "}
            {data.created_at
              ? new Date(data.created_at).toLocaleDateString("en-GH")
              : "Date unavailable"}
          </div>
        </div>
      )}
    </section>
  );
}

// =====================================================
// ACTION CONTROLLER
// =====================================================

export function FinanceActionDialogs({
  projectId,
  capitalOpen,
  debtOpen,
  selectedDebt,
  onCloseCapital,
  onCloseDebt,
  onClosePayment,
}: {
  projectId: string;
  capitalOpen: boolean;
  debtOpen: boolean;
  selectedDebt: BusinessDebtsRow | null;
  onCloseCapital: () => void;
  onCloseDebt: () => void;
  onClosePayment: () => void;
}) {
  return (
    <>
      <AddCapitalDialog
        projectId={projectId}
        open={capitalOpen}
        onClose={onCloseCapital}
      />

      <CreateDebtDialog
        projectId={projectId}
        open={debtOpen}
        onClose={onCloseDebt}
      />

      <RecordDebtPaymentDialog
        projectId={projectId}
        debt={selectedDebt}
        onClose={onClosePayment}
      />
    </>
  );
}