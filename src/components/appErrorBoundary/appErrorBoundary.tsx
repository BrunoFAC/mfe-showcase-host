import { CriticalErrorScreen } from "@screens";
import { Component, type PropsWithChildren } from "react";
import { Logger } from "shared/utils";
import { RootErrorFallback } from "./rootErrorFallback";

export const ERROR_BOUNDARY_TYPE = {
	app: "app",
	root: "root",
} as const;

export type ErrorBoundaryType = (typeof ERROR_BOUNDARY_TYPE)[keyof typeof ERROR_BOUNDARY_TYPE];

export type AppErrorBoundaryProps = PropsWithChildren<{ type: ErrorBoundaryType }>;

type AppErrorBoundaryState = { hasError: boolean };

const LOG_AREA = "App";

/**
 * React error boundary ("root" outside every provider, "app" inside them). React only supports
 * boundaries as classes, which fits the project rule: classes only for errors (§7.1).
 */
export class AppErrorBoundary extends Component<AppErrorBoundaryProps, AppErrorBoundaryState> {
	override state: AppErrorBoundaryState = { hasError: false };

	static getDerivedStateFromError(): AppErrorBoundaryState {
		return { hasError: true };
	}

	override componentDidCatch(error: unknown) {
		Logger.error(LOG_AREA, `Unhandled error (${this.props.type} boundary)`, error);
	}

	override render() {
		if (!this.state.hasError) return this.props.children;
		return this.props.type === ERROR_BOUNDARY_TYPE.root ? (
			<RootErrorFallback />
		) : (
			<CriticalErrorScreen />
		);
	}
}
