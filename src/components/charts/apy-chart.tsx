"use client";

import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import type { ApyPoint } from "@/types/loanStats";
import { formatDateLabel, formatPercent } from "@/lib/format";

type Props = {
  data: ApyPoint[];
};

export function ApyChart({ data }: Props) {
  return (
    <div className="h-[360px] w-full min-w-0 text-sm">
      <ResponsiveContainer>
        <LineChart data={data} margin={{ top: 16, right: 24, left: 0, bottom: 8 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" tickFormatter={formatDateLabel} tickMargin={8} />
          <YAxis
            tickFormatter={(v) => `${(Number(v) * 100).toFixed(0)}%`}
            width={60}
          />
          <Tooltip
            formatter={(value: number, name) => [
              formatPercent(value),
              name === "depositApy" ? "Deposit APY" : "Borrow APY",
            ]}
            labelFormatter={formatDateLabel}
          />
          <Legend />
          <Line
            type="monotone"
            dataKey="depositApy"
            name="Deposit APY"
            strokeWidth={2}
            dot={{ r: 3 }}
            activeDot={{ r: 5 }}
          />
          <Line
            type="monotone"
            dataKey="borrowApy"
            name="Borrow APY"
            strokeWidth={2}
            dot={{ r: 3 }}
            activeDot={{ r: 5 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
