
import type {
  BusinessLedgerRow,
  BusinessDebtsRow,
} from "@/types/database";

export type FinanceLedgerType =
  | "sale"
  | "expense"
  | "income"
  | "debt"
  | "capital";

export function formatMoney(value: number) {
  return new Intl.NumberFormat("en-GH", {
    style: "currency",
    currency: "GHS",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value || 0);
}

export function getDebtBalance(debt: BusinessDebtsRow) {
  return Math.max(
    0,
    debt.balance ?? debt.amount - debt.amount_paid
  );
}

export function calculateFinance(
  records: BusinessLedgerRow[]
) {
  const sales = records
    .filter((item) => item.type === "sale")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const income = records
    .filter((item) => item.type === "income")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const expenses = records
    .filter((item) => item.type === "expense")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const capital = records
    .filter((item) => item.type === "capital")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const profit = sales + income - expenses;

  return {
    sales,
    income,
    expenses,
    capital,
    revenue: sales + income,
    profit,
  };
}

export function getLastSevenDays() {
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date();

    date.setHours(0, 0, 0, 0);
    date.setDate(date.getDate() - (6 - index));

    return {
      date,
      key: [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, "0"),
        String(date.getDate()).padStart(2, "0"),
      ].join("-"),
      label: date.toLocaleDateString("en-GH", {
        weekday: "short",
      }),
    };
  });
}

export function getDailySales(records: BusinessLedgerRow[]) {
  const days = getLastSevenDays();

  return days.map((day) => {
    const sales = records
      .filter((record) => {
        const date = new Date(record.created_at);

        const key = [
          date.getFullYear(),
          String(date.getMonth() + 1).padStart(2, "0"),
          String(date.getDate()).padStart(2, "0"),
        ].join("-");

        return key === day.key && record.type === "sale";
      })
      .reduce((sum, record) => sum + Number(record.amount), 0);

    return {
      ...day,
      sales,
    };
  });
}

export function getDailyFinancials(
  records: BusinessLedgerRow[]
) {
  return getLastSevenDays().map((day) => {
    const matching = records.filter((record) => {
      const date = new Date(record.created_at);

      const key = [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, "0"),
        String(date.getDate()).padStart(2, "0"),
      ].join("-");

      return key === day.key;
    });

    const sales = matching
      .filter((item) => item.type === "sale")
      .reduce((sum, item) => sum + Number(item.amount), 0);

    const income = matching
      .filter((item) => item.type === "income")
      .reduce((sum, item) => sum + Number(item.amount), 0);

    const expenses = matching
      .filter((item) => item.type === "expense")
      .reduce((sum, item) => sum + Number(item.amount), 0);

    return {
      label: day.label,
      revenue: sales + income,
      expenses,
      profit: sales + income - expenses,
    };
  });
}