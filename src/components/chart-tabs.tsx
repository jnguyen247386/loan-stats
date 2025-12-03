"use client";

import type { TvlResponse, ApyResponse } from "@/types/loanStats";
import { Tabs } from "./ui/tabs";
import { TvlChart } from "./charts/tvl-chart";
import { ApyChart } from "./charts/apy-chart";
import { formatCurrencyUSD, formatPercent } from "@/lib/format";

type Props = {
  tvl: TvlResponse;
  apy: ApyResponse;
};

export function ChartTabs({ tvl, apy }: Props) {
  const tabs = [
    { key: "tvl", label: "TVL" },
    { key: "apy", label: "APY" },
  ] as const;

  return (
    <div className="space-y-6">
      <Tabs tabs={tabs} defaultKey="tvl">
        {(active) => (
          <>
            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
              {active === "tvl" ? (
                <>
                  <StatPill
                    label="Avg Deposit TVL"
                    value={formatCurrencyUSD(tvl.avgDepositTvl)}
                  />
                  <StatPill
                    label="Avg Borrow TVL"
                    value={formatCurrencyUSD(tvl.avgBorrowTvl)}
                  />
                  <LastUpdated iso={tvl.lastUpdated} />
                </>
              ) : (
                <>
                  <StatPill
                    label="Avg Deposit APY"
                    value={formatPercent(apy.avgDepositApy)}
                  />
                  <StatPill
                    label="Avg Borrow APY"
                    value={formatPercent(apy.avgBorrowApy)}
                  />
                  <LastUpdated iso={apy.lastUpdated} />
                </>
              )}
            </div>

            <div className="rounded-2xl border bg-background p-4 shadow-sm">
              {active === "tvl" ? (
                <TvlChart data={tvl.chartData} />
              ) : (
                <ApyChart data={apy.chartData} />
              )}
            </div>
          </>
        )}
      </Tabs>
    </div>
  );
}

function StatPill(props: { label: string; value: string }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border bg-muted px-3 py-1">
      <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
        {props.label}
      </span>
      <span className="text-sm font-semibold">{props.value}</span>
    </div>
  );
}

function LastUpdated({ iso }: { iso: string }) {
  const d = new Date(iso);
  const formatted = d.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <span className="text-xs text-muted-foreground">
      Last updated: {formatted}
    </span>
  );
}
