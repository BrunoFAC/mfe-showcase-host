import { LANGUAGE_LABEL_KEYS, ROLE_LABEL_KEYS } from "@constants";
import { useTranslationHost } from "@hooks";
import { useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router";
import { AppGroup, AppMenu, type AppMenuSection, AppTag, AppText } from "shared/components";
import { SUPPORTED_LANGUAGES } from "shared/i18n";
import { Paths } from "shared/navigation";
import { useSessionStore } from "shared/stores";

const resources = {
	language: "profile.language",
	switchRole: "profile.switchRole",
} as const;

const SECTION_IDS = { language: "language", role: "role" } as const;
const SWITCH_ROLE_ITEM_ID = "switch-role";
const MIN_ROLES_TO_SWITCH = 2;

/** Profile menu (H5): user and active role, language switch and, with several roles, role switch. */
export function ProfileMenu() {
	const { t } = useTranslationHost();
	const user = useSessionStore((store) => store.user);
	const activeRole = useSessionStore((store) => store.activeRole);
	const roles = useSessionStore((store) => store.roles);
	const language = useSessionStore((store) => store.language);
	const setLanguage = useSessionStore((store) => store.setLanguage);
	const clearActiveRole = useSessionStore((store) => store.clearActiveRole);
	const queryClient = useQueryClient();
	const navigate = useNavigate();

	if (!user) return null;

	const onSwitchRole = () => {
		clearActiveRole();
		queryClient.clear();
		void navigate(Paths.selectRole);
	};

	const sections: AppMenuSection[] = [
		{
			id: SECTION_IDS.language,
			items: Object.values(SUPPORTED_LANGUAGES).map((code) => ({
				id: code,
				isSelected: code === language,
				label: t(LANGUAGE_LABEL_KEYS[code]),
				onClick: () => setLanguage(code),
			})),
			label: t(resources.language),
		},
		...(roles.length >= MIN_ROLES_TO_SWITCH
			? [
					{
						id: SECTION_IDS.role,
						items: [
							{ id: SWITCH_ROLE_ITEM_ID, label: t(resources.switchRole), onClick: onSwitchRole },
						],
					},
				]
			: []),
	];

	return (
		<AppMenu
			sections={sections}
			trigger={
				<AppGroup gap="xs" wrap="nowrap">
					<AppText fw={600} size="sm">
						{user.name}
					</AppText>
					{activeRole && <AppTag size="sm">{t(ROLE_LABEL_KEYS[activeRole])}</AppTag>}
				</AppGroup>
			}
		/>
	);
}
