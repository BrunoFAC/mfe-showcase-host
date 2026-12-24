import { screen } from "@testing-library/react";
import { renderWithProviders } from "@tests";
import { describe, expect, it, vi } from "vitest";
import { App } from "./app";

vi.mock("@router", () => ({ useFederatedRouter: () => null }));

describe("App", () => {
	it("shows the loader until the federated router is ready", () => {
		renderWithProviders(<App />);
		expect(screen.getByRole("status", { name: "A carregar…" })).toBeInTheDocument();
	});
});
