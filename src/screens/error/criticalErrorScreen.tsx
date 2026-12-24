import { useTranslationHost } from "@hooks";
import { AppButton, AppEmptyState } from "shared/components";

export type CriticalErrorScreenProps = {
	/** Technical detail (e.g. the invalid env variable), shown in development only. */
	details?: string;
};

const resources = {
	description: "screens.criticalError.description",
	reload: "screens.criticalError.reload",
	title: "screens.criticalError.title",
} as const;

/** App-level failure: the only way out is a full reload. */
export function CriticalErrorScreen({ details }: CriticalErrorScreenProps) {
	const { t } = useTranslationHost();
	const description = import.meta.env.DEV && details ? details : t(resources.description);

	return (
		<AppEmptyState
			action={<AppButton onClick={() => window.location.reload()}>{t(resources.reload)}</AppButton>}
			description={description}
			title={t(resources.title)}
		/>
	);
}
