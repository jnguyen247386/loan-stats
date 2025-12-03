export default function Loading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-b from-background to-muted px-4">
      <div className="w-full max-w-3xl space-y-6">
        <div className="space-y-2">
          <div className="h-7 w-64 animate-pulse rounded bg-muted" />
          <div className="h-4 w-80 animate-pulse rounded bg-muted" />
        </div>
        <div className="space-y-4">
          <div className="h-9 w-40 animate-pulse rounded-full bg-muted" />
          <div className="h-[360px] w-full animate-pulse rounded-2xl bg-muted" />
        </div>
      </div>
    </main>
  );
}
