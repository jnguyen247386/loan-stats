"use client";

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  console.error("Loan stats error:", error);

  return (
    <main className="flex min-h-screen items-center justify-center bg-destructive/5 px-4">
      <div className="w-full max-w-md rounded-2xl border border-destructive/30 bg-background p-6 text-center shadow-sm">
        <h1 className="mb-2 text-lg font-semibold text-destructive">
          Something went wrong
        </h1>
        <p className="mb-4 text-sm text-muted-foreground">
          We couldn&apos;t load loan stats right now. This could be a network
          issue or a temporary problem with the API.
        </p>
        <button
          type="button"
          onClick={() => reset()}
          className="inline-flex items-center justify-center rounded-full border px-4 py-1.5 text-sm font-medium transition hover:bg-destructive hover:text-destructive-foreground"
        >
          Try again
        </button>
      </div>
    </main>
  );
}
