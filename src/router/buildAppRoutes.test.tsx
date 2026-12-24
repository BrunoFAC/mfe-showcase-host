import { act, screen, waitFor } from "@testing-library/react";
import { FAKE_SCREEN_TEXT, FakeScreen, renderWithProviders } from "@tests";
import { createMemoryRouter, RouterProvider } from "react-router";
import { initialSessionState, ROLES, type Role, useSessionStore } from "shared/stores";
import { afterEach, describe, expect, it } from "vitest";
import { GUARDED_SCREEN_TEXT, GuardedScreen } from "../tests/guardedScreen";
import { buildAppRoutes } from "./buildAppRoutes";
import type { LoadedRemote, RemoteModule } from "./remotes";

const CATALOG_MODULE: RemoteModule = {
	handlers: [],
	menu: [],
	routes: {
		home: { Component: FakeScreen, minRole: ROLES.viewer, path: "" },
		productCreate: { Component: GuardedScreen, minRole: ROLES.operator, path: "product-create" },
		productEdit: { Component: GuardedScreen, minRole: ROLES.operator, path: "product-edit" },
	},
};

const ORDERS_MODULE: RemoteModule = {
	handlers: [],
	menu: [],
	routes: { home: { Component: FakeScreen, minRole: ROLES.viewer, path: "" } },
};

const BOTH_UP: LoadedRemote[] = [
	{ module: CATALOG_MODULE, name: "catalog" },
	{ module: ORDERS_MODULE, name: "orders" },
];

const CATALOG_UP_ORDERS_DOWN: LoadedRemote[] = [
	{ module: CATALOG_MODULE, name: "catalog" },
	{ name: "orders" },
];

const signInAs = (role: Role) =>
	useSessionStore.setState({
		...initialSessionState,
		activeRole: role,
		roles: [ROLES.viewer, ROLES.operator, ROLES.admin],
		token: "fake-token",
		user: { name: "Ana Silva" },
	});

const renderAt = (
	path: string,
	{
		loaded = CATALOG_UP_ORDERS_DOWN,
		role = ROLES.operator,
	}: { loaded?: LoadedRemote[]; role?: Role } = {},
) => {
	signInAs(role);
	const router = createMemoryRouter(buildAppRoutes(loaded), { initialEntries: [path] });
	return { router, ...renderWithProviders(<RouterProvider router={router} />) };
};

describe("buildAppRoutes", () => {
	afterEach(() => {
		useSessionStore.setState(initialSessionState);
	});

	it("renders the remote home at its boundary", async () => {
		renderAt("/catalog");
		expect(await screen.findByText(FAKE_SCREEN_TEXT)).toBeInTheDocument();
	});

	it("redirects / to the catalog boundary", async () => {
		renderAt("/");
		expect(await screen.findByText(FAKE_SCREEN_TEXT)).toBeInTheDocument();
	});

	it.each(["/orders", "/orders/order-detail"])(
		"shows RemoteUnavailableScreen anywhere under a failed remote (%s)",
		async (path) => {
			renderAt(path);
			expect(await screen.findByText("Módulo indisponível")).toBeInTheDocument();
			expect(screen.getByText("O módulo Encomendas não pôde ser carregado.")).toBeInTheDocument();
		},
	);

	it("keeps the catalog working while orders is down", async () => {
		renderAt("/catalog", {
			loaded: [{ name: "orders" }, { module: CATALOG_MODULE, name: "catalog" }],
		});
		expect(await screen.findByText(FAKE_SCREEN_TEXT)).toBeInTheDocument();
	});

	it("renders NotFoundScreen for unknown paths", async () => {
		renderAt("/does-not-exist");
		expect(await screen.findByText("Página não encontrada")).toBeInTheDocument();
	});
});

describe("route security (§12.5)", () => {
	afterEach(() => {
		useSessionStore.setState(initialSessionState);
	});

	it.each(["/catalog/does-not-exist", "/orders/x"])(
		"renders NotFoundScreen for an unknown segment under a loaded boundary (%s)",
		async (path) => {
			const { router } = renderAt(path, { loaded: BOTH_UP });
			expect(await screen.findByTestId("not-found")).toBeInTheDocument();
			expect(router.state.location.pathname).toBe(path);
			expect(screen.queryByText(FAKE_SCREEN_TEXT)).not.toBeInTheDocument();
		},
	);

	it("renders a screen for a role at its minimum", async () => {
		renderAt("/catalog/product-create", { role: ROLES.operator });
		expect(await screen.findByText(GUARDED_SCREEN_TEXT)).toBeInTheDocument();
	});

	it("redirects a role below the minimum home without mounting the screen", async () => {
		const { router } = renderAt("/catalog/product-create", { role: ROLES.viewer });

		expect(await screen.findByText(FAKE_SCREEN_TEXT)).toBeInTheDocument();
		expect(router.state.location.pathname).toBe("/catalog");
		expect(screen.queryByText(GUARDED_SCREEN_TEXT)).not.toBeInTheDocument();
	});

	it("redirects home when a role switch drops below the open route's minimum", async () => {
		const { router } = renderAt("/catalog/product-edit", { role: ROLES.operator });
		expect(await screen.findByText(GUARDED_SCREEN_TEXT)).toBeInTheDocument();

		act(() => useSessionStore.getState().setActiveRole(ROLES.viewer));

		await waitFor(() => expect(router.state.location.pathname).toBe("/catalog"));
		expect(screen.queryByText(GUARDED_SCREEN_TEXT)).not.toBeInTheDocument();
		expect(await screen.findByText(FAKE_SCREEN_TEXT)).toBeInTheDocument();
	});
});
