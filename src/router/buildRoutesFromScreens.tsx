import { CriticalErrorScreen, LoaderScreen } from "@screens";
import { Suspense } from "react";
import type { RouteObject } from "react-router";
import type { ScreensRecord } from "shared/types";

/** Host screens (absolute paths) as routes with a loader fallback and the critical error screen. */
export const buildRoutesFromScreens = (screens: ScreensRecord): RouteObject[] =>
	Object.values(screens).map(({ Component, path }) => ({
		element: (
			<Suspense fallback={<LoaderScreen />}>
				<Component />
			</Suspense>
		),
		errorElement: <CriticalErrorScreen />,
		path,
	}));
