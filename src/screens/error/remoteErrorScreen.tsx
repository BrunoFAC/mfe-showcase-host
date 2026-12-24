import { useTranslationHost } from "@hooks";
import { useEffect } from "react";
import { useRouteError } from "react-router";
import { AppButton, AppEmptyState } from "shared/components";
import { Logger } from "shared/utils";
import { isChunkLoadError, shouldReloadForChunkError } from "./remoteError.utils";

const LOG_AREA = "Route";

const resources = {
	description: "screens.remoteError.description",
	retry: "screens.remoteError.retry",
	title: "screens.remoteError.title",
} as const;

/** Error element of a remote route: the menu and the other remotes keep working. */
export function RemoteErrorScreen() {
	const { t } = useTranslationHost();
	const error = useRouteError();

	useEffect(() => {
		Logger.error(LOG_AREA, "Remote screen failed", error);
		// A chunk missing after a deploy is fixed by one reload; the guard prevents loops.
		if (isChunkLoadError(error) && shouldReloadForChunkError()) window.location.reload();
	}, [error]);

	return (
		<AppEmptyState
			action={<AppButton onClick={() => window.location.reload()}>{t(resources.retry)}</AppButton>}
			description={t(resources.description)}
			title={t(resources.title)}
		/>
	);
}
