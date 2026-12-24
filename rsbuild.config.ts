import { pluginModuleFederation } from "@module-federation/rsbuild-plugin";
import { defineConfig } from "@rsbuild/core";
import { pluginReact } from "@rsbuild/plugin-react";
import {
	getBasePath,
	getHostServerConfig,
	getHtmlMetadata,
	getRemoteBaseUrl,
	getRemoteEntry,
	isDevelopment,
	pluginSpaFallback,
	sharedDependencies,
} from "./config/rsbuild";

const isDev = isDevelopment();
/** "/" by default; GitHub Pages builds set PUBLIC_BASE_PATH=/mfe-showcase-host/. */
const basePath = getBasePath();

/** Same base URLs as the remote entries, for the version check's manifests (§21). */
const remoteBaseUrls = {
	catalog: getRemoteBaseUrl("catalog", isDev),
	orders: getRemoteBaseUrl("orders", isDev),
	shared: getRemoteBaseUrl("shared", isDev),
};

export default defineConfig({
	plugins: [
		pluginReact(),
		pluginModuleFederation({
			name: "host",
			remotes: {
				shared: getRemoteEntry("shared", isDev),
				catalog: getRemoteEntry("catalog", isDev),
				orders: getRemoteEntry("orders", isDev),
			},
			shared: sharedDependencies,
			// Remotes load only when imported: "version-first" would fetch every remote at startup and
			// a single unreachable remote would block the whole app (failure isolation, §4.1 rule 8).
			shareStrategy: "loaded-first", // Types come from the committed @mf-types (npm run types:pull), never downloaded at build time.
			dts: false,
			// No dev type-hints websocket: the CSP would have to allow the plugin's own port (ADR-019).
			dev: { disableDynamicRemoteTypeHints: true },
		}),
		pluginSpaFallback(),
	],
	server: getHostServerConfig(),
	html: { template: "./public/index.html", templateParameters: getHtmlMetadata(basePath, isDev) },
	output: { assetPrefix: basePath },
	source: {
		define: {
			__BASE_PATH__: JSON.stringify(basePath),
			__REMOTE_BASE_URLS__: JSON.stringify(remoteBaseUrls),
		},
		entry: { index: "./src/index.ts" },
	},
});
