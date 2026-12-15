export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2026-01-01";

export const dataset =
  process.env.NEXT_PUBLIC_SANITY_DATASET?.trim() || "";

export const projectId =
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID?.trim() || "";

const PROJECT_ID_PATTERN = /^[a-z0-9-]+$/;

export const isSanityConfigured = Boolean(
  projectId && PROJECT_ID_PATTERN.test(projectId) && dataset,
);

export function getMissingSanityEnvVars(): string[] {
  const missing: string[] = [];

  if (!projectId || !PROJECT_ID_PATTERN.test(projectId)) {
    missing.push("NEXT_PUBLIC_SANITY_PROJECT_ID");
  }

  if (!dataset) {
    missing.push("NEXT_PUBLIC_SANITY_DATASET");
  }

  return missing;
}
