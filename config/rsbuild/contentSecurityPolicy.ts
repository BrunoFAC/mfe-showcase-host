import { type AppName, PORTS } from "./ports";
import { getLocalOrigin } from "./remoteUrl";
import { DEV_SERVER_HOST } from "./serverConfig";

const SELF = "'self'";
const NONE = "'none'";
const UNSAFE_INLINE = "'unsafe-inline'";
const DATA_SCHEME = "data:";
const HTTP_PROTOCOL = "http:";
const WEBSOCKET_PROTOCOL = "ws:";
const SOURCE_SEPARATOR = " ";
const DIRECTIVE_SEPARATOR = "; ";
/** Remotes that run on their own dev server (another origin) during development. */
const DEV_REMOTES = ["shared", "catalog", "orders"] as const satisfies readonly AppName[];

/** A dev server is reached as http://localhost:<port> or http://127.0.0.1:<port> (the address it binds). */
const devOrigins = (name: AppName) => [
	getLocalOrigin(name),
	`${HTTP_PROTOCOL}//${DEV_SERVER_HOST}:${PORTS[name]}`,
];
const toWebSocketOrigin = (origin: string) => origin.replace(HTTP_PROTOCOL, WEBSOCKET_PROTOCOL);

// DECISION: GitHub Pages sends no HTTP headers, so the published policy is a <meta> in index.html (ADR-019).
// A <meta> policy ignores frame-ancestors, report-uri and sandbox: clickjacking protection is not
// available on Pages and is not worked around. Mantine sets inline styles, hence style-src 'unsafe-inline'.
/**
 * Content Security Policy of the host page. Production and GitHub Pages: same origin only (the remotes
 * are same-origin there). Development: the remotes' dev servers are other origins (scripts, styles,
 * fonts, manifests), plus the HMR sockets of every dev server, the host's included.
 */
export const getContentSecurityPolicy = (isDev: boolean): string => {
	const remotes = isDev ? DEV_REMOTES.flatMap(devOrigins) : [];
	const sockets = isDev ? [...devOrigins("host"), ...remotes].map(toWebSocketOrigin) : [];
	const directives: Record<string, readonly string[]> = {
		"base-uri": [SELF],
		"connect-src": [SELF, ...remotes, ...sockets],
		"default-src": [SELF],
		"font-src": [SELF, ...remotes],
		"form-action": [SELF],
		"img-src": [SELF, DATA_SCHEME, ...remotes],
		"object-src": [NONE],
		"script-src": [SELF, ...remotes],
		"style-src": [SELF, UNSAFE_INLINE, ...remotes],
		"worker-src": [SELF],
	};
	return Object.entries(directives)
		.map(([name, sources]) => [name, ...sources].join(SOURCE_SEPARATOR))
		.join(DIRECTIVE_SEPARATOR);
};
