import { useEffect } from "react";
import { Outlet, useLocation } from "react-router";
import { AppShellLayout, GlobalLoader } from "shared/components";
import { AppDrawers } from "shared/drawers";
import { AppModals } from "shared/modals";
import { Paths } from "shared/navigation";
import { AppHeader } from "../appHeader";
import { LateralMenuProvider } from "../lateralMenuProvider";

/** Page frame: header, lateral menu (hidden on role selection), global loader and the routed screen. */
export function RootLayout() {
	const location = useLocation();
	const isRoleSelection = location.pathname === Paths.selectRole;

	useEffect(() => {
		window.scrollTo({ top: 0 });
	}, [location.pathname]);

	return (
		<AppShellLayout
			header={<AppHeader />}
			navbar={isRoleSelection ? undefined : <LateralMenuProvider />}
		>
			<GlobalLoader />
			<AppModals />
			<AppDrawers />
			<Outlet key={location.key} />
		</AppShellLayout>
	);
}
