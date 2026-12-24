import { AppLoader } from "shared/components";

/** Full-page loader shown while the app boots or a lazy screen loads. */
export function LoaderScreen() {
	return <AppLoader size="lg" />;
}
