import { type AppName, PORTS } from "./ports";
import { getLocalOrigin } from "./remoteUrl";

const CORS_ORIGIN_HEADER = "Access-Control-Allow-Origin";

/**
 * Dev servers bind to IPv4 loopback: on some Windows hosts "localhost" binds to ::1, which is
 * unreachable there. Browsers resolve http://localhost to 127.0.0.1 as well, so URLs stay the same.
 */
// DECISION: IPv6 loopback (::1) times out on the reference Windows host; dev servers bind to 127.0.0.1.
export const DEV_SERVER_HOST = "127.0.0.1";

/** Dev server of the host: its port, IPv4 loopback and SPA fallback for deep links. */
export const getHostServerConfig = () => ({
	host: DEV_SERVER_HOST,
	port: PORTS.host,
	historyApiFallback: true,
});

/** Dev server of a remote: its own port and CORS restricted to the host origin (never "*"). */
export const getRemoteServerConfig = (name: AppName) => ({
	host: DEV_SERVER_HOST,
	port: PORTS[name],
	headers: { [CORS_ORIGIN_HEADER]: getLocalOrigin("host") },
});
