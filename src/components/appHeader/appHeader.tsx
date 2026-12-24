import { useTranslationHost } from "@hooks";
import { AppColorSchemeMenu, AppGroup, AppText } from "shared/components";
import { ProfileMenu } from "../profileMenu";

const resources = { title: "app.title" } as const;

/** Header content: product name, theme menu (left of the user) and the profile menu. */
export function AppHeader() {
	const { t } = useTranslationHost();

	return (
		<AppGroup justify="space-between" style={{ flex: 1 }} wrap="nowrap">
			<AppText fw={700} size="lg">
				{t(resources.title)}
			</AppText>
			<AppGroup gap="xs" wrap="nowrap">
				<AppColorSchemeMenu />
				<ProfileMenu />
			</AppGroup>
		</AppGroup>
	);
}
