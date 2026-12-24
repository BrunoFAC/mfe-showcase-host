import { copyFileSync } from "node:fs";
import path from "node:path";
import type { RsbuildPlugin } from "@rsbuild/core";

const PLUGIN_NAME = "acme:spa-fallback";
const INDEX_FILE = "index.html";
const FALLBACK_FILE = "404.html";

/**
 * Copies dist/index.html to dist/404.html after a production build. GitHub Pages serves 404.html for
 * any unknown path, so a deep link (a product detail, F5) still boots the app and the router takes over.
 */
export const pluginSpaFallback = (): RsbuildPlugin => ({
	name: PLUGIN_NAME,
	setup(api) {
		api.onAfterBuild(() => {
			const { distPath } = api.context;
			copyFileSync(path.join(distPath, INDEX_FILE), path.join(distPath, FALLBACK_FILE));
		});
	},
});
