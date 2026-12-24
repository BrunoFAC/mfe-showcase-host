import { getLocalOrigin } from "./remoteUrl";

/** Env variable with the absolute URL the host is published at (GitHub Pages: https://brunofac.github.io/mfe-showcase-host/). */
export const SITE_URL_VARIABLE = "PUBLIC_SITE_URL";
/** Social preview image in public/ (a copy of docs/screenshot.png). */
export const OG_IMAGE_FILE = "og-image.png";
const SEPARATOR = "/";

// DECISION: without PUBLIC_SITE_URL (dev, local preview, E2E) the absolute URLs point at the local host
// dev origin; only the GitHub Pages build (deploy.yml, npm run e2e:pages) sets the public URL.
/** Absolute site URL ending in "/": PUBLIC_SITE_URL, else the local host origin plus the base path. */
export const toSiteUrl = (value: string | undefined, basePath: string): string => {
	if (!value) return `${getLocalOrigin("host")}${basePath}`;
	return value.endsWith(SEPARATOR) ? value : `${value}${SEPARATOR}`;
};

/** Absolute URL of the published host. */
export const getSiteUrl = (basePath: string) => toSiteUrl(process.env[SITE_URL_VARIABLE], basePath);
