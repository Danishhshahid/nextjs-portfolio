import { createClient } from '@sanity/client';

// Use Next.js env vars (client-safe must be prefixed with NEXT_PUBLIC_)
const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID as string | undefined;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET as string | undefined;
const apiVersion = (process.env.NEXT_PUBLIC_SANITY_API_VERSION as string | undefined) || '2024-01-01';
const token = process.env.SANITY_TOKEN as string | undefined; // Optional; avoid exposing in client
const useCdn = true;

export const sanityClient = projectId && dataset ? createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn,
  token,
}) : null;

export const hasSanity = Boolean(sanityClient);
