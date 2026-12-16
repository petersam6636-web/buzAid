
"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { createClient } from "@/lib/supabase/client";

interface FinanceRealtimeContextType {
  revision: number;
}

const FinanceRealtimeContext =
  createContext<FinanceRealtimeContextType>({
    revision: 0,
  });

export function FinanceRealtimeProvider({
  projectId,
  children,
}: {
  projectId: string;
  children: ReactNode;
}) {
  const supabase = useMemo(() => createClient(), []);
  const [revision, setRevision] = useState(0);

  useEffect(() => {
    if (!projectId) return;

    const channel = supabase
      .channel(`business-finance-${projectId}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "business_ledger",
          filter: `project_id=eq.${projectId}`,
        },
        () => setRevision((value) => value + 1)
      )
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "business_debts",
          filter: `project_id=eq.${projectId}`,
        },
        () => setRevision((value) => value + 1)
      )
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "debt_payments",
        },
        () => setRevision((value) => value + 1)
      )
      .subscribe();

    return () => {
      void supabase.removeChannel(channel);
    };
  }, [supabase, projectId]);

  return (
    <FinanceRealtimeContext.Provider value={{ revision }}>
      {children}
    </FinanceRealtimeContext.Provider>
  );
}

export function useFinanceRevision() {
  return useContext(FinanceRealtimeContext).revision;
}