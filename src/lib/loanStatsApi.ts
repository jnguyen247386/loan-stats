import type { TvlResponse, ApyResponse } from "@/types/loanStats";

const BASE_URL = "https://identity.api.prod.metalx.com/v1/loan/stats";

async function safeFetch<T>(url: string): Promise<T> {
  const res = await fetch(url, {
    // Avoid edge caching weirdness; tweak if needed
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch ${url}: ${res.status} ${res.statusText}`);
  }

  const data = (await res.json()) as T;
  return data;
}

export async function getTvlStats(params?: {
  tokenSymbol?: string;
  days?: number;
}): Promise<TvlResponse> {
  const tokenSymbol = params?.tokenSymbol ?? "XUSDC";
  const days = params?.days ?? 7;

  const url = `${BASE_URL}/tvl?token_symbol=${encodeURIComponent(
    tokenSymbol,
  )}&days=${days}`;

  return safeFetch<TvlResponse>(url);
}

export async function getApyStats(params?: {
  tokenSymbol?: string;
  days?: number;
}): Promise<ApyResponse> {
  const tokenSymbol = params?.tokenSymbol ?? "XUSDC";
  const days = params?.days ?? 7;

  const url = `${BASE_URL}/apy?token_symbol=${encodeURIComponent(
    tokenSymbol,
  )}&days=${days}`;

  return safeFetch<ApyResponse>(url);
}
