import { afterEach, describe, expect, it } from "vitest";
import { isChunkLoadError, shouldReloadForChunkError } from "./remoteError.utils";

const chunkError = () => {
	const error = new Error("Loading chunk 42 failed.");
	error.name = "ChunkLoadError";
	return error;
};

describe("isChunkLoadError", () => {
	it.each([
		[chunkError(), true],
		[new Error("Loading chunk 7 failed. (timeout: /mfe/catalog/static/js/7.js)"), true],
		[new Error("Loading CSS chunk 3 failed."), true],
		[new Error("Cannot read properties of undefined"), false],
		["Loading chunk 1 failed", false],
		[undefined, false],
	])("detects %o → %s", (error, expected) => {
		expect(isChunkLoadError(error)).toBe(expected);
	});
});

describe("shouldReloadForChunkError", () => {
	afterEach(() => {
		sessionStorage.clear();
	});

	it("allows exactly one automatic reload per session", () => {
		expect(shouldReloadForChunkError()).toBe(true);
		expect(shouldReloadForChunkError()).toBe(false);
	});
});
