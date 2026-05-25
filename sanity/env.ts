const env = (import.meta as ImportMeta & {
  env: Record<string, string | undefined>;
}).env;

const resolvedProjectId =
  env.SANITY_STUDIO_PROJECT_ID || env.NEXT_PUBLIC_SANITY_PROJECT_ID;

export const dataset =
  env.SANITY_STUDIO_DATASET || env.NEXT_PUBLIC_SANITY_DATASET || "production";

export const apiVersion = "2026-05-23";

if (!resolvedProjectId) {
  throw new Error("Missing SANITY_STUDIO_PROJECT_ID in .env.local");
}

export const projectId = resolvedProjectId;
