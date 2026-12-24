import { AppErrorBoundary, ERROR_BOUNDARY_TYPE } from "@components";
import { Notifications } from "@mantine/notifications";
import type { PropsWithChildren } from "react";
import { I18nextProvider } from "react-i18next";
import { i18nInstance } from "shared/i18n";
import { AppThemeProvider } from "shared/theme";
import { ConfigureApp } from "../configureApp";

/** Page-level providers (§10.1): root boundary, theme, toasts mount, i18n, app boundary, API config. */
export function RootProvider({ children }: PropsWithChildren) {
	return (
		<AppErrorBoundary type={ERROR_BOUNDARY_TYPE.root}>
			<AppThemeProvider>
				<Notifications />
				<I18nextProvider i18n={i18nInstance}>
					<AppErrorBoundary type={ERROR_BOUNDARY_TYPE.app}>
						<ConfigureApp>{children}</ConfigureApp>
					</AppErrorBoundary>
				</I18nextProvider>
			</AppThemeProvider>
		</AppErrorBoundary>
	);
}
