import { SESSION_STATUS, useSessionBootstrap, useTranslationHost } from "@hooks";
import { LoaderScreen } from "@screens";
import type { PropsWithChildren } from "react";
import { Navigate, useLocation } from "react-router";
import { AppButton, AppEmptyState } from "shared/components";
import { Paths } from "shared/navigation";
import { useSessionStore } from "shared/stores";

const resources = {
	description: "session.error.description",
	retry: "session.error.retry",
	title: "session.error.title",
} as const;

/** Loads the mock session; without an active role, sends the user to the role selection (§10.4). */
export function SessionGate({ children }: PropsWithChildren) {
	const { t } = useTranslationHost();
	const { retry, status } = useSessionBootstrap();
	const activeRole = useSessionStore((store) => store.activeRole);
	const location = useLocation();

	if (status === SESSION_STATUS.loading) return <LoaderScreen />;

	if (status === SESSION_STATUS.error) {
		return (
			<AppEmptyState
				action={<AppButton onClick={retry}>{t(resources.retry)}</AppButton>}
				description={t(resources.description)}
				title={t(resources.title)}
			/>
		);
	}

	if (!activeRole && location.pathname !== Paths.selectRole) {
		return (
			<Navigate
				replace
				state={{ from: `${location.pathname}${location.search}` }}
				to={Paths.selectRole}
			/>
		);
	}

	return children;
}
