// DECISION: only the host takes a base path (GitHub Pages, ADR-017); the remotes keep assetPrefix
// "auto", which already resolves from the site that serves them.
const ROOT_BASE_PATH = "/";
const SEPARATOR = "/";

/** Env variable with the path the app is served under (GitHub Pages: /mfe-showcase-<app>/). */
export const BASE_PATH_VARIABLE = "PUBLIC_BASE_PATH";

/** Normalises a base path to "/…/"; empty or missing → "/". */
export const toBasePath = (value: string | undefined): string => {
	if (!value) return ROOT_BASE_PATH;
	const leading = value.startsWith(SEPARATOR) ? value : `${SEPARATOR}${value}`;
	return leading.endsWith(SEPARATOR) ? leading : `${leading}${SEPARATOR}`;
};

/** Path the app is served under: PUBLIC_BASE_PATH, or "/" (dev, local preview and E2E). */
export const getBasePath = () => toBasePath(process.env[BASE_PATH_VARIABLE]);
