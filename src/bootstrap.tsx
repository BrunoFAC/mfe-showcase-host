import { HOST_NAMESPACE, localI18n } from "@i18n";
import { RootProvider } from "@providers";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ROOT_ELEMENT_ID } from "shared/constants";
import { registerNamespace, resolveInitialLanguage } from "shared/i18n";
import { useSessionStore } from "shared/stores";
import { App } from "./app";

registerNamespace(HOST_NAMESPACE, localI18n);
useSessionStore.getState().setLanguage(resolveInitialLanguage());

const container = document.getElementById(ROOT_ELEMENT_ID);

if (container) {
	createRoot(container).render(
		<StrictMode>
			<RootProvider>
				<App />
			</RootProvider>
		</StrictMode>,
	);
}
