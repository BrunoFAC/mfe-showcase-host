import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderWithProviders } from "@tests";
import { createMemoryRouter, RouterProvider } from "react-router";
import { DEFAULT_LANGUAGE, i18nInstance } from "shared/i18n";
import { Paths } from "shared/navigation";
import { initialSessionState, ROLES, useSessionStore } from "shared/stores";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { ProfileMenu } from "./profileMenu";

const renderMenu = () => {
	const router = createMemoryRouter(
		[
			{ element: <ProfileMenu />, path: Paths.catalog },
			{ element: <p>role selection</p>, path: Paths.selectRole },
		],
		{ initialEntries: [Paths.catalog] },
	);
	renderWithProviders(<RouterProvider router={router} />);
	return router;
};

describe("ProfileMenu", () => {
	beforeEach(() => {
		useSessionStore.setState({
			...initialSessionState,
			activeRole: ROLES.operator,
			roles: [ROLES.viewer, ROLES.operator],
			token: "fake-token",
			user: { name: "Ana Silva" },
		});
	});

	afterEach(async () => {
		useSessionStore.setState(initialSessionState);
		localStorage.clear();
		await i18nInstance.changeLanguage(DEFAULT_LANGUAGE);
	});

	it("shows the user and the active role", () => {
		renderMenu();
		expect(screen.getByRole("button", { name: /Ana Silva\s*Operador/ })).toBeInTheDocument();
	});

	it("switches the language of the whole app", async () => {
		renderMenu();

		await userEvent.click(screen.getByRole("button", { name: /Ana Silva/ }));
		await userEvent.click(await screen.findByRole("menuitem", { name: "English" }));

		expect(useSessionStore.getState().language).toBe("en");
		expect(i18nInstance.language).toBe("en");
		expect(await screen.findByRole("button", { name: /Ana Silva\s*Operator/ })).toBeInTheDocument();
	});

	it("switches role: clears the active role and opens the role selection", async () => {
		const router = renderMenu();

		await userEvent.click(screen.getByRole("button", { name: /Ana Silva/ }));
		await userEvent.click(await screen.findByRole("menuitem", { name: "Mudar de perfil" }));

		expect(useSessionStore.getState().activeRole).toBeNull();
		expect(router.state.location.pathname).toBe(Paths.selectRole);
	});

	it("hides the role switch when the employee has a single role", async () => {
		useSessionStore.setState({ roles: [ROLES.operator] });
		renderMenu();

		await userEvent.click(screen.getByRole("button", { name: /Ana Silva/ }));

		expect(await screen.findByRole("menuitem", { name: "Português" })).toBeInTheDocument();
		expect(screen.queryByRole("menuitem", { name: "Mudar de perfil" })).not.toBeInTheDocument();
	});
});
