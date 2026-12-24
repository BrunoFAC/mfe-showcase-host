import { envValidation } from "@configs";
import { useVersionCheck } from "@hooks";
import { useFederatedRouter } from "@router";
import { CriticalErrorScreen, LoaderScreen } from "@screens";
import { RouterProvider } from "react-router";

const ISSUE_SEPARATOR = ", ";

const envIssues = envValidation.success
	? undefined
	: envValidation.error.issues.map((issue) => issue.path.join(".")).join(ISSUE_SEPARATOR);

/** Renders the federated router once the remotes settled (LoaderScreen until then). */
export function App() {
	const router = useFederatedRouter();
	useVersionCheck();

	if (envIssues) return <CriticalErrorScreen details={envIssues} />;
	if (!router) return <LoaderScreen />;
	return <RouterProvider router={router} />;
}
