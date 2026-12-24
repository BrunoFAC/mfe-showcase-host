import { BASE_PATH } from "@configs";
import { registerMockHandlers } from "@mocks";
import { useEffect, useState } from "react";
import { createBrowserRouter } from "react-router";
import { useLateralMenuStore, useRemoteStore } from "shared/stores";
import { buildAppRoutes } from "./buildAppRoutes";
import { loadRemoteModules } from "./remotes";

type AppRouter = ReturnType<typeof createBrowserRouter>;

/** Loads the remotes in parallel, registers their mocks and menus, and builds the router once. */
export const useFederatedRouter = () => {
	const [router, setRouter] = useState<AppRouter | null>(null);
	const setRemoteLoaded = useRemoteStore((store) => store.setLoaded);
	const setMenuBuilders = useLateralMenuStore((store) => store.setMenuBuilders);

	useEffect(() => {
		let isActive = true;

		const init = async () => {
			const loaded = await loadRemoteModules();
			if (!isActive) return;

			for (const { module, name } of loaded) setRemoteLoaded(name, module !== undefined);
			registerMockHandlers(loaded.flatMap(({ module }) => module?.handlers ?? []));
			setMenuBuilders(loaded.flatMap(({ module }) => module?.menu ?? []));
			setRouter(createBrowserRouter(buildAppRoutes(loaded), { basename: BASE_PATH }));
		};

		void init();

		return () => {
			isActive = false;
		};
	}, [setMenuBuilders, setRemoteLoaded]);

	return router;
};
