import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { FAKE_SCREEN_TEXT, FakeScreen, renderWithProviders } from "@tests";
import { createMemoryRouter, Outlet, RouterProvider } from "react-router";
import { mockError, mockResponse, rpcHandler, SHARED_OPERATIONS } from "shared/mocks";
import { Paths } from "shared/navigation";
import { initialSessionState, useSessionStore } from "shared/stores";
import { beforeEach, describe, expect, it } from "vitest";
import { SelectRoleScreen } from "../../screens";
import { hostTestServer } from "../../tests/test.server";
import { SessionGate } from "./sessionGate";

const renderGate = (path: string) => {
	const router = createMemoryRouter(
		[
			{
				children: [
					{ element: <FakeScreen />, path: Paths.catalog },
					{ element: <SelectRoleScreen />, path: Paths.selectRole },
				],
				element: (
					<SessionGate>
						<Outlet />
					</SessionGate>
				),
			},
		],
		{ initialEntries: [path] },
	);
	renderWithProviders(<RouterProvider router={router} />);
	return router;
};

describe("SessionGate", () => {
	// Reset before each test: a reset after a test would let the still-mounted gate rebuild the session.
	beforeEach(() => {
		useSessionStore.setState(initialSessionState);
	});

	it("sends an employee with several roles to the role selection", async () => {
		renderGate(Paths.catalog);

		expect(await screen.findByRole("heading", { name: "Selecionar perfil" })).toBeInTheDocument();
		expect(useSessionStore.getState()).toMatchObject({
			activeRole: null,
			roles: ["viewer", "operator", "admin"],
			user: { name: "Ana Silva" },
		});
		// No active role yet: the token is issued when the role is chosen (§19).
		expect(useSessionStore.getState().token).toBeNull();
	});

	it("returns to the requested page after the role is chosen", async () => {
		const router = renderGate(`${Paths.catalog}?page=2`);

		await userEvent.click(await screen.findByRole("radio", { name: /Operador/ }));
		await userEvent.click(screen.getByRole("button", { name: "Continuar" }));

		expect(await screen.findByText(FAKE_SCREEN_TEXT)).toBeInTheDocument();
		expect(useSessionStore.getState().activeRole).toBe("operator");
		expect(router.state.location.search).toBe("?page=2");
	});

	it("requires a role before continuing", async () => {
		renderGate(Paths.selectRole);

		await userEvent.click(await screen.findByRole("button", { name: "Continuar" }));

		expect(await screen.findByText("Selecione um perfil.")).toBeInTheDocument();
		expect(useSessionStore.getState().activeRole).toBeNull();
	});

	it("selects the only role automatically", async () => {
		hostTestServer.use(
			rpcHandler(SHARED_OPERATIONS.retrieveEmployeeData, () =>
				mockResponse({ name: "Rui", roles: [{ id: "viewer", label: "Viewer" }] }),
			),
		);
		renderGate(Paths.catalog);

		expect(await screen.findByText(FAKE_SCREEN_TEXT)).toBeInTheDocument();
		expect(useSessionStore.getState().activeRole).toBe("viewer");
	});

	it("shows the session error with a retry that recovers", async () => {
		hostTestServer.use(rpcHandler(SHARED_OPERATIONS.retrieveEmployeeData, () => mockError(500)));
		renderGate(Paths.catalog);

		expect(await screen.findByText("Não foi possível iniciar a sessão")).toBeInTheDocument();

		hostTestServer.resetHandlers();
		await userEvent.click(screen.getByRole("button", { name: "Tentar novamente" }));

		await waitFor(() => expect(useSessionStore.getState().user).not.toBeNull());
	});
});
