import { AuthenticatedRootLayout } from "@components";
import { LoaderScreen, RemoteErrorScreen } from "@screens";
import { type ComponentType, type LazyExoticComponent, Suspense } from "react";
import type { RouteObject } from "react-router";
import type { Role } from "shared/stores";

export type RemoteRoute = {
	Component: ComponentType | LazyExoticComponent<ComponentType>;
	minRole?: Role;
	path: string;
};

/** A remote route behind the session and role guard, with a loader fallback and a per-route error screen. */
export const wrapProtectedRoute = ({ Component, minRole, path }: RemoteRoute): RouteObject => ({
	element: (
		<AuthenticatedRootLayout minRole={minRole}>
			<Suspense fallback={<LoaderScreen />}>
				<Component />
			</Suspense>
		</AuthenticatedRootLayout>
	),
	errorElement: <RemoteErrorScreen />,
	path,
});
