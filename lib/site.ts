// Vercel sets this at build time, so the address stays right if the project moves.
const host =
  process.env.VERCEL_PROJECT_PRODUCTION_URL ?? 'rauls-correa.vercel.app';

export const SITE_URL = `https://${host}`;
