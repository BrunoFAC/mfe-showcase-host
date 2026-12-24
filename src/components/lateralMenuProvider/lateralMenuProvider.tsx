import { resolveLateralMenu } from "@router";
import { useMemo } from "react";
import { useLocation } from "react-router";
import { LateralMenu } from "shared/components";
import { useNavigation } from "shared/navigation";
import { useLateralMenuStore, useSessionStore } from "shared/stores";

/** Resolves the remotes' menus for the current path, role and language, and renders them. */
export function LateralMenuProvider() {
	const { pathname } = useLocation();
	const menuBuilders = useLateralMenuStore((store) => store.menuBuilders);
	const role = useSessionStore((store) => store.activeRole);
	const language = useSessionStore((store) => store.language);
	const { navigate } = useNavigation();

	const config = useMemo(
		() => resolveLateralMenu(menuBuilders, { language, pathname, role }),
		[language, menuBuilders, pathname, role],
	);

	return (
		<LateralMenu config={config} onNavigate={(url) => void navigate(url)} pathname={pathname} />
	);
}
