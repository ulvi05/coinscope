"use server";

import qs from "query-string";

const BASE_URL = process.env.COINGECKO_API_BASE_URL;
const API_KEY = process.env.COINGECKO_API_KEY;

if (!BASE_URL) throw new Error("Could not get Base url");
if (!API_KEY) throw new Error("Could not get API key");

export async function fetcher<T>(
  endpoint: string,
  params?: QueryParams,
  revalidate = 60
): Promise<T> {
  const url = qs.stringifyUrl(
    {
      url: `${BASE_URL}/${endpoint}`,
      query: {
        ...params,
        api_key: API_KEY,
      },
    },
    { skipEmptyString: true, skipNull: true }
  );

  const response = await fetch(url, {
    headers: {
      "x-cg-demo-api-key": API_KEY,
      "Content-Type": "application/json",
    } as Record<string, string>,
    next: { revalidate },
  });

  if (!response.ok) {
    const errorBody: CoinGeckoErrorBody | null = await response
      .json()
      .catch(() => null);
    throw new Error(
      `CoinGecko request failed: ${response.status}: ${errorBody?.error ?? response.statusText}`
    );
  }

  return (await response.json()) as T;
}

export async function searchCoins(query: string): Promise<SearchCoin[]> {
  if (!query) return [];

  const data = await fetcher<{ coins: SearchCoin[] }>("search", { query });
  return data.coins;
}

export async function getTrendingCoins(): Promise<TrendingCoin[]> {
  const data = await fetcher<{ coins: TrendingCoin[] }>("search/trending");
  return data.coins;
}

export async function getCoinMarkets(ids: string[]): Promise<MarketCoin[]> {
  if (!ids.length) return [];

  return fetcher<MarketCoin[]>("coins/markets", {
    vs_currency: "usd",
    ids: ids.join(","),
    per_page: ids.length,
    sparkline: false,
  });
}
