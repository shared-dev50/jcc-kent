import { createClient, type QueryParams, type SanityClient } from "next-sanity";

import { apiVersion, dataset, isSanityConfigured, projectId } from "../env";

let cachedClient: SanityClient | null = null;

/**
 * Returns a configured read-only Sanity client, or null if Sanity environment
 * variables have not been configured yet.
 *
 * Server-only read tokens are only attached on the server and never exposed to
 * browser bundles.
 */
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

  return client.fetch<T>(query, params, {
    next: {
      revalidate: tags.length > 0 ? false : revalidate,
      tags,
    },
  });
}
