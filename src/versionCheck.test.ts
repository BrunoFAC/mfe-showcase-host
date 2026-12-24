import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
	fetchVersions,
	startVersionCheck,
	syncVersionsAndCheckUpdate,
	toManifestUrls,
} from "./versionCheck";

const HOST_V1 = { buildDate: "2026-12-01", name: "host", version: "1.0.0" };
const HOST_V2 = { ...HOST_V1, version: "1.1.0" };
const CATALOG_V1 = { buildDate: "2026-12-01", name: "catalog", version: "1.0.0" };

const fetchMock = vi.fn<typeof fetch>();
const jsonResponse = (body: unknown, status = 200) =>
	new Response(JSON.stringify(body), { status });

describe("toManifestUrls", () => {
	it("lists the host manifest and one per remote base URL", () => {
		expect(toManifestUrls({ catalog: "/mfe/catalog/", shared: "/mfe/shared/" })).toEqual([
			"/manifest.json",
			"/mfe/catalog/manifest.json",
			"/mfe/shared/manifest.json",
		]);
	});
});

describe("syncVersionsAndCheckUpdate", () => {
	afterEach(() => {
		sessionStorage.clear();
	});

	it("stores the first versions without reporting an update", () => {
		expect(syncVersionsAndCheckUpdate([HOST_V1, CATALOG_V1])).toBe(false);
		expect(sessionStorage.getItem("version_host")).toBe("1.0.0");
	});

	it("reports an update when a known app changes version, once", () => {
		syncVersionsAndCheckUpdate([HOST_V1, CATALOG_V1]);
		expect(syncVersionsAndCheckUpdate([HOST_V1, CATALOG_V1])).toBe(false);
		expect(syncVersionsAndCheckUpdate([HOST_V2, CATALOG_V1])).toBe(true);
		expect(syncVersionsAndCheckUpdate([HOST_V2, CATALOG_V1])).toBe(false);
	});
});

describe("fetchVersions and startVersionCheck", () => {
	beforeEach(() => {
		vi.stubGlobal("fetch", fetchMock);
	});

	afterEach(() => {
		vi.unstubAllGlobals();
		vi.clearAllMocks();
		sessionStorage.clear();
	});

	it("fetches without cache and skips failed or malformed manifests", async () => {
		fetchMock
			.mockResolvedValueOnce(jsonResponse(HOST_V1))
			.mockResolvedValueOnce(jsonResponse({}, 404))
			.mockResolvedValueOnce(jsonResponse({ unexpected: true }))
			.mockRejectedValueOnce(new Error("offline"));

		const versions = await fetchVersions(["/a", "/b", "/c", "/d"]);

		expect(versions).toEqual([HOST_V1]);
		expect(fetchMock).toHaveBeenCalledWith("/a", { cache: "no-store" });
	});

	it("checks on start and when the tab becomes visible, calling onUpdate on a new version", async () => {
		const onUpdate = vi.fn();
		fetchMock
			.mockResolvedValueOnce(jsonResponse(HOST_V1))
			.mockResolvedValueOnce(jsonResponse(HOST_V2));

		const stop = startVersionCheck({ onUpdate, urls: ["/manifest.json"] });
		await vi.waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));
		expect(onUpdate).not.toHaveBeenCalled();

		document.dispatchEvent(new Event("visibilitychange"));

		await vi.waitFor(() => expect(onUpdate).toHaveBeenCalledTimes(1));
		stop();
	});
});
