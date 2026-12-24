import { BASE_PATH, REMOTE_BASE_URLS } from "@configs";
import { useEffect } from "react";
import { FEEDBACK_STATUS } from "shared/constants";
import { useToast } from "shared/hooks";
import { UpdateAvailableAction } from "../../components/updateAvailableAction";
import { startVersionCheck, toManifestUrls } from "../../versionCheck";
import { useTranslationHost } from "../useTranslationHost";

/** One toast id, so repeated detections never stack toasts. */
export const UPDATE_TOAST_ID = "app-update-available";

const resources = { title: "versionCheck.title" } as const;

/** Runs the version check (H6) and shows a persistent toast when a new version is deployed. */
export const useVersionCheck = () => {
	const toast = useToast();
	const { t } = useTranslationHost();

	useEffect(
		() =>
			startVersionCheck({
				onUpdate: () =>
					toast.show({
						autoClose: false,
						feedbackStatus: FEEDBACK_STATUS.info,
						id: UPDATE_TOAST_ID,
						message: <UpdateAvailableAction />,
						title: t(resources.title),
					}),
				urls: toManifestUrls(REMOTE_BASE_URLS, BASE_PATH),
			}),
		[t, toast],
	);
};
