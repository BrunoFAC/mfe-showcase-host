import { useEffect } from "react";
import { isRole } from "shared/helpers";
import { useRetrieveEmployeeData } from "shared/hooks";
import { encodeSessionToken, useSessionStore } from "shared/stores";

export const SESSION_STATUS = {
	error: "error",
	loading: "loading",
	ready: "ready",
} as const;

export type SessionStatus = (typeof SESSION_STATUS)[keyof typeof SESSION_STATUS];

const SINGLE_ROLE_COUNT = 1;

/**
 * Mock session (§19): loads the employee once, auto-selects a single role, then reports readiness.
 * The in-memory mock token carries the employee and the active role (re-issued on role selection).
 */
export const useSessionBootstrap = () => {
	const employeeQuery = useRetrieveEmployeeData();
	const user = useSessionStore((store) => store.user);
	const setSession = useSessionStore((store) => store.setSession);
	const employee = employeeQuery.data?.data;

	useEffect(() => {
		if (!employee || user) return;
		const roles = employee.roles.map(({ id }) => id).filter(isRole);
		const activeRole = roles.length === SINGLE_ROLE_COUNT ? (roles[0] ?? null) : null;
		setSession({
			activeRole,
			employeeId: employee.id,
			roles,
			token: activeRole ? encodeSessionToken({ employeeId: employee.id, role: activeRole }) : null,
			user: { name: employee.name },
		});
	}, [employee, setSession, user]);

	const status: SessionStatus = user
		? SESSION_STATUS.ready
		: employeeQuery.isError
			? SESSION_STATUS.error
			: SESSION_STATUS.loading;

	return { retry: () => void employeeQuery.refetch(), status };
};
