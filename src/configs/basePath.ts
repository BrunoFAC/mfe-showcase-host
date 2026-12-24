const ROOT_BASE_PATH = "/";

/**
 * Path the host is served under ("/…/"), injected at build time from PUBLIC_BASE_PATH (GitHub Pages:
 * /mfe-showcase-host/); "/" in dev, in the local preview and under Vitest.
 */
export const BASE_PATH: string =
	typeof __BASE_PATH__ === "undefined" || !__BASE_PATH__ ? ROOT_BASE_PATH : __BASE_PATH__;
