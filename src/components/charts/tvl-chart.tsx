"use client";

import {
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import type { TvlPoint } from "@/types/loanStats";
import { formatCurrencyUSD, formatDateLabel } from "@/lib/format";

type Props = {
  data: TvlPoint[];
};

export function TvlChart({ data }: Props) {
  return (
    <div className="h-[360px] w-full min-w-0 text-sm">
      <ResponsiveContainer>
        <AreaChart data={data} margin={{ top: 16, right: 24, left: 0, bottom: 8 }}>
          <defs>
            <linearGradient id="depositTvl" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopOpacity={0.8} />
              <stop offset="95%" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="borrowTvl" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopOpacity={0.8} />
              <stop offset="95%" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey="date"
            tickFormatter={formatDateLabel}
            tickMargin={8}
          />
          <YAxis
            tickFormatter={(v) => formatCurrencyUSD(Number(v))}
            width={90}
          />
          <Tooltip
            formatter={(value: number, name) => [
              formatCurrencyUSD(value),
              name === "depositTvl" ? "Deposit TVL" : "Borrow TVL",
            ]}
            labelFormatter={formatDateLabel}
          />
          <Legend />
          <Area
            type="monotone"
            dataKey="depositTvl"
            name="Deposit TVL"
            strokeWidth={2}
            fillOpacity={0.5}
            fill="url(#depositTvl)"
          />
          <Area
            type="monotone"
            dataKey="borrowTvl"
            name="Borrow TVL"
            strokeWidth={2}
            fillOpacity={0.5}
            fill="url(#borrowTvl)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
