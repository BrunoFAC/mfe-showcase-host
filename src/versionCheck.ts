import { Logger } from "shared/utils";

export type AppVersion = { buildDate?: string; name: string; version: string };

export type VersionCheckOptions = {
	intervalMs?: number;
	onUpdate: () => void;
	urls: string[];
};

const MANIFEST_FILE = "manifest.json";
const HOST_BASE_URL = "/";
const VERSION_KEY_PREFIX = "version_";
const VISIBLE = "visible";
const LOG_AREA = "App";
const POLL_INTERVAL_MINUTES = 5;
const MS_PER_MINUTE = 60_000;

/** Every 5 minutes, plus on start and whenever the tab becomes visible again (§21). */
export const VERSION_POLL_INTERVAL_MS = POLL_INTERVAL_MINUTES * MS_PER_MINUTE;

const isAppVersion = (value: unknown): value is AppVersion =>
	typeof value === "object" &&
	value !== null &&
	"name" in value &&
	"version" in value &&
	typeof value.name === "string" &&
	typeof value.version === "string";

/** Manifest URLs of the host and of every remote base URL. */
export const toManifestUrls = (
	remoteBaseUrls: Record<string, string>,
	hostBaseUrl = HOST_BASE_URL,
) => [hostBaseUrl, ...Object.values(remoteBaseUrls)].map((base) => `${base}${MANIFEST_FILE}`);

const fetchManifest = async (url: string): Promise<AppVersion | undefined> => {
	try {
		const response = await fetch(url, { cache: "no-store" });
		if (!response.ok) return undefined;
		const body: unknown = await response.json();
		return isAppVersion(body) ? body : undefined;
	} catch (error) {
		Logger.debug(LOG_AREA, "Manifest unavailable", { error, url });
		return undefined;
	}
};

/** Fetches the manifests (cache: no-store); unreachable or malformed ones are skipped. */
export const fetchVersions = async (urls: string[]) =>
	(await Promise.all(urls.map(fetchManifest))).filter(
		(version): version is AppVersion => version !== undefined,
	);

/** Stores the versions in sessionStorage; true when a known app now reports another version. */
export const syncVersionsAndCheckUpdate = (
	versions: AppVersion[],
	storage: Storage = sessionStorage,
) =>
	versions.reduce((hasUpdate, { name, version }) => {
		const key = `${VERSION_KEY_PREFIX}${name}`;
		const known = storage.getItem(key);
		storage.setItem(key, version);
		return hasUpdate || (known !== null && known !== version);
	}, false);

/** Starts the version check; returns the function that stops it. */
export const startVersionCheck = ({
	intervalMs = VERSION_POLL_INTERVAL_MS,
	onUpdate,
	urls,
}: VersionCheckOptions) => {
	const check = async () => {
		if (syncVersionsAndCheckUpdate(await fetchVersions(urls))) onUpdate();
	};
	const onVisibilityChange = () => {
		if (document.visibilityState === VISIBLE) void check();
	};

	void check();
	const timer = setInterval(() => void check(), intervalMs);
	document.addEventListener("visibilitychange", onVisibilityChange);

	return () => {
		clearInterval(timer);
		document.removeEventListener("visibilitychange", onVisibilityChange);
	};
};
