import { useTranslationHost } from "@hooks";
import { AppButton, AppEmptyState } from "shared/components";
import type { RemoteName } from "shared/navigation";

export type RemoteUnavailableScreenProps = { remote: RemoteName };

const resources = {
	description: "screens.remoteUnavailable.description",
	retry: "screens.remoteUnavailable.retry",
	title: "screens.remoteUnavailable.title",
} as const;

const REMOTE_LABEL_KEYS: Record<RemoteName, string> = {
	catalog: "remotes.catalog",
	orders: "remotes.orders",
};

/** Rendered on the whole boundary of a remote that failed to load; retry is a full reload. */
export function RemoteUnavailableScreen({ remote }: RemoteUnavailableScreenProps) {
	const { t } = useTranslationHost();

	return (
		<AppEmptyState
			action={<AppButton onClick={() => window.location.reload()}>{t(resources.retry)}</AppButton>}
			description={t(resources.description, { remote: t(REMOTE_LABEL_KEYS[remote]) })}
			testId="remote-unavailable"
			title={t(resources.title)}
		/>
	);
}
