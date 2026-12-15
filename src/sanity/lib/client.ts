import { createClient, type QueryParams, type SanityClient } from "next-sanity";

import { apiVersion, dataset, isSanityConfigured, projectId } from "../env";

let cachedClient: SanityClient | null = null;

export function getSanityClient(): SanityClient | null {
  if (!isSanityConfigured) {
    return null;
  }

  if (cachedClient) {
    return cachedClient;
  }

  const serverToken =
    typeof window === "undefined" ? process.env.SANITY_API_READ_TOKEN : undefined;

  cachedClient = createClient({
    projectId,
    dataset,
    apiVersion,
    useCdn: !serverToken,
    perspective: "published",
    token: serverToken || undefined,
  });

  return cachedClient;
}

export interface SanityFetchOptions {
  query: string;
  params?: QueryParams;
  revalidate?: number | false;
  tags?: string[];
}

export async function sanityFetch<T>({
  query,
  params = {},
  revalidate = 60,
  tags = [],
}: SanityFetchOptions): Promise<T | null> {
  const client = getSanityClient();
  if (!client) {
    return null;
  }

  try {
    return await client.fetch<T>(query, params, {
      next: {
        revalidate,
        tags,
      },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.warn(`Sanity query failed; using verified fallback content (${message})`);
    return null;
  }
}
