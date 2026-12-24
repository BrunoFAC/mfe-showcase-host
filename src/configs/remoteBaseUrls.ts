const NO_REMOTES: Record<string, string> = {};

/**
 * Base URL of each remote, resolved like the Module Federation entries and injected at build time
 * (§21). Under Vitest nothing is injected, so only the host manifest is checked there.
 */
export const REMOTE_BASE_URLS: Record<string, string> =
	typeof __REMOTE_BASE_URLS__ === "undefined" || !__REMOTE_BASE_URLS__
		? NO_REMOTES
		: __REMOTE_BASE_URLS__;
