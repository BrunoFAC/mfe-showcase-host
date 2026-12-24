import { HOST_NAMESPACE } from "@i18n";
import { i18nInstance } from "shared/i18n";

const resources = {
	description: "screens.rootError.description",
	title: "screens.rootError.title",
} as const;

/** Static fallback of the root boundary: no providers, no design system, only the i18n instance. */
export function RootErrorFallback() {
	const translate = (key: string) => i18nInstance.t(key, { ns: HOST_NAMESPACE });

	return (
		<main role="alert">
			<h1>{translate(resources.title)}</h1>
			<p>{translate(resources.description)}</p>
		</main>
	);
}
