
"use client";

import dynamic from "next/dynamic";
import { PieChart } from "lucide-react";

import DashboardCard from "./DashboardCard";
import type { QueueStatusCounts } from "./types";

const ReactECharts = dynamic(
  () => import("echarts-for-react"),
  { ssr: false }
);

type Props = {
  counts: QueueStatusCounts;
};

export default function QueueStatusChart({ counts }: Props) {
  const items = [
    {
      name: "Waiting",
      value: counts.waiting,
      color: "#F59E0B",
    },
    {
      name: "Called",
      value: counts.called,
      color: "#3B82F6",
    },
    {
      name: "Served",
      value: counts.served,
      color: "#10B981",
    },
    {
      name: "Cancelled",
      value: counts.cancelled,
      color: "#F43F5E",
    },
  ];

  const total = items.reduce((sum, item) => sum + item.value, 0);

  const option = {
    animationDuration: 900,

    tooltip: {
      trigger: "item",
      backgroundColor: "#0F172A",
      borderWidth: 0,
      textStyle: {
        color: "#FFFFFF",
      },

      formatter: (params: {
        name: string;
        value: number;
        percent: number;
      }) => {
        return `${params.name}: ${params.value} (${params.percent}%)`;
      },
    },

    series: [
      {
        name: "Queue status",
        type: "pie",
        roseType: "area",
        radius: ["24%", "76%"],
        center: ["50%", "50%"],
        padAngle: 4,
        avoidLabelOverlap: true,
        itemStyle: {
          borderColor: "transparent",
          borderWidth: 4,
          borderRadius: 5,
        },

        label: {
          show: false,
        },

        emphasis: {
          scale: true,
          scaleSize: 7,
        },

        data: items.map((item) => ({
          name: item.name,
          value: item.value,
          itemStyle: {
            color: item.color,
          },
        })),
      },
    ],
  };

  return (
    <DashboardCard
      title="Queue status"
      description="Nightingale view of your queues by status"
      icon={<PieChart size={19} />}
      action={
        <span className="rounded-full bg-blue-50 px-2.5 py-1.5 text-[10px] font-bold text-blue-700 dark:bg-blue-500/10 dark:text-blue-300">
          {total} total
        </span>
      }
    >
      {total === 0 ? (
        <div className="flex h-[230px] items-center justify-center text-center text-xs text-slate-400">
          No queue status data available yet.
        </div>
      ) : (
        <div className="relative h-[210px] min-w-0 sm:h-[230px]">
          <ReactECharts
            option={option}
            notMerge
            lazyUpdate
            autoResize
            style={{
              height: "100%",
              width: "100%",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center"
          >
            <span className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              {total.toLocaleString()}
            </span>
            <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">
              queues
            </span>
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 gap-x-3 gap-y-3 border-t border-slate-100 pt-4 dark:border-slate-800">
        {items.map((item) => (
          <div key={item.name} className="flex items-center gap-2">
            <span
              className="h-2.5 w-2.5 shrink-0 rounded-full"
              style={{ backgroundColor: item.color }}
            />

            <span className="min-w-0 truncate text-xs text-slate-500 dark:text-slate-400">
              {item.name}
            </span>

            <span className="ml-auto text-xs font-bold text-slate-900 dark:text-white">
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </DashboardCard>
  );
}