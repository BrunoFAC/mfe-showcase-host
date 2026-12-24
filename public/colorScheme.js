// Applies the stored color scheme before any CSS loads, so the page never flashes the other scheme
// (ADR-018). Loaded synchronously from public/index.html: an external file, because the CSP allows
// no inline script. The key must equal COLOR_SCHEME_STORAGE_KEY of shared/theme (a host test checks it).
(() => {
	const STORAGE_KEY = "acme.colorScheme";
	const ATTRIBUTE = "data-mantine-color-scheme";
	const DARK = "dark";
	const LIGHT = "light";
	const PREFERS_DARK = "(prefers-color-scheme: dark)";
	try {
		const stored = localStorage.getItem(STORAGE_KEY);
		const isExplicit = stored === DARK || stored === LIGHT;
		const prefersDark = window.matchMedia(PREFERS_DARK).matches;
		const scheme = isExplicit ? stored : prefersDark ? DARK : LIGHT;
		document.documentElement.setAttribute(ATTRIBUTE, scheme);
		document.documentElement.style.colorScheme = scheme;
	} catch {
		// Storage unavailable (private mode): Mantine applies the scheme once React mounts.
	}
})();