import { RootLayout, SessionGate } from "@components";
import { hostScreens } from "@routes";
import { CriticalErrorScreen, NotFoundScreen, RemoteUnavailableScreen } from "@screens";
import { Navigate, type RouteObject } from "react-router";
import { Paths } from "shared/navigation";
import { buildRoutesFromScreens } from "./buildRoutesFromScreens";
import { buildRemoteRoutes, type LoadedRemote, remotes } from "./remotes";
import { wrapProtectedRoute } from "./wrapProtectedRoute";

const ANY_SUBPATH = "/*";
const NOT_FOUND_PATH = "*";

/**
 * Routes of a remote: its absolute routes, or the unavailable screen on its whole boundary when it
 * failed to load. Unknown segments under a loaded boundary fall through to the global 404 (§12.5).
 */
const toRemoteRoutes = ({ module, name }: LoadedRemote): RouteObject[] => {
	const { boundary } = remotes[name];
	if (!module) {
		return [
			{ element: <RemoteUnavailableScreen remote={name} />, path: `${boundary}${ANY_SUBPATH}` },
		];
	}
	return buildRemoteRoutes(module.routes, boundary).map(wrapProtectedRoute);
};

/** The whole route tree: host screens, remote routes, home redirect and not found. */
export const buildAppRoutes = (loaded: LoadedRemote[]): RouteObject[] => [
	{
		children: [
			...buildRoutesFromScreens(hostScreens),
			...loaded.flatMap(toRemoteRoutes),
			{ element: <Navigate replace to={Paths.catalog} />, path: Paths.home },
			{ element: <NotFoundScreen />, path: NOT_FOUND_PATH },
		],
		element: (
			<SessionGate>
				<RootLayout />
			</SessionGate>
		),
		errorElement: <CriticalErrorScreen />,
	},
];
