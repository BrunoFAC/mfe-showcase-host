import type { PropsWithChildren } from "react";
import { Navigate } from "react-router";
import { hasRoleAtLeast } from "shared/helpers";
import { Paths } from "shared/navigation";
import { ROLES, type Role, useSessionStore } from "shared/stores";

export type AuthenticatedRootLayoutProps = PropsWithChildren<{ minRole?: Role }>;

/**
 * Guards protected (remote) routes (§10.4, §12.5): no active role → role selection; a role below the
 * route's `minRole` → home, before the screen (and its data hooks) mount. It subscribes to the active
 * role, so a role switch on an open screen re-evaluates the guard.
 */
export function AuthenticatedRootLayout({
	children,
	minRole = ROLES.viewer,
}: AuthenticatedRootLayoutProps) {
	const activeRole = useSessionStore((store) => store.activeRole);

	if (!activeRole) return <Navigate replace to={Paths.selectRole} />;
	if (!hasRoleAtLeast(activeRole, minRole)) return <Navigate replace to={Paths.home} />;
	return children;
}
