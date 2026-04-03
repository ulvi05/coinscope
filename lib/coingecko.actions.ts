"use server";

import qs from "query-string";

const BASE_URL = process.env.COINGECKO_API_BASE_URL;
const API_KEY = process.env.COINGECKO_API_KEY;

if (!BASE_URL) throw new Error("Could not get Base url");
if (!API_KEY) throw new Error("Could not get API key");

/**
 * Fetches and returns a JSON response from the CoinGecko API for the given endpoint.
 *
 * Builds a request URL by appending `endpoint` to the configured base URL, merging `params`
 * with the required `api_key`, omitting empty or null query values, and performing a `fetch`
 * with JSON headers and Next.js revalidation control.
 *
 * @param endpoint - Path appended to the CoinGecko base URL (no leading slash required)
 * @param params - Optional query parameters to include in the request; values that are `""` or `null` are omitted
 * @param revalidate - Cache revalidation time in seconds passed to Next.js fetch (default: `60`)
 * @returns The parsed JSON response cast to `T`
 * @throws Error if the HTTP response status is not OK; the error message includes the status and any returned error text
 */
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
    const errorBody: CoinGeckoErrorBody = await response
      .json()
      .catch(() => null);
    throw new Error(
      `CoinGecko request failed: ${response.status}: ${errorBody.error || response.statusText}`
    );
  }

  return (await response.json()) as T;
}
