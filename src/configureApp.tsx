import { ApiConfig, CACHE_TIME_SECONDS, envConfigs, STALE_TIME_SECONDS } from "@configs";
import { useMockWorker } from "@hooks";
import { LoaderScreen } from "@screens";
import { type PropsWithChildren, useEffect, useRef } from "react";
import { API_NAMESPACE, FEEDBACK_STATUS } from "shared/constants";
import { FetchProvider, prepareApiRequest } from "shared/fetch";
import { getErrorToastContent, shouldShowErrorToast } from "shared/helpers";
import { useLoader, useToast, useTranslationShared } from "shared/hooks";
import { GLOBAL_LOADER_ID, useSessionStore } from "shared/stores";

/** Configures the API namespace once (token, language, error toast, global loader) after MSW starts. */
export function ConfigureApp({ children }: PropsWithChildren) {
	const globalLoader = useLoader(GLOBAL_LOADER_ID);
	const toast = useToast();
	const { t } = useTranslationShared();
	const language = useSessionStore((store) => store.language);
	const token = useSessionStore((store) => store.token);
	const tokenRef = useRef(token);
	const isMockReady = useMockWorker(envConfigs.PUBLIC_API_MOCKS);

	useEffect(() => {
		tokenRef.current = token;
	}, [token]);

	useEffect(() => {
		document.documentElement.lang = language;
	}, [language]);

	if (!isMockReady) return <LoaderScreen />;

	return (
		<FetchProvider
			configs={{
				baseUrl: ApiConfig.url,
				cache: { cacheTime: CACHE_TIME_SECONDS, staleTime: STALE_TIME_SECONDS },
				headers: { ...ApiConfig.headers },
			}}
			handlers={{
				onError: (error) => {
					if (!shouldShowErrorToast(error)) return;
					const content = getErrorToastContent(error.body, (key, options) =>
						options ? t(key, options) : t(key),
					);
					toast.show({ ...content, feedbackStatus: FEEDBACK_STATUS.error });
				},
				onRequestEnd: ({ showLoading }) => {
					if (showLoading) globalLoader.close();
				},
				onRequestPrepare: (parts) =>
					prepareApiRequest(parts, { language, token: tokenRef.current }),
				onRequestStart: ({ showLoading }) => {
					if (showLoading) globalLoader.open();
				},
			}}
			namespace={API_NAMESPACE}
		>
			{children}
		</FetchProvider>
	);
}
