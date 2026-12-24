import { useTranslationHost } from "@hooks";
import { AppButton, AppStack, AppText } from "shared/components";
import { NavigationHelper } from "shared/navigation";

const resources = {
	description: "versionCheck.description",
	update: "versionCheck.update",
} as const;

/** Content of the persistent update toast: reload only when no unsaved changes object (ADR-011). */
export function UpdateAvailableAction() {
	const { t } = useTranslationHost();

	const onUpdate = async () => {
		if (await NavigationHelper.runMiddleware(window.location.pathname)) window.location.reload();
	};

	return (
		<AppStack gap="xs">
			<AppText size="sm">{t(resources.description)}</AppText>
			<AppButton onClick={() => void onUpdate()} size="xs">
				{t(resources.update)}
			</AppButton>
		</AppStack>
	);
}
