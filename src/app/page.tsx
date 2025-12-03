import { getTvlStats, getApyStats } from "@/lib/loanStatsApi";
import { ChartTabs } from "@/components/chart-tabs";

export const dynamic = "force-dynamic"; // or use cache: "no-store" in fetch

export default async function HomePage() {
  // Fetch both endpoints in parallel
  const [tvl, apy] = await Promise.all([getTvlStats(), getApyStats()]);

  return (
    <main className="flex min-h-screen justify-center bg-gradient-to-b from-background to-muted px-4 py-10">
      <div className="w-full max-w-5xl space-y-8">
        <header className="space-y-2">
          <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
            Loan Stats — XUSDC
          </h1>
          <p className="max-w-xl text-sm text-muted-foreground md:text-base">
            View the last 7 days of Total Value Locked (TVL) and APY for the
            XUSDC lending markets. Use the tabs to switch between metrics.
          </p>
        </header>

        <ChartTabs tvl={tvl} apy={apy} />
      </div>
    </main>
  );
}
