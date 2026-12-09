/**
 * Builds a link into the web app, for emails. FRONTEND_URL must be set in
 * production so that nobody is sent a localhost link.
 */
// eslint-disable-next-line import/prefer-default-export
export const buildAppUrl = (path: string): string => {
  const base =
    process.env.FRONTEND_URL ||
    (process.env.NODE_ENV === "production" ? "" : "http://localhost:3000");
  if (!base) {
    throw new Error(
      "FRONTEND_URL is not set, so emails can't link to the app.",
    );
  }
  return new URL(path, base).toString();
};
