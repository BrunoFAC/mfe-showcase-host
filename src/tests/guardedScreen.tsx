/** Text rendered by GuardedScreen, so tests can assert it never mounted. */
export const GUARDED_SCREEN_TEXT = "Guarded screen";

/** Stand-in for a remote screen that requires a minimum role. */
export function GuardedScreen() {
	return <p>{GUARDED_SCREEN_TEXT}</p>;
}
