import { CriticalErrorScreen, NotFoundScreen, SelectRoleScreen } from "@screens";
import { Paths } from "shared/navigation";
import type { ScreensRecord } from "shared/types";

/** Cross-cutting screens owned by the host (absolute paths). */
export const hostScreens: ScreensRecord = {
	notFound: { Component: NotFoundScreen, path: Paths.notFound },
	screenError: { Component: CriticalErrorScreen, path: Paths.screenError },
	selectRole: { Component: SelectRoleScreen, path: Paths.selectRole },
};
