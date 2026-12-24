import type { PropsWithChildren } from "react";
import { ConfigureApp } from "../configureApp";
import { TestProviders } from "./test.component";

/** Test providers plus the host's real ConfigureApp (handlers chain under test). */
export function AppTestWrapper({ children }: PropsWithChildren) {
	return (
		<TestProviders>
			<ConfigureApp>{children}</ConfigureApp>
		</TestProviders>
	);
}
