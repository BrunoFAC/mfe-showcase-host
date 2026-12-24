import { notifications } from "@mantine/notifications";
import { renderHook, waitFor } from "@testing-library/react";
import { AppTestWrapper } from "@tests";
import { http } from "msw";
import { useRetrieveApplicationData } from "shared/hooks";
import { initialSessionState, useSessionStore } from "shared/stores";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { hostTestServer } from "./tests/test.server";

vi.mock("@mocks", () => ({
	registerMockHandlers: vi.fn(),
	startMockWorker: vi.fn(async () => undefined),
}));

const APPLICATION_DATA_PATTERN = "*/api/rpc/RetrieveApplicationData";
/** ConfigureApp keeps the production retry (1), so the error state arrives after one retry delay. */
const ERROR_STATE_TIMEOUT_MS = 3000;

describe("ConfigureApp", () => {
	beforeEach(() => {
		useSessionStore.setState({ ...initialSessionState, token: "fake-token" });
	});

	afterEach(() => {
		useSessionStore.setState(initialSessionState);
		window.history.pushState({}, "", "/");
		vi.restoreAllMocks();
	});

	it("sends RetrieveApplicationData through the full handler chain", async () => {
		const seen: { authorization: string | null; body: unknown }[] = [];
		hostTestServer.use(
			http.post(APPLICATION_DATA_PATTERN, async ({ request }) => {
				seen.push({
					authorization: request.headers.get("Authorization"),
					body: await request.clone().json(),
				});
			}),
		);

		const { result } = renderHook(() => useRetrieveApplicationData(), { wrapper: AppTestWrapper });

		await waitFor(() => expect(result.current.isSuccess).toBe(true));
		expect(result.current.data?.data?.categories).toContainEqual({ id: "books", name: "Livros" });
		expect(seen).toEqual([
			{ authorization: "Bearer fake-token", body: { metadata: { languageCode: "PT" } } },
		]);
	});

	it("shows the global error toast with the service message and correlation id", async () => {
		const show = vi.spyOn(notifications, "show");
		window.history.pushState({}, "", "/?mockError=RetrieveApplicationData");

		const { result } = renderHook(() => useRetrieveApplicationData(), { wrapper: AppTestWrapper });

		await waitFor(() => expect(result.current.isError).toBe(true), {
			timeout: ERROR_STATE_TIMEOUT_MS,
		});
		expect(show).toHaveBeenCalledWith(
			expect.objectContaining({
				color: "red",
				message: expect.stringMatching(/^Código: MOCK_FORCED_ERROR · ID de correlação: .+/),
				title: "Forced error (mock)",
			}),
		);
	});
});
