import { NotFoundState } from "shared/components";

/** Unknown URL (§12.5): the shared 404 state, the same one remotes show for missing resources. */
export function NotFoundScreen() {
	return <NotFoundState />;
}
