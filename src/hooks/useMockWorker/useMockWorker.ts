import { startMockWorker } from "@mocks";
import { useEffect, useState } from "react";
import { Logger } from "shared/utils";

const LOG_AREA = "App";

/** Starts MSW when enabled; returns true once requests can be sent (immediately when disabled). */
export const useMockWorker = (enabled: boolean) => {
	const [isReady, setIsReady] = useState(!enabled);

	useEffect(() => {
		if (!enabled) return;
		let isActive = true;

		startMockWorker()
			.catch((error: unknown) => Logger.error(LOG_AREA, "Mock worker failed to start", error))
			.finally(() => {
				if (isActive) setIsReady(true);
			});

		return () => {
			isActive = false;
		};
	}, [enabled]);

	return isReady;
};
