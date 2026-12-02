export const DEVELOPER_UID = "84c8d4a8-3163-4980-b81b-5a9bf4b6aec8";

export const FEATURE_PREVIEW_ORIGIN =
  "https://feature-admin-dashboard.divok-website.pages.dev";

export function getPasswordResetRedirectUrl(): string {
  const configuredOrigin = process.env.NEXT_PUBLIC_SITE_URL?.trim();

  if (configuredOrigin) {
    return `${configuredOrigin.replace(/\/+$/, "")}/admin/reset-password`;
  }

  return `${FEATURE_PREVIEW_ORIGIN}/admin/reset-password`;
}
